'use client';

import { useState, useRef, useCallback, useEffect } from 'react';
import { AXIOM_WELCOME } from '@/lib/axiom-public';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

export const useVoiceConversation = () => {
  const [isConnected, setIsConnected] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [isListening, setIsListening] = useState(false);
  const [volume, setVolume] = useState(0);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isResponding, setIsResponding] = useState(false);
  const [isSpeechAvailable, setIsSpeechAvailable] = useState(false);
  const [microphoneError, setMicrophoneError] = useState<string | null>(null);
  const [isMicrophoneLoading, setIsMicrophoneLoading] = useState(false);
  const voiceEnabledRef = useRef(false);
  const microphoneLoadingRef = useRef(false);
  const retryCountRef = useRef(0);
  const retryTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const connectedRef = useRef(false);
  const busyRef = useRef(false);
  const sessionRef = useRef(0);
  const audioContextRef = useRef<AudioContext | null>(null);
  const audioStreamRef = useRef<MediaStream | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const finishPlaybackRef = useRef<(() => void) | null>(null);
  const requestRef = useRef<AbortController | null>(null);
  const frameRef = useRef<number | null>(null);
  const recognitionRef = useRef<any>(null);
  const messagesRef = useRef<Message[]>([]);
  const pendingSpeechRef = useRef('');
  const turnTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearPendingSpeech = () => {
    if (turnTimerRef.current) clearTimeout(turnTimerRef.current);
    turnTimerRef.current = null;
    pendingSpeechRef.current = '';
  };

  const stopMicrophone = () => {
    if (retryTimerRef.current !== null) clearTimeout(retryTimerRef.current);
    retryTimerRef.current = null;
    const recognition = recognitionRef.current;
    recognitionRef.current = null;
    if (recognition) {
      recognition.onstart = recognition.onresult = recognition.onerror = recognition.onend = null;
      try { recognition.abort(); } catch { /* Already stopped. */ }
    }
    clearPendingSpeech();
    audioStreamRef.current?.getTracks().forEach(track => track.stop());
    audioStreamRef.current = null;
    if (frameRef.current !== null) cancelAnimationFrame(frameRef.current);
    frameRef.current = null;
    void audioContextRef.current?.close().catch(() => {});
    audioContextRef.current = null;
    setVolume(0);
    setIsListening(false);
    setIsSpeechAvailable(false);
  };

  const appendMessage = (message: Message) => {
    // Update synchronously so one turn is sent exactly once, even before React renders.
    messagesRef.current = [...messagesRef.current, message];
    setMessages(messagesRef.current);
  };

  const pauseListening = () => {
    setIsListening(false);
    clearPendingSpeech();
    try { recognitionRef.current?.abort(); } catch { /* Already stopped. */ }
  };

  const resumeListening = () => {
    if (!connectedRef.current || busyRef.current || !recognitionRef.current || retryTimerRef.current !== null) return;
    try { recognitionRef.current.start(); } catch { /* Already listening. */ }
  };

  const speakText = async (text: string, session: number, signal: AbortSignal) => {
    // Text mode stays silent; voice mode stops recognition while speech plays.
    if (!voiceEnabledRef.current) return;
    try {
      const response = await fetch('/api/voice/speak', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text }), signal,
      });
      if (!response.ok) throw new Error('Speech unavailable');
      const data = await response.json();
      if (!connectedRef.current || session !== sessionRef.current || signal.aborted) return;
      const audio = new Audio(`data:audio/mpeg;base64,${data.audio}`);
      audioRef.current = audio;
      setIsSpeaking(true);
      await new Promise<void>((resolve) => {
        const finish = () => {
          audio.onended = null;
          audio.onerror = null;
          if (audioRef.current === audio) audioRef.current = null;
          if (finishPlaybackRef.current === finish) finishPlaybackRef.current = null;
          resolve();
        };
        finishPlaybackRef.current = finish;
        audio.onended = finish;
        audio.onerror = () => {
          setError('Audio playback failed. You can read the reply below and continue by text.');
          finish();
        };
        audio.play().catch(() => {
          if (session === sessionRef.current) setError('Audio playback is unavailable. You can read the reply below.');
          finish();
        });
      });
    } catch {
      if (session === sessionRef.current && !signal.aborted) {
        setError('Voice playback is unavailable. You can read the reply below and continue by text.');
      }
    } finally {
      if (session === sessionRef.current) setIsSpeaking(false);
    }
  };

  const sendTextMessage = async (text: string) => {
    const content = text.trim();
    if (!content || !connectedRef.current || busyRef.current) return;
    const session = sessionRef.current;
    busyRef.current = true;
    setIsResponding(true);
    setError(null);
    pauseListening();
    const controller = new AbortController();
    requestRef.current = controller;
    appendMessage({ role: 'user', content });
    try {
      const response = await fetch('/api/voice/conversation', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: messagesRef.current.slice(-40) }),
        signal: controller.signal,
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Astra could not respond. Please try again.');
      if (!connectedRef.current || session !== sessionRef.current) return;
      appendMessage({ role: 'assistant', content: data.message });
      await speakText(data.message, session, controller.signal);
    } catch (err: any) {
      if (session === sessionRef.current && !controller.signal.aborted) {
        setError(err.message || 'The connection was interrupted. Please try again.');
      }
    } finally {
      if (session === sessionRef.current) {
        requestRef.current = null;
        busyRef.current = false;
        setIsResponding(false);
        resumeListening();
      }
    }
  };

  const disconnect = useCallback(() => {
    connectedRef.current = false;
    busyRef.current = false;
    sessionRef.current += 1;
    clearPendingSpeech();
    requestRef.current?.abort();
    requestRef.current = null;
    voiceEnabledRef.current = false;
    microphoneLoadingRef.current = false;
    setIsMicrophoneLoading(false);
    setMicrophoneError(null);
    stopMicrophone();
    audioRef.current?.pause();
    audioRef.current = null;
    finishPlaybackRef.current?.();
    setIsConnected(false);
    setIsLoading(false);
    setIsListening(false);
    setIsSpeaking(false);
    setIsResponding(false);
    setIsSpeechAvailable(false);
    setVolume(0);
  }, []);

  const startMicrophone = async (session: number) => {
    if (microphoneLoadingRef.current) return;
    microphoneLoadingRef.current = true;
    setIsMicrophoneLoading(true);
    stopMicrophone();
    retryCountRef.current = 0;
    setMicrophoneError(null);
    try {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      if (!SpeechRecognition) {
        setMicrophoneError('Speech recognition is unavailable in this browser. Open this page in Chrome or Safari to use the microphone, or continue by text.');
        return;
      }
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      if (session !== sessionRef.current) {
        stream.getTracks().forEach(track => track.stop());
        return;
      }
      audioStreamRef.current = stream;
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      const context = new AudioContextClass();
      audioContextRef.current = context;
      const analyzer = context.createAnalyser();
      analyzer.fftSize = 256;
      context.createMediaStreamSource(stream).connect(analyzer);
      const samples = new Uint8Array(analyzer.frequencyBinCount);
      const updateVolume = () => {
        if (session !== sessionRef.current || !audioContextRef.current) return;
        analyzer.getByteFrequencyData(samples);
        setVolume(Math.min(1, samples.reduce((sum, value) => sum + value, 0) / samples.length / 128));
        frameRef.current = requestAnimationFrame(updateVolume);
      };
      const recognition = new SpeechRecognition();
      recognition.continuous = true;
      recognition.interimResults = true;
      recognition.lang = 'en-US';
      recognitionRef.current = recognition;
      recognition.onstart = () => {
        if (session !== sessionRef.current || recognitionRef.current !== recognition) return;
        if (busyRef.current) { recognition.abort(); return; }
        setIsListening(true);
        setMicrophoneError(null);
      };
      recognition.onresult = (event: any) => {
        if (!connectedRef.current || busyRef.current || session !== sessionRef.current || recognitionRef.current !== recognition) return;
        retryCountRef.current = 0;
        if (turnTimerRef.current) clearTimeout(turnTimerRef.current);
        let hasInterim = false;
        for (let i = event.resultIndex; i < event.results.length; i++) {
          if (event.results[i].isFinal) {
            pendingSpeechRef.current += ` ${event.results[i][0].transcript}`;
          } else hasInterim = true;
        }
        // Allow a natural pause and combine final fragments into one turn.
        if (!hasInterim && pendingSpeechRef.current.trim()) {
          turnTimerRef.current = setTimeout(() => {
            const transcript = pendingSpeechRef.current.trim();
            clearPendingSpeech();
            void sendTextMessage(transcript);
          }, 1000);
        }
      };
      recognition.onerror = (event: any) => {
        if (session !== sessionRef.current || recognitionRef.current !== recognition || event.error === 'aborted' || event.error === 'no-speech') return;
        setIsListening(false);
        // A temporary recognition-service failure is not a lost conversation.
        if (event.error === 'network' && retryCountRef.current < 2) {
          if (retryTimerRef.current !== null) return;
          retryCountRef.current += 1;
          setMicrophoneError('Reconnecting the microphone… You can also type below.');
          retryTimerRef.current = setTimeout(() => {
            retryTimerRef.current = null;
            if (session === sessionRef.current && recognitionRef.current === recognition) resumeListening();
          }, retryCountRef.current * 1000);
          return;
        }
        const guidance: Record<string, string> = {
          'network': 'The browser could not connect to its speech-recognition service. Try the microphone again. If this continues in an in-app browser, open this page in Chrome or Safari.',
          'not-allowed': 'Microphone access is blocked. Allow microphone access for this site in your browser and system settings, then try again.',
          'service-not-allowed': 'This browser is not allowing speech recognition. Open this page in Chrome or Safari, or continue by text.',
          'audio-capture': 'The microphone is unavailable. Check that it is connected and selected in your browser, then try again.',
          'language-not-supported': 'This browser cannot recognize the selected language. Try Chrome or Safari, or continue by text.',
        };
        setMicrophoneError(guidance[event.error] || 'Speech recognition stopped. Try the microphone again or continue by text.');
        stopMicrophone();
      };
      recognition.onend = () => {
        if (session !== sessionRef.current || recognitionRef.current !== recognition) return;
        setIsListening(false);
        resumeListening();
      };
      setIsSpeechAvailable(true);
      updateVolume();
    } catch (err: any) {
      if (session !== sessionRef.current) return;
      stopMicrophone();
      setMicrophoneError(err?.name === 'NotAllowedError'
        ? 'Microphone access is blocked. Allow microphone access for this site in your browser and system settings, then try again.'
        : 'Microphone access is unavailable. Check your microphone and browser permissions, then try again. You can also type below.');
    } finally {
      if (session === sessionRef.current) {
        microphoneLoadingRef.current = false;
        setIsMicrophoneLoading(false);
      }
    }
  };

  const retryMicrophone = async () => {
    if (!connectedRef.current || busyRef.current || microphoneLoadingRef.current) return;
    voiceEnabledRef.current = true;
    const session = sessionRef.current;
    await startMicrophone(session);
    if (session === sessionRef.current) resumeListening();
  };

  const connect = async (voiceEnabled = true) => {
    if (connectedRef.current || busyRef.current) return;
    const session = ++sessionRef.current;
    voiceEnabledRef.current = voiceEnabled;
    setMicrophoneError(null);
    busyRef.current = true;
    setIsLoading(true);
    setIsResponding(true);
    setError(null);
    setIsSpeechAvailable(false);
    messagesRef.current = [];
    setMessages([]);
    try {
      if (voiceEnabled) await startMicrophone(session);
      if (session !== sessionRef.current) return;
      connectedRef.current = true;
      setIsConnected(true);
      setIsLoading(false);
      appendMessage({ role: 'assistant', content: AXIOM_WELCOME });
      const controller = new AbortController();
      requestRef.current = controller;
      await speakText(AXIOM_WELCOME, session, controller.signal);
    } finally {
      if (session === sessionRef.current) {
        requestRef.current = null;
        busyRef.current = false;
        setIsLoading(false);
        setIsResponding(false);
        resumeListening();
      }
    }
  };

  useEffect(() => () => disconnect(), [disconnect]);

  return { connect, disconnect, sendTextMessage, isConnected, isLoading, error,
    retryMicrophone, microphoneError, isMicrophoneLoading, messages, isListening, isSpeaking, isResponding, isSpeechAvailable, volume };
};
