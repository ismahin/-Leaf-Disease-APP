import { useState } from 'react';
import { FaCircleNotch, FaComments, FaPaperPlane, FaRobot, FaUser } from 'react-icons/fa6';
import { UI_TEXT, type Language } from './translations';

type ChatMessage = {
  role: 'user' | 'assistant';
  content: string;
};

type ChatPageProps = {
  language: Language;
  predictionLabel: string | null;
};

export function ChatPage({ language, predictionLabel }: ChatPageProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const t = UI_TEXT[language];

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const content = input.trim();
    if (!content || loading) return;

    const nextMessages: ChatMessage[] = [...messages, { role: 'user', content }];
    setMessages(nextMessages);
    setInput('');
    setError('');
    setLoading(true);

    try {
      const response = await fetch('/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: nextMessages.slice(-12),
          language,
          prediction_label: predictionLabel,
        }),
      });

      if (!response.ok) {
        const payload = await response.json().catch(() => null);
        throw new Error(language === 'en' ? payload?.detail ?? t.chatFailed : t.chatFailed);
      }

      const data = (await response.json()) as { reply: string };
      setMessages((current) => [...current, { role: 'assistant', content: data.reply }]);
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : t.chatFailed);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="chat-page">
      <article className="panel chat-panel">
        <div className="panel-header compact">
          <div>
            <span className="eyebrow">{t.farmerAssistant}</span>
            <h1>{t.chatTitle}</h1>
            <p className="chat-description">{t.chatDescription}</p>
          </div>
          <div className="icon-badge chat-icon"><FaComments /></div>
        </div>

        <div className="chat-window" aria-live="polite">
          {messages.length === 0 ? (
            <div className="chat-welcome">
              <FaRobot />
              <strong>{t.chatWelcome}</strong>
              <p>{t.chatWelcomeHelp}</p>
              <div className="suggestion-row">
                {t.chatSuggestions.map((suggestion) => (
                  <button type="button" key={suggestion} onClick={() => setInput(suggestion)}>
                    {suggestion}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            messages.map((message, index) => (
              <div className={`chat-message ${message.role}`} key={`${message.role}-${index}`}>
                <span className="message-avatar">
                  {message.role === 'user' ? <FaUser /> : <FaRobot />}
                </span>
                <div>
                  <strong>{message.role === 'user' ? t.you : t.assistantName}</strong>
                  <p>{message.content}</p>
                </div>
              </div>
            ))
          )}

          {loading ? (
            <div className="chat-message assistant typing-message">
              <span className="message-avatar"><FaRobot /></span>
              <div><strong>{t.assistantName}</strong><p>{t.chatThinking}</p></div>
            </div>
          ) : null}
        </div>

        {error ? <div className="message error-message chat-error">{error}</div> : null}

        <form className="chat-form" onSubmit={handleSubmit}>
          <textarea
            value={input}
            onChange={(event) => setInput(event.target.value)}
            placeholder={t.chatPlaceholder}
            maxLength={2000}
            rows={3}
            aria-label={t.chatPlaceholder}
          />
          <button type="submit" disabled={loading || !input.trim()}>
            {loading ? <FaCircleNotch className="spinner" /> : <FaPaperPlane />}
            {t.send}
          </button>
        </form>
        <p className="chat-disclaimer">{t.chatDisclaimer}</p>
      </article>
    </section>
  );
}
