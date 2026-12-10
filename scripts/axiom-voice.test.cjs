// Deterministic browser-event regression harness. No microphone, model, or TTS calls.
const test = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const fs = require('node:fs');
const ts = require('typescript');
const hookFile = require('node:path').join(__dirname, '../hooks/useVoiceConversation.ts');

function harness(options = {}) {
  const states = [];
  const calls = [];
  const timers = new Map();
  const effects = [];
  let resolveReply, recognition, nextTimer = 0, trackStops = 0;
  class Recognition {
    constructor() { recognition = this; this.starts = 0; this.aborts = 0; }
    start() { this.starts++; this.onstart?.(); }
    abort() { this.aborts++; this.onend?.(); }
  }
  const context = {
    exports: {}, console, AbortController, Uint8Array, Promise,
    require(name) {
      if (name === 'react') return {
        useState(initial) { const box = { value: initial }; states.push(box); return [initial, value => { box.value = typeof value === 'function' ? value(box.value) : value; }]; },
        useRef: current => ({ current }), useCallback: fn => fn, useEffect: fn => effects.push(fn),
      };
      if (name === '@/lib/axiom-public') return { AXIOM_WELCOME: 'Hi, I am Astra. What are you working on?' };
      throw new Error(`Unexpected import ${name}`);
    },
    window: { SpeechRecognition: Recognition, AudioContext: class {
      createAnalyser() { return { frequencyBinCount: 4, getByteFrequencyData() {} }; }
      createMediaStreamSource() { return { connect() {} }; }
      close() { return Promise.resolve(); }
    } },
    navigator: { mediaDevices: { getUserMedia: async () => { if (options.denied) throw { name: "NotAllowedError" }; return { getTracks: () => [{ stop() { trackStops++; } }] }; } } },
    Audio: class {
      play() { queueMicrotask(() => this.onended?.()); return Promise.resolve(); }
      pause() {}
    },
    requestAnimationFrame: () => 1, cancelAnimationFrame() {},
    setTimeout(fn) { const id = ++nextTimer; timers.set(id, fn); return id; }, clearTimeout: id => timers.delete(id),
    fetch: async (url, options) => {
      calls.push({ url, body: JSON.parse(options.body), signal: options.signal });
      if (url.endsWith('/speak')) return { ok: true, json: async () => ({ audio: 'test' }) };
      return new Promise(resolve => { resolveReply = () => resolve({ ok: true, json: async () => ({ message: 'Yes, we offer consultations.' }) }); });
    },
  };
  if (options.unsupported) delete context.window.SpeechRecognition;
  const output = ts.transpileModule(fs.readFileSync(hookFile, 'utf8'), { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 } }).outputText;
  vm.runInNewContext(output, context, { filename: hookFile });
  const hook = context.exports.useVoiceConversation();
  return {
    hook, calls, states, get recognition() { return recognition; }, get trackStops() { return trackStops; },
    reply() { resolveReply(); }, flushSpeech() { const pending = [...timers.values()]; timers.clear(); pending.forEach(fn => fn()); },
    say(text) { const result = [{ transcript: text }]; result.isFinal = true; recognition.onresult({ resultIndex: 0, results: [result] }); },
  };
}
const settle = () => new Promise(resolve => setImmediate(resolve));

test('text mode stays silent, sends each user turn once, and blocks overlapping requests', async () => {
  const h = harness();
  await h.hook.connect(false);
  assert.equal(h.calls.length, 0);
  const pending = h.hook.sendTextMessage('Do you offer consulting?');
  await h.hook.sendTextMessage('overlapping turn');
  assert.equal(h.calls.length, 1);
  assert.equal(h.calls[0].body.messages.filter(m => m.role === 'user').length, 1);
  h.reply(); await pending;
  assert.equal(h.states[3].value.length, 3);
});

test('disconnect cancels the request and discards a late answer', async () => {
  const h = harness(); await h.hook.connect(false);
  const pending = h.hook.sendTextMessage('Hello');
  h.hook.disconnect();
  assert.equal(h.calls[0].signal.aborted, true);
  h.reply(); await pending;
  assert.equal(h.states[3].value.length, 2);
  assert.equal(h.states[0].value, false);
});

