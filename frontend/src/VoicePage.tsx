import { useEffect, useRef, useState } from 'react';
import { FaCircleNotch, FaMicrophone, FaVolumeHigh, FaWaveSquare } from 'react-icons/fa6';
import { UI_TEXT, type Language } from './translations';

type VoiceState = 'idle' | 'listening' | 'thinking' | 'speaking' | 'error' | 'unsupported';

type SpeechRecognitionResultEvent = Event & {
  results: ArrayLike<ArrayLike<{ transcript: string }>>;
};

type BrowserSpeechRecognition = {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  maxAlternatives: number;
  start: () => void;
  stop: () => void;
  abort: () => void;
  onresult: ((event: SpeechRecognitionResultEvent) => void) | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
};

type SpeechRecognitionConstructor = new () => BrowserSpeechRecognition;

declare global {
  interface Window {
    SpeechRecognition?: SpeechRecognitionConstructor;
    webkitSpeechRecognition?: SpeechRecognitionConstructor;
  }
}

type VoicePageProps = {
  language: Language;
  predictionLabel: string | null;
};

type HiddenVoiceMessage = {
  role: 'user' | 'assistant';
  content: string;
};

export function VoicePage({ language, predictionLabel }: VoicePageProps) {
  const [voiceState, setVoiceState] = useState<VoiceState>('idle');
  const recognitionRef = useRef<BrowserSpeechRecognition | null>(null);
  const conversationRef = useRef<HiddenVoiceMessage[]>([]);
  const t = UI_TEXT[language];

  useEffect(() => {
    return () => {
      recognitionRef.current?.abort();
      window.speechSynthesis?.cancel();
    };
  }, []);

  const speakBangla = (text: string) => {
    const cleanText = text
      .replace(/[*#`_>~-]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
    const utterance = new SpeechSynthesisUtterance(cleanText);
    const voices = window.speechSynthesis.getVoices();
    const banglaVoices = voices.filter((voice) => voice.lang.toLowerCase().startsWith('bn'));
    utterance.voice = banglaVoices.find((voice) => voice.name.toLowerCase().includes('google'))
      ?? banglaVoices[0]
      ?? null;
    utterance.lang = 'bn-BD';
    utterance.rate = 0.92;
    utterance.pitch = 1;
    utterance.onstart = () => setVoiceState('speaking');
    utterance.onend = () => setVoiceState('idle');
    utterance.onerror = () => setVoiceState('error');
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utterance);
  };

  const askAssistant = async (transcript: string) => {
    setVoiceState('thinking');
    const userMessage: HiddenVoiceMessage = { role: 'user', content: transcript };
    const nextMessages: HiddenVoiceMessage[] = [
      ...conversationRef.current,
      userMessage,
    ].slice(-11);
    try {
      const response = await fetch('/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: nextMessages,
          language: 'bn',
          prediction_label: predictionLabel,
        }),
      });
      if (!response.ok) throw new Error('Voice assistant request failed');
      const data = (await response.json()) as { reply: string };
      const assistantMessage: HiddenVoiceMessage = { role: 'assistant', content: data.reply };
      conversationRef.current = [
        ...nextMessages,
        assistantMessage,
      ].slice(-12);
      speakBangla(data.reply);
    } catch {
      setVoiceState('error');
    }
  };

  const startListening = () => {
    const Recognition = window.SpeechRecognition ?? window.webkitSpeechRecognition;
    if (!Recognition) {
      setVoiceState('unsupported');
      return;
    }

    window.speechSynthesis.cancel();
    recognitionRef.current?.abort();
    const recognition = new Recognition();
    recognition.lang = 'bn-BD';
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;
    recognition.onresult = (event) => {
      const transcript = event.results[0]?.[0]?.transcript?.trim();
      if (transcript) void askAssistant(transcript);
      else setVoiceState('error');
    };
    recognition.onerror = () => setVoiceState('error');
    recognition.onend = () => {
      recognitionRef.current = null;
      setVoiceState((current) => current === 'listening' ? 'idle' : current);
    };
    recognitionRef.current = recognition;
    setVoiceState('listening');
    recognition.start();
  };

  const stateLabel = {
    idle: t.voiceTap,
    listening: t.voiceListening,
    thinking: t.voiceThinking,
    speaking: t.voiceSpeaking,
    error: t.voiceError,
    unsupported: t.voiceUnsupported,
  }[voiceState];

  const isBusy = voiceState === 'listening' || voiceState === 'thinking' || voiceState === 'speaking';

  return (
    <section className="voice-page">
      <article className="panel voice-panel">
        <div className="voice-heading">
          <span className="eyebrow">{t.voiceAssistant}</span>
          <h1>{t.voiceTitle}</h1>
          <p>{t.voiceDescription}</p>
        </div>

        <div className={`voice-stage ${voiceState}`}>
          <div className="voice-ripple ripple-one" />
          <div className="voice-ripple ripple-two" />
          <button
            type="button"
            className="voice-button"
            onClick={startListening}
            disabled={isBusy}
            aria-label={t.voiceTap}
          >
            {voiceState === 'thinking' ? <FaCircleNotch className="spinner" /> : null}
            {voiceState === 'speaking' ? <FaVolumeHigh /> : null}
            {voiceState === 'listening' ? <FaWaveSquare /> : null}
            {!isBusy ? <FaMicrophone /> : null}
          </button>
        </div>

        <strong className="voice-status" aria-live="polite">{stateLabel}</strong>
        <p className="voice-privacy">{t.voicePrivacy}</p>
      </article>
    </section>
  );
}
