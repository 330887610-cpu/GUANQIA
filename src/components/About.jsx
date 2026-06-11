export default function About({ about }) {
  return (
    <section id="about" className="about section">
      <div className="container">
        <span className="section-label">About</span>
        <h2 className="section-heading">关于我</h2>

        <div className="about__grid">
          <div className="about__text">
            {about.paragraphs.map((text, i) => (
              <p key={i} className="about__paragraph">
                {text}
              </p>
            ))}

            {about.skills && about.skills.length > 0 && (
              <div className="about__skills">
                {about.skills.map((skill) => (
                  <span key={skill} className="about__skill-tag">
                    {skill}
                  </span>
                ))}
              </div>
            )}
          </div>

          <div className="about__avatar-col">
            {about.avatar ? (
              <img
                src={about.avatar}
                alt="头像"
                className="about__avatar"
              />
            ) : (
              <div className="about__avatar-placeholder">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                  <circle cx="12" cy="7" r="4" />
                </svg>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
