import { useState, useEffect } from 'react';

export default function Navbar({ siteName, navigation }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    // 监听滚动区域，高亮当前导航项
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection('#' + entry.target.id);
          }
        });
      },
      { threshold: 0.3 }
    );

    const sections = navigation
      .map((item) => item.anchor.replace('#', ''))
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    sections.forEach((section) => observer.observe(section));

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      observer.disconnect();
    };
  }, [navigation]);

  const handleNavClick = (e, anchor) => {
    e.preventDefault();
    setMenuOpen(false);
    const target = document.getElementById(anchor.replace('#', ''));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className={`navbar${scrolled ? ' navbar--scrolled' : ''}`}>
      <div className="navbar__inner container">
        <a href="#" className="navbar__brand" onClick={(e) => handleNavClick(e, '#')}>
          {siteName}
        </a>

        {/* 桌面导航 */}
        <ul className="navbar__links">
          {navigation.map((item) => (
            <li key={item.anchor}>
              <a
                href={item.anchor}
                className={`navbar__link${activeSection === item.anchor ? ' navbar__link--active' : ''}`}
                onClick={(e) => handleNavClick(e, item.anchor)}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        {/* 移动端汉堡按钮 */}
        <button
          className={`navbar__hamburger${menuOpen ? ' navbar__hamburger--open' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="切换菜单"
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      {/* 移动端菜单 */}
      <div className={`navbar__mobile${menuOpen ? ' navbar__mobile--open' : ''}`}>
        <ul className="navbar__mobile-links">
          {navigation.map((item) => (
            <li key={item.anchor}>
              <a
                href={item.anchor}
                onClick={(e) => handleNavClick(e, item.anchor)}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
