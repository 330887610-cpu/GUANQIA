import { useState, useEffect, useCallback } from 'react';
import config from './data/config.js';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Gallery from './components/Gallery';
import Contact from './components/Contact';
import './App.css';

function App() {
  const [lightboxWork, setLightboxWork] = useState(null);

  // 灯箱打开时禁止背景滚动
  useEffect(() => {
    document.body.style.overflow = lightboxWork ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [lightboxWork]);

  // ESC 关闭灯箱
  const handleKeyDown = useCallback((e) => {
    if (e.key === 'Escape') setLightboxWork(null);
  }, []);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  const handleWorkClick = (work) => {
    setLightboxWork(work);
  };

  const closeLightbox = (e) => {
    if (e.target === e.currentTarget) {
      setLightboxWork(null);
    }
  };

  return (
    <>
      <Navbar siteName={config.siteName} navigation={config.navigation} />
      <Hero hero={config.hero} />
      <About about={config.about} />
      <Gallery works={config.works} onWorkClick={handleWorkClick} />
      <Contact contact={config.contact} siteName={config.siteName} />

      {/* 灯箱 */}
      {lightboxWork && (
        <div className="lightbox" onClick={closeLightbox}>
          <div className="lightbox__content">
            <button
              className="lightbox__close"
              onClick={() => setLightboxWork(null)}
              aria-label="关闭"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>

            <div className="lightbox__image-wrap">
              {lightboxWork.image ? (
                <img src={lightboxWork.image} alt={lightboxWork.title} className="lightbox__image" />
              ) : (
                <div className="lightbox__placeholder">
                  <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
                    <rect x="3" y="3" width="18" height="18" rx="2" />
                    <circle cx="8.5" cy="8.5" r="1.5" />
                    <path d="M21 15l-5-5L5 21" />
                  </svg>
                </div>
              )}
            </div>

            <div className="lightbox__info">
              <h3 className="lightbox__title">{lightboxWork.title}</h3>
              <p className="lightbox__desc">{lightboxWork.description}</p>
              <div className="lightbox__tags">
                {lightboxWork.tags.map((tag) => (
                  <span key={tag} className="lightbox__tag">{tag}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default App;