test('voice fragments form one turn; recognition stays paused until the answer finishes', async () => {
  const h = harness(); await h.hook.connect(true);
  assert.equal(h.recognition.starts, 1);
  h.say('I need a website'); h.say('for my retail business');
  h.flushSpeech();
  const conversation = h.calls.filter(c => c.url.endsWith('/conversation'));
  assert.equal(conversation.length, 1);
  assert.equal(conversation[0].body.messages.at(-1).content, 'I need a website for my retail business');
  assert.equal(h.recognition.aborts, 1);
  h.say('echo from speaker'); h.flushSpeech();
  assert.equal(h.calls.filter(c => c.url.endsWith('/conversation')).length, 1);
  assert.equal(h.recognition.starts, 1);
  h.reply(); await settle();
  assert.equal(h.recognition.starts, 2);
  h.hook.disconnect();
  assert.equal(h.trackStops, 1);
  assert.equal(h.recognition.starts, 2);
});

test('temporary network failure retries with a delay and recovers listening', async () => {
  const h = harness(); await h.hook.connect(true);
  h.recognition.onerror({ error: 'network' });
  h.recognition.onend();
  assert.equal(h.recognition.starts, 1, 'onend must not bypass the retry delay');
  assert.match(h.states[9].value, /Reconnecting/);
  h.flushSpeech();
  assert.equal(h.recognition.starts, 2);
  assert.equal(h.states[4].value, true);
  assert.equal(h.states[9].value, null);
});

test('repeated network failures stop after two retries; manual retry preserves conversation', async () => {
  const h = harness(); await h.hook.connect(true);
  const oldRecognition = h.recognition;
  for (let i = 0; i < 3; i++) {
    oldRecognition.onerror({ error: 'network' });
    oldRecognition.onend?.();
    h.flushSpeech();
  }
  assert.equal(oldRecognition.starts, 3);
  assert.equal(h.states[8].value, false);
  assert.match(h.states[9].value, /speech-recognition service/);
  assert.equal(h.trackStops, 1);
  const messages = h.states[3].value;
  await h.hook.retryMicrophone();
  assert.notEqual(h.recognition, oldRecognition);
  assert.equal(h.recognition.starts, 1);
  assert.equal(h.states[3].value, messages);
  assert.equal(h.calls.length, 1, 'retry must not repeat greeting or TTS');
});

test('blocked recognition gives permission guidance while typed replies still speak', async () => {
  const h = harness(); await h.hook.connect(true);
  h.recognition.onerror({ error: 'not-allowed' });
  assert.match(h.states[9].value, /Allow microphone access/);
  assert.equal(h.states[8].value, false);
  const pending = h.hook.sendTextMessage('Can we discuss my project?');
  h.reply(); await pending;
  assert.equal(h.calls.filter(c => c.url.endsWith('/speak')).length, 2);
  assert.match(h.states[9].value, /Allow microphone access/);
});

test('disconnect cancels a pending microphone retry and ignores stale recognition events', async () => {
  const h = harness(); await h.hook.connect(true);
  const old = h.recognition, lateError = old.onerror, lateStart = old.onstart;
  old.onerror({ error: 'network' });
  h.hook.disconnect(); h.flushSpeech();
  lateError({ error: 'network' }); lateStart();
  assert.equal(old.starts, 1);
  assert.equal(h.states[4].value, false);
  assert.equal(h.states[9].value, null);
  assert.equal(h.trackStops, 1);
});

test('network retry cannot restart listening during a response', async () => {
  const h = harness(); await h.hook.connect(true);
  h.recognition.onerror({ error: 'network' });
  const pending = h.hook.sendTextMessage('Tell me about consulting');
  h.flushSpeech();
  assert.equal(h.recognition.starts, 1);
  h.reply(); await pending;
  assert.equal(h.recognition.starts, 2);
});


test('unavailable browser recognition explains how to continue and keeps voice output', async () => {
  const h = harness({ unsupported: true }); await h.hook.connect(true);
  assert.match(h.states[9].value, /unavailable in this browser/);
  assert.equal(h.states[0].value, true);
  assert.equal(h.states[8].value, false);
  assert.equal(h.calls.filter(c => c.url.endsWith('/speak')).length, 1);
});

test('denied microphone permission keeps the chat open with actionable guidance', async () => {
  const h = harness({ denied: true }); await h.hook.connect(true);
  assert.match(h.states[9].value, /Allow microphone access/);
  assert.equal(h.states[0].value, true);
  assert.equal(h.states[10].value, false);
});
