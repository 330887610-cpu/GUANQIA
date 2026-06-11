export default function Hero({ hero }) {
  const scrollToGallery = () => {
    const gallery = document.getElementById('gallery');
    if (gallery) {
      gallery.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const bgStyle = hero.backgroundImage
    ? {
        backgroundImage: `linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.75)), url(${hero.backgroundImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }
    : {
        background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)',
      };

  return (
    <section className="hero" style={bgStyle}>
      <div className="hero__content">
        <p className="hero__greeting animate-in" style={{ animationDelay: '0.1s' }}>
          你好，我是
        </p>
        <h1 className="hero__name animate-in" style={{ animationDelay: '0.3s' }}>
          {hero.name}
        </h1>
        <p className="hero__title animate-in" style={{ animationDelay: '0.5s' }}>
          {hero.title}
        </p>
        <p className="hero__tagline animate-in" style={{ animationDelay: '0.7s' }}>
          {hero.tagline}
        </p>
        <button
          className="hero__cta animate-in"
          style={{ animationDelay: '0.9s' }}
          onClick={scrollToGallery}
        >
          查看作品
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M7 13l5 5 5-5M7 6l5 5 5-5" />
          </svg>
        </button>
      </div>

      {/* 向下箭头指示 */}
      <div className="hero__scroll-indicator" onClick={scrollToGallery}>
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M7 13l5 5 5-5" />
        </svg>
      </div>
    </section>
  );
}
