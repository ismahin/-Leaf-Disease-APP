import { useEffect, useMemo, useState } from 'react';
import { FaArrowLeft, FaChartColumn, FaCircleNotch, FaComments, FaLeaf, FaMicrophone, FaShieldHeart, FaUpload, FaVial, FaVirus } from 'react-icons/fa6';
import { ChatPage } from './ChatPage';
import { getHarimitraDiseaseInfo, HARIMITRA_CLASSES } from './harimitraInfo';
import { UI_TEXT, type Language } from './translations';
import { VoicePage } from './VoicePage';

type PredictionResponse = {
  label: string;
  confidence: number;
};

function App() {
  const [language, setLanguage] = useState<Language>('en');
  const [currentPage, setCurrentPage] = useState<'home' | 'chat' | 'voice'>(
    window.location.hash === '#chat' ? 'chat' : window.location.hash === '#voice' ? 'voice' : 'home',
  );
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [result, setResult] = useState<PredictionResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const t = UI_TEXT[language];

  useEffect(() => {
    document.documentElement.lang = language === 'bn' ? 'bn' : 'en';
  }, [language]);

  useEffect(() => {
    const syncPageWithHash = () => {
      setCurrentPage(
        window.location.hash === '#chat' ? 'chat' : window.location.hash === '#voice' ? 'voice' : 'home',
      );
    };
    window.addEventListener('hashchange', syncPageWithHash);
    return () => window.removeEventListener('hashchange', syncPageWithHash);
  }, []);

  const statusText = useMemo(() => {
    if (loading) return t.analyzeStatus;
    if (result) return t.ready;
    return t.startStatus;
  }, [loading, result, t]);

  const predictedDisease = result ? getHarimitraDiseaseInfo(result.label, language) : null;
  const modelClasses = HARIMITRA_CLASSES.map(([modelLabel]) => modelLabel);
  const heroStats = [
    { label: t.statModel, value: 'Plant Disease CNN' },
    { label: t.statInput, value: '256 × 256' },
    { label: t.statClasses, value: language === 'bn' ? '৩৮টি শ্রেণি' : '38 classes' },
  ];

  const handleFileChange = (selectedFile: File | null) => {
    setError('');
    setResult(null);
    setFile(selectedFile);

    if (preview) {
      URL.revokeObjectURL(preview);
    }

    if (selectedFile) {
      setPreview(URL.createObjectURL(selectedFile));
    } else {
      setPreview(null);
    }
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!file) {
      setError(t.chooseImageError);
      return;
    }

    const formData = new FormData();
    formData.append('file', file);

    setLoading(true);
    setError('');

    try {
      const response = await fetch('/predict', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        const payload = await response.json().catch(() => null);
        throw new Error(language === 'en' ? payload?.detail ?? t.failedError : t.failedError);
      }

      const data = (await response.json()) as PredictionResponse;
      setResult(data);
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : t.failedError);
    } finally {
      setLoading(false);
    }
  };

  const navigateTo = (page: 'home' | 'chat' | 'voice') => {
    window.location.hash = page === 'home' ? '' : page;
  };

  const languageToggle = (
    <button
      type="button"
      className="language-toggle"
      onClick={() => setLanguage((current) => current === 'en' ? 'bn' : 'en')}
      aria-label={t.languageToggle}
      title={t.languageToggle}
    >
      <span className={language === 'en' ? 'active' : ''}>EN</span>
      <span className={language === 'bn' ? 'active' : ''}>BN</span>
    </button>
  );

  if (currentPage === 'chat') {
    return (
      <main className={`page-shell ${language === 'bn' ? 'lang-bn' : ''}`}>
        <div className="top-toolbar split-toolbar">
          <button type="button" className="page-nav-button" onClick={() => navigateTo('home')}>
            <FaArrowLeft /> {t.backHome}
          </button>
          {languageToggle}
        </div>
        <ChatPage language={language} predictionLabel={result?.label ?? null} />
      </main>
    );
  }

  if (currentPage === 'voice') {
    return (
      <main className={`page-shell ${language === 'bn' ? 'lang-bn' : ''}`}>
        <div className="top-toolbar split-toolbar">
          <button type="button" className="page-nav-button" onClick={() => navigateTo('home')}>
            <FaArrowLeft /> {t.backHome}
          </button>
          {languageToggle}
        </div>
        <VoicePage language={language} predictionLabel={result?.label ?? null} />
      </main>
    );
  }

  return (
    <main className={`page-shell ${language === 'bn' ? 'lang-bn' : ''}`}>
      <div className="top-toolbar">
        <button type="button" className="page-nav-button chat-launch-button" onClick={() => navigateTo('chat')}>
          <FaComments /> {t.openChat}
        </button>
        <button type="button" className="page-nav-button voice-launch-button" onClick={() => navigateTo('voice')}>
          <FaMicrophone /> {t.openVoice}
        </button>
        {languageToggle}
      </div>
      <section className="hero-grid">
        <div className="hero-copy">
          <div className="brand-chip">
            <FaLeaf /> {t.brand}
          </div>
          <h1>{t.heroTitle}</h1>
          <p className="hero-description">
            {t.heroDescription}
          </p>

          <div className="stat-grid">
            {heroStats.map((stat) => (
              <article className="stat-card" key={stat.label}>
                <span>{stat.label}</span>
                <strong>{stat.value}</strong>
              </article>
            ))}
          </div>

          <div className="pill-row">
            {t.features.map((pill) => (
              <span key={pill} className="pill">
                {pill}
              </span>
            ))}
          </div>
        </div>

        <div className="panel upload-panel">
          <div className="panel-header">
            <div>
              <span className="eyebrow">{t.leafScan}</span>
              <h2>{t.uploadTitle}</h2>
            </div>
            <div className="icon-badge">
              <FaUpload />
            </div>
          </div>

          <form onSubmit={handleSubmit} className="uploader-form">
            <label className="drop-zone">
              {preview ? (
                <img src={preview} alt={t.previewAlt} className="preview-image" />
              ) : (
                <div className="drop-placeholder">
                  <FaVirus />
                  <span>{t.uploadPrompt}</span>
                  <small>{t.fileTypes}</small>
                </div>
              )}
              <input
                type="file"
                accept="image/*"
                onChange={(event) => handleFileChange(event.target.files?.[0] ?? null)}
              />
            </label>

            <button className="submit-button" type="submit" disabled={loading}>
              {loading ? <FaCircleNotch className="spinner" /> : <FaShieldHeart />}
              {loading ? t.analyzing : t.predict}
            </button>
          </form>

          {error ? <div className="message error-message">{error}</div> : null}
          <div className="message status-message">{statusText}</div>
        </div>
      </section>

      <section className="result-grid">
        <article className="panel result-card">
          <div className="panel-header compact">
            <div>
              <span className="eyebrow">{t.prediction}</span>
              <h2>{t.modelResult}</h2>
            </div>
            <div className="icon-badge accent">
              <FaChartColumn />
            </div>
          </div>

          {result && predictedDisease ? (
            <div className="result-body">
              <div className="result-body-split">
                <div className="result-image-card">
                  {preview ? (
                    <img src={preview} alt={`${t.resultAltPrefix}: ${predictedDisease.displayName}`} className="result-image" />
                  ) : (
                    <div className="result-image-placeholder">
                      <FaLeaf />
                      <span>{t.noPreview}</span>
                    </div>
                  )}
                </div>

                <div className="result-content">
                  <div className="result-label-wrap">
                    <span className="result-caption">{t.predictedClass}</span>
                    <span className="result-label">{predictedDisease.displayName}</span>
                    <p>{t.confidence}: {result.confidence.toFixed(2)}%</p>
                  </div>

                  <div className="confidence-meter" aria-label={`${t.confidence}: ${result.confidence.toFixed(2)}%`}>
                    <div style={{ width: `${Math.min(result.confidence, 100)}%` }} />
                  </div>
                </div>
              </div>

              <div className="care-grid">
                <section className="care-card remedy-card">
                  <span className="care-kicker">{t.whatToDo}</span>
                  <h3>{t.remedy}</h3>
                  <ul>
                    {predictedDisease.remedy.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                </section>

                <section className="care-card prevention-card">
                  <span className="care-kicker">{t.protectCrop}</span>
                  <h3>{t.prevention}</h3>
                  <ul>
                    {predictedDisease.prevention.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                </section>
              </div>

              <p className="care-note">{t.careNote}</p>
            </div>
          ) : (
            <div className="empty-state">
              <FaVial />
              <h3>{t.noPrediction}</h3>
              <p>{t.noPredictionHelp}</p>
            </div>
          )}
        </article>

        <article className="panel info-card">
          <div className="panel-header compact">
            <div>
              <span className="eyebrow">{t.includedDiseases}</span>
              <h2>{t.classLabels}</h2>
            </div>
            <div className="icon-badge">
              <FaLeaf />
            </div>
          </div>

          <ul className="class-list">
            {modelClasses.map((modelLabel) => (
              <li key={modelLabel}>{getHarimitraDiseaseInfo(modelLabel, language).displayName}</li>
            ))}
          </ul>
        </article>
      </section>
    </main>
  );
}

export default App;
