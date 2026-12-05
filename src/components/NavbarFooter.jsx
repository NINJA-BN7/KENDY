import React, { useState, useEffect, useContext } from 'react';
import { StoreContext } from '../App';

export default function NavbarFooter({ children }) {
  const {
    activePage,
    navigateTo,
    totalCartCount,
    setIsCartOpen,
    isAdmin,
    setIsLoginOpen,
    handleLogout,
    showToast
  } = useContext(StoreContext);

  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [newsletterEmail, setNewsletterEmail] = useState('');

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (page) => {
    setMobileMenuOpen(false);
    navigateTo(page);
  };

  const handleNewsletter = (e) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    setNewsletterEmail('');
    showToast("Rahmat! Yangi mavsumiy menyular haqida xabardor qilamiz.");
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <style>{`
        /* ================= HEADER & NAVBAR ================= */
        .vl-header {
          position: sticky;
          top: 0;
          z-index: 950;
          background-color: var(--bg-cream);
          border-bottom: 1.5px solid var(--border-line);
          transition: background-color 0.25s ease, padding 0.25s ease;
        }

        .vl-header.scrolled {
          background-color: #FFFFFF;
        }

        .vl-top-strip {
          background-color: var(--sky-soft);
          color: var(--ink-primary);
          font-size: 12px;
          font-weight: 600;
          text-align: center;
          padding: 7px 16px;
          border-bottom: 1px solid #C8DDF0;
          letter-spacing: 0.02em;
        }

        .vl-nav-inner {
          max-width: 1280px;
          margin: 0 auto;
          padding: 16px 24px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
        }

        .vl-brand {
          display: flex;
          align-items: center;
          gap: 12px;
          cursor: pointer;
          text-decoration: none;
          color: var(--ink-primary);
        }

        .vl-brand-mark {
          width: 42px;
          height: 42px;
          border-radius: 10px;
          background-color: var(--ink-primary);
          color: var(--bg-cream);
          display: flex;
          align-items: center;
          justify-content: center;
          font-family: 'Cormorant Garamond', Georgia, serif;
          font-size: 24px;
          font-weight: 700;
          transition: background-color 0.25s ease, transform 0.25s ease;
        }

        .vl-brand:hover .vl-brand-mark {
          background-color: var(--sky-accent);
          transform: rotate(-4deg);
        }

        .vl-brand-text {
          display: flex;
          flex-direction: column;
          line-height: 1.1;
        }

        .vl-brand-name {
          font-family: 'Cormorant Garamond', Georgia, serif;
          font-size: 26px;
          font-weight: 700;
          letter-spacing: 0.01em;
        }

        .vl-brand-sub {
          font-size: 10px;
          text-transform: uppercase;
          letter-spacing: 0.14em;
          color: var(--ink-muted);
          font-weight: 600;
        }

        .vl-nav-links {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .vl-nav-link {
          background: transparent;
          border: 1.5px solid transparent;
          padding: 9px 16px;
          border-radius: 9px;
          font-size: 14px;
          font-weight: 600;
          color: var(--ink-muted);
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .vl-nav-link:hover {
          color: var(--ink-primary);
          background-color: var(--bg-sand);
        }

        .vl-nav-link.active {
          color: var(--ink-primary);
          background-color: var(--sky-soft);
          border-color: #BDD8EE;
        }

        .vl-nav-actions {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .vl-cart-btn {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 10px 16px;
          border-radius: 10px;
          border: 1.5px solid var(--border-line);
          background-color: #FFFFFF;
          color: var(--ink-primary);
          font-size: 13px;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .vl-cart-btn:hover {
          border-color: var(--sky-accent);
          background-color: var(--sky-soft);
        }

        .vl-cart-badge {
          background-color: var(--sky-accent);
          color: #FFFFFF;
          font-size: 11px;
          font-weight: 700;
          min-width: 22px;
          height: 22px;
          padding: 0 6px;
          border-radius: 6px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
        }

        .vl-admin-btn {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          padding: 10px 16px;
          border-radius: 10px;
          border: 1.5px solid var(--ink-primary);
          background-color: var(--ink-primary);
          color: #FFFFFF;
          font-size: 13px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .vl-admin-btn:hover {
          background-color: var(--sky-accent);
          border-color: var(--sky-accent);
        }

        .vl-admin-btn.logged {
          background-color: var(--sky-accent);
          border-color: var(--sky-accent);
        }

        .vl-burger {
          display: none;
          width: 42px;
          height: 42px;
          border-radius: 10px;
          border: 1.5px solid var(--border-line);
          background-color: #FFFFFF;
          color: var(--ink-primary);
          font-size: 20px;
          cursor: pointer;
          align-items: center;
          justify-content: center;
        }

        /* Mobil menyu */
        .vl-mobile-drawer {
          background-color: #FFFFFF;
          border-bottom: 1.5px solid var(--border-line);
          padding: 18px 24px 24px;
          display: flex;
          flex-direction: column;
          gap: 10px;
          animation: fadeUpMotion 0.25s ease forwards;
        }

        /* ================= FOOTER ================= */
        .vl-footer {
          margin-top: auto;
          background-color: var(--ink-primary);
          color: #F4EFE6;
          border-top: 2px solid var(--ink-primary);
        }

        .vl-footer-inner {
          max-width: 1280px;
          margin: 0 auto;
          padding: 64px 24px 36px;
        }

        .vl-footer-grid {
          display: grid;
          grid-template-columns: 1.4fr 1fr 1fr 1.2fr;
          gap: 40px;
          padding-bottom: 48px;
          border-bottom: 1px solid #35302B;
        }

        .vl-footer-title {
          font-family: 'Cormorant Garamond', Georgia, serif;
          font-size: 21px;
          font-weight: 700;
          color: #FFFFFF;
          margin-bottom: 16px;
        }

        .vl-footer-text {
          font-size: 14px;
          color: #BDB4A8;
          line-height: 1.7;
        }

        .vl-footer-list {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .vl-footer-link {
          background: none;
          border: none;
          padding: 0;
          color: #BDB4A8;
          font-size: 14px;
          cursor: pointer;
          text-align: left;
          transition: color 0.2s ease, transform 0.2s ease;
        }

        .vl-footer-link:hover {
          color: #9CC9EC;
          transform: translateX(4px);
        }

        .vl-newsletter-form {
          display: flex;
          gap: 8px;
          margin-top: 14px;
        }

        .vl-newsletter-input {
          flex: 1;
          padding: 11px 14px;
          border-radius: 9px;
          border: 1.5px solid #413B35;
          background-color: #292521;
          color: #FFFFFF;
          font-size: 13px;
        }

        .vl-newsletter-input:focus {
          outline: none;
          border-color: var(--sky-accent);
        }

        .vl-footer-bottom {
          padding-top: 24px;
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          font-size: 13px;
          color: #9A9084;
        }

        .vl-tag-pill {
          display: inline-block;
          background-color: #2B2723;
          border: 1px solid #3E3832;
          color: #DCEBF7;
          padding: 5px 11px;
          border-radius: 6px;
          font-size: 12px;
          font-weight: 600;
        }

        @media (max-width: 960px) {
          .vl-nav-links {
            display: none;
          }
          .vl-burger {
            display: flex;
          }
          .vl-footer-grid {
            grid-template-columns: 1fr 1fr;
          }
        }

        @media (max-width: 600px) {
          .vl-footer-grid {
            grid-template-columns: 1fr;
            gap: 28px;
          }
          .vl-nav-inner {
            padding: 14px 16px;
          }
          .vl-cart-label {
            display: none;
          }
        }
      `}</style>

      {/* Yuqori axborot tasmasi */}
      <div className="vl-top-strip">
        Har kuni soat 08:00 dan yangi pishirilgan fransuz va mualliflik shirinliklari • Toshkent bo‘ylab tezkor yetkazib berish
      </div>

      {/* Asosiy Header */}
      <header className={`vl-header ${isScrolled ? 'scrolled' : ''}`}>
        <div className="vl-nav-inner">
          {/* Brend logotipi */}
          <div className="vl-brand" onClick={() => handleNavClick('home')}>
            <div className="vl-brand-mark">V</div>
            <div className="vl-brand-text">
              <span className="vl-brand-name">VaniLuxe</span>
              <span className="vl-brand-sub">Atelier de Pâtisserie</span>
            </div>
          </div>

          {/* Asosiy 3 ta sahifa navigatsiyasi */}
          <nav className="vl-nav-links" aria-label="Asosiy menyu">
            <button
              className={`vl-nav-link ${activePage === 'home' ? 'active' : ''}`}
              onClick={() => handleNavClick('home')}
            >
              Bosh sahifa
            </button>
            <button
              className={`vl-nav-link ${activePage === 'catalog' ? 'active' : ''}`}
              onClick={() => handleNavClick('catalog')}
            >
              Katalog va Menyu
            </button>
            <button
              className={`vl-nav-link ${activePage === 'about' ? 'active' : ''}`}
              onClick={() => handleNavClick('about')}
            >
              Biz haqimizda & Buyurtma
            </button>
            {isAdmin && (
              <button
                className={`vl-nav-link ${activePage === 'admin' ? 'active' : ''}`}
                onClick={() => handleNavClick('admin')}
              >
                Admin Panel
              </button>
            )}
          </nav>

          {/* O'ng tarafdagi tugmalar */}
          <div className="vl-nav-actions">
            <button
              className="vl-cart-btn"
              onClick={() => setIsCartOpen(true)}
              aria-label="Savatchani ochish"
            >
              <span className="vl-cart-label">Savatcha</span>
              <span className="vl-cart-badge">{totalCartCount}</span>
            </button>

            {isAdmin ? (
              <button
                className="vl-admin-btn logged"
                onClick={() => handleNavClick('admin')}
              >
                Admin Panel
              </button>
            ) : (
              <button
                className="vl-admin-btn"
                onClick={() => setIsLoginOpen(true)}
              >
                Kirish
              </button>
            )}

            <button
              className="vl-burger"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Menyuni ochish"
            >
              {mobileMenuOpen ? '✕' : '☰'}
            </button>
          </div>
        </div>

        {/* Mobil menyu */}
        {mobileMenuOpen && (
          <div className="vl-mobile-drawer">
            <button
              className={`vl-nav-link ${activePage === 'home' ? 'active' : ''}`}
              style={{ textAlign: 'left' }}
              onClick={() => handleNavClick('home')}
            >
              Bosh sahifa
            </button>
            <button
              className={`vl-nav-link ${activePage === 'catalog' ? 'active' : ''}`}
              style={{ textAlign: 'left' }}
              onClick={() => handleNavClick('catalog')}
            >
              Katalog va Menyu
            </button>
            <button
              className={`vl-nav-link ${activePage === 'about' ? 'active' : ''}`}
              style={{ textAlign: 'left' }}
              onClick={() => handleNavClick('about')}
            >
              Biz haqimizda & Buyurtma
            </button>
            {isAdmin ? (
              <>
                <button
                  className={`vl-nav-link ${activePage === 'admin' ? 'active' : ''}`}
                  style={{ textAlign: 'left' }}
                  onClick={() => handleNavClick('admin')}
                >
                  Admin Panel (Boshqaruv)
                </button>
                <button
                  className="vl-nav-link"
                  style={{ textAlign: 'left', color: 'var(--danger)' }}
                  onClick={() => {
                    setMobileMenuOpen(false);
                    handleLogout();
                  }}
                >
                  Admin tizimidan chiqish
                </button>
              </>
            ) : (
              <button
                className="btn-primary"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setIsLoginOpen(true);
                }}
              >
                Admin Kirish
              </button>
            )}
          </div>
        )}
      </header>

      {/* Sahifalar kontenti */}
      <div style={{ flex: 1 }}>{children}</div>

      {/* Footer */}
      <footer className="vl-footer">
        <div className="vl-footer-inner">
          <div className="vl-footer-grid">
            {/* 1-ustun */}
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '14px' }}>
                <div
                  style={{
                    width: '36px',
                    height: '36px',
                    borderRadius: '8px',
                    backgroundColor: 'var(--sky-soft)',
                    color: 'var(--ink-primary)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontFamily: 'Cormorant Garamond, serif',
                    fontSize: '22px',
                    fontWeight: 700
                  }}
                >
                  V
                </div>
                <span
                  style={{
                    fontFamily: 'Cormorant Garamond, serif',
                    fontSize: '26px',
                    fontWeight: 700,
                    color: '#FFFFFF'
                  }}
                >
                  VaniLuxe
                </span>
              </div>
              <p className="vl-footer-text">
                Tabiiy Belgiya shokoladi, Madagaskar vanili va yangi mavsumiy mevalardan qo‘l mehnatida tayyorlanadigan mualliflik qandolat uyi.
              </p>
              <div style={{ marginTop: '16px', display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                <span className="vl-tag-pill">100% Tabiiy sariyog‘</span>
                <span className="vl-tag-pill">Halol sertifikat</span>
              </div>
            </div>

            {/* 2-ustun */}
            <div>
              <h4 className="vl-footer-title">Sahifalar</h4>
              <ul className="vl-footer-list">
                <li>
                  <button className="vl-footer-link" onClick={() => handleNavClick('home')}>
                    Bosh sahifa
                  </button>
                </li>
                <li>
                  <button className="vl-footer-link" onClick={() => handleNavClick('catalog')}>
                    Shirinliklar katalogi
                  </button>
                </li>
                <li>
                  <button className="vl-footer-link" onClick={() => handleNavClick('about')}>
                    Maxsus tort buyurtmasi
                  </button>
                </li>
                <li>
                  <button
                    className="vl-footer-link"
                    onClick={() => (isAdmin ? handleNavClick('admin') : setIsLoginOpen(true))}
                  >
                    {isAdmin ? 'Admin Panel' : 'Xodimlar kirishi'}
                  </button>
                </li>
              </ul>
            </div>

            {/* 3-ustun */}
            <div>
              <h4 className="vl-footer-title">Filiallarimiz</h4>
              <div className="vl-footer-text" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <div>
                  <strong style={{ color: '#FFFFFF', display: 'block' }}>Shayxontohur filiali</strong>
                  Navoiy ko‘chasi, 24-uy • 08:00 – 22:00
                </div>
                <div>
                  <strong style={{ color: '#FFFFFF', display: 'block' }}>Mirzo Ulug‘bek filiali</strong>
                  Buyuk Ipak Yo‘li, 105 • 08:30 – 22:30
                </div>
                <div style={{ color: '#9CC9EC', fontWeight: 600 }}>
                  +998 (71) 200-77-88
                </div>
              </div>
            </div>

            {/* 4-ustun */}
            <div>
              <h4 className="vl-footer-title">Yangi menyu xabarnomasi</h4>
              <p className="vl-footer-text">
                Mavsumiy tortlar va bayram kolleksiyalari chiqqanda birinchi bo‘lib xabar oling.
              </p>
              <form className="vl-newsletter-form" onSubmit={handleNewsletter}>
                <input
                  type="email"
                  className="vl-newsletter-input"
                  placeholder="Email manzilingiz..."
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  required
                />
                <button type="submit" className="btn-sky" style={{ padding: '10px 16px' }}>
                  Obuna
                </button>
              </form>
            </div>
          </div>

          <div className="vl-footer-bottom">
            <span>© {new Date().getFullYear()} VaniLuxe Atelier de Pâtisserie. Barcha huquqlar himoyalangan.</span>
            <span>Toshkent, O‘zbekiston</span>
          </div>
        </div>
      </footer>
    </div>
  );
}