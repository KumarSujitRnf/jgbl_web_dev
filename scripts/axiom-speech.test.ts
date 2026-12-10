import test from 'node:test';
import assert from 'node:assert/strict';
import { NextRequest } from 'next/server';
import { POST } from '../app/api/voice/speak/route';
import { GET } from '../app/api/voice/config/route';

const request = (text: unknown) => new NextRequest('http://localhost/api/voice/speak', {
  method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ text }),
});

test('speech rejects malformed input without calling the provider', async () => {
  const original = globalThis.fetch;
  globalThis.fetch = async () => { throw new Error('Provider should not be called'); };
  try {
    assert.equal((await POST(request({ text: 'invalid' }))).status, 400);
    assert.equal((await POST(request('   '))).status, 400);
    assert.equal((await POST(request('a'.repeat(6001)))).status, 400);
  } finally { globalThis.fetch = original; }
});

test('speech uses the supported real-time model and returns playable audio bytes', async () => {
  const original = globalThis.fetch;
  const key = process.env.ELEVENLABS_API_KEY;
  process.env.ELEVENLABS_API_KEY = 'test-only-key';
  globalThis.fetch = async (url, options) => {
    assert.equal(String(url), 'https://api.elevenlabs.io/v1/text-to-speech/M3OfDZrjd4SP6amrdN6d');
    assert.equal((await (await GET()).json()).voiceId, 'M3OfDZrjd4SP6amrdN6d');
    const body = JSON.parse(String(options?.body));
    assert.equal(body.model_id, 'eleven_flash_v2_5');
    assert.equal(body.text, 'Yes, we offer consultations.');
    return new Response(new Uint8Array([73, 68, 51]), { headers: { 'Content-Type': 'audio/mpeg' } });
  };
  try {
    const response = await POST(request('Yes, we offer consultations.'));
    assert.equal(response.status, 200);
    assert.deepEqual(await response.json(), { audio: 'SUQz', contentType: 'audio/mpeg' });
  } finally {
    globalThis.fetch = original;
    if (key === undefined) delete process.env.ELEVENLABS_API_KEY; else process.env.ELEVENLABS_API_KEY = key;
  }
});
