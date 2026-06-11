export default function Contact({ contact, siteName }) {
  const currentYear = new Date().getFullYear();

  return (
    <section id="contact" className="contact section">
      <div className="container">
        <span className="section-label">Contact</span>
        <h2 className="section-heading">联系我</h2>

        <div className="contact__content">
          <p className="contact__intro">
            如果你对我的作品感兴趣，欢迎通过以下方式联系我
          </p>

          {contact.email && (
            <a href={`mailto:${contact.email}`} className="contact__email">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                <polyline points="22,6 12,13 2,6" />
              </svg>
              {contact.email}
            </a>
          )}

          {contact.socialLinks && contact.socialLinks.length > 0 && (
            <div className="contact__social">
              {contact.socialLinks.map((link) => (
                <a
                  key={link.platform}
                  href={link.url}
                  className="contact__social-link"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {link.platform}
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                    <polyline points="15 3 21 3 21 9" />
                    <line x1="10" y1="14" x2="21" y2="3" />
                  </svg>
                </a>
              ))}
            </div>
          )}
        </div>
      </div>

      <footer className="contact__footer">
        <div className="container">
          <p className="contact__copyright">
            &copy; {currentYear} {siteName}. All Rights Reserved.
          </p>
        </div>
      </footer>
    </section>
  );
}
