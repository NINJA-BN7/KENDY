import React, { useContext, useEffect, useRef, useState } from 'react';
import { StoreContext } from '../App';

export default function HomePage() {
  const { products, addToCart, formatPrice, navigateTo } = useContext(StoreContext);
  const [selectedHeroTag, setSelectedHeroTag] = useState('Barchasi');
  const pageRef = useRef(null);

  // Scroll paytida elementlarning ravon paydo bo'lishi (IntersectionObserver motion)
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
          }
        });
      },
      { threshold: 0.12 }
    );

    const elements = pageRef.current?.querySelectorAll('.reveal-block');
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [products, selectedHeroTag]);

  // Vitrina uchun saralangan top mahsulotlar (maksimum 4 ta)
  const featuredProducts = products
    .filter((item) =>
      selectedHeroTag === 'Barchasi' ? true : item.category === selectedHeroTag
    )
    .slice(0, 4);

  return (
    <div ref={pageRef}>
      <style>{`
        /* ================= SCROLL REVEAL MOTION ================= */
        .reveal-block {
          opacity: 0;
          transform: translateY(26px);
          transition: opacity 0.65s cubic-bezier(0.22, 1, 0.36, 1),
                      transform 0.65s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .reveal-block.is-visible {
          opacity: 1;
          transform: translateY(0);
        }

        .delay-1 { transition-delay: 0.08s; }
        .delay-2 { transition-delay: 0.16s; }
        .delay-3 { transition-delay: 0.24s; }

        /* ================= HERO SECTION ================= */
        .hp-hero {
          max-width: 1280px;
          margin: 0 auto;
          padding: 48px 24px 72px;
          display: grid;
          grid-template-columns: 1.08fr 0.92fr;
          gap: 48px;
          align-items: center;
        }

        .hp-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background-color: var(--sky-soft);
          color: var(--sky-dark);
          border: 1px solid #C2DCF0;
          padding: 7px 14px;
          border-radius: 8px;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 0.04em;
          text-transform: uppercase;
          margin-bottom: 20px;
        }

        .hp-dot {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background-color: var(--sky-accent);
        }

        .hp-title {
          font-size: 56px;
          line-height: 1.06;
          font-weight: 700;
          color: var(--ink-primary);
          margin-bottom: 20px;
        }

        .hp-title span {
          color: var(--sky-accent);
          font-style: italic;
        }

        .hp-lead {
          font-size: 17px;
          color: var(--ink-muted);
          max-width: 540px;
          margin-bottom: 30px;
          line-height: 1.7;
        }

        .hp-hero-actions {
          display: flex;
          flex-wrap: wrap;
          gap: 14px;
          margin-bottom: 40px;
        }

        .hp-metrics {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 16px;
          padding-top: 26px;
          border-top: 1.5px solid var(--border-line);
        }

        .hp-metric-num {
          font-family: 'Cormorant Garamond', Georgia, serif;
          font-size: 32px;
          font-weight: 700;
          color: var(--ink-primary);
          line-height: 1.1;
        }

        .hp-metric-lbl {
          font-size: 13px;
          color: var(--ink-muted);
          margin-top: 4px;
        }

        /* Hero o'ng taraf kollaj */
        .hp-visual-wrap {
          position: relative;
        }

        .hp-main-frame {
          background-color: #FFFFFF;
          border: 1.5px solid var(--border-line);
          border-radius: 20px;
          padding: 14px;
        }

        .hp-main-img {
          width: 100%;
          height: 460px;
          object-fit: cover;
          border-radius: 14px;
          display: block;
        }

        .hp-float-card {
          position: absolute;
          bottom: -22px;
          left: -24px;
          background-color: #FFFFFF;
          border: 1.5px solid var(--border-line);
          border-radius: 14px;
          padding: 16px 20px;
          max-width: 260px;
          animation: floatSlow 4.5s ease-in-out infinite;
        }

        .hp-float-tag {
          display: inline-block;
          background-color: var(--sky-soft);
          color: var(--sky-dark);
          font-size: 11px;
          font-weight: 700;
          padding: 3px 9px;
          border-radius: 5px;
          margin-bottom: 6px;
        }

        /* ================= CATEGORIES STRIP ================= */
        .hp-strip-section {
          background-color: var(--bg-sand);
          border-top: 1.5px solid var(--border-line);
          border-bottom: 1.5px solid var(--border-line);
          padding: 44px 24px;
        }

        .hp-container {
          max-width: 1280px;
          margin: 0 auto;
        }

        .hp-cat-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 18px;
        }

        .hp-cat-card {
          background-color: #FFFFFF;
          border: 1.5px solid var(--border-line);
          border-radius: 14px;
          padding: 22px;
          cursor: pointer;
          transition: transform 0.25s ease, border-color 0.25s ease, background-color 0.25s ease;
        }

        .hp-cat-card:hover {
          transform: translateY(-4px);
          border-color: var(--sky-accent);
          background-color: var(--sky-soft);
        }

        .hp-cat-index {
          font-size: 12px;
          font-weight: 700;
          color: var(--sky-accent);
          margin-bottom: 10px;
          display: block;
        }

        .hp-cat-name {
          font-family: 'Cormorant Garamond', Georgia, serif;
          font-size: 24px;
          font-weight: 700;
          margin-bottom: 6px;
        }

        /* ================= FEATURED SHOWCASE ================= */
        .hp-section {
          max-width: 1280px;
          margin: 0 auto;
          padding: 80px 24px;
        }

        .hp-sec-head {
          display: flex;
          flex-wrap: wrap;
          align-items: flex-end;
          justify-content: space-between;
          gap: 20px;
          margin-bottom: 36px;
        }

        .hp-sec-title {
          font-size: 42px;
          line-height: 1.12;
          font-weight: 700;
        }

        .hp-filter-pills {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }

        .hp-pill {
          padding: 9px 16px;
          border-radius: 9px;
          border: 1.5px solid var(--border-line);
          background-color: #FFFFFF;
          color: var(--ink-muted);
          font-size: 13px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .hp-pill:hover {
          border-color: var(--sky-accent);
          color: var(--ink-primary);
        }

        .hp-pill.active {
          background-color: var(--ink-primary);
          border-color: var(--ink-primary);
          color: #FFFFFF;
        }

        .hp-products-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 22px;
        }

        .hp-prod-card {
          background-color: #FFFFFF;
          border: 1.5px solid var(--border-line);
          border-radius: 16px;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          transition: transform 0.28s ease, border-color 0.28s ease;
        }

        .hp-prod-card:hover {
          transform: translateY(-6px);
          border-color: var(--sky-accent);
        }

        .hp-prod-img-box {
          position: relative;
          height: 230px;
          overflow: hidden;
          background-color: var(--bg-sand);
          border-bottom: 1px solid var(--border-line);
        }

        .hp-prod-img-box img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.5s ease;
        }

        .hp-prod-card:hover .hp-prod-img-box img {
          transform: scale(1.05);
        }

        .hp-prod-badge {
          position: absolute;
          top: 12px;
          left: 12px;
          background-color: var(--sky-soft);
          color: var(--sky-dark);
          border: 1px solid #BDD8EE;
          font-size: 11px;
          font-weight: 700;
          padding: 4px 10px;
          border-radius: 6px;
        }

        .hp-prod-body {
          padding: 18px;
          flex: 1;
          display: flex;
          flex-direction: column;
        }

        .hp-prod-cat {
          font-size: 11px;
          text-transform: uppercase;
          letter-spacing: 0.06em;
          color: var(--sky-accent);
          font-weight: 700;
          margin-bottom: 4px;
        }

        .hp-prod-title {
          font-family: 'Cormorant Garamond', Georgia, serif;
          font-size: 22px;
          font-weight: 700;
          line-height: 1.2;
          margin-bottom: 8px;
        }

        .hp-prod-desc {
          font-size: 13px;
          color: var(--ink-muted);
          line-height: 1.55;
          margin-bottom: 16px;
          flex: 1;
        }

        .hp-prod-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          padding-top: 14px;
          border-top: 1px solid var(--border-line);
        }

        .hp-prod-price {
          font-size: 16px;
          font-weight: 700;
          color: var(--ink-primary);
        }

        /* ================= BESPOKE BANNER ================= */
        .hp-banner {
          background-color: var(--sky-soft);
          border: 1.5px solid #C2DCF0;
          border-radius: 20px;
          padding: 48px;
          display: grid;
          grid-template-columns: 1.2fr 0.8fr;
          gap: 32px;
          align-items: center;
        }

        .hp-banner-card {
          background-color: #FFFFFF;
          border: 1.5px solid #C2DCF0;
          border-radius: 14px;
          padding: 24px;
        }

        @media (max-width: 1060px) {
          .hp-hero {
            grid-template-columns: 1fr;
            padding-top: 32px;
          }
          .hp-title {
            font-size: 44px;
          }
          .hp-products-grid {
            grid-template-columns: repeat(2, 1fr);
          }
          .hp-cat-grid {
            grid-template-columns: repeat(2, 1fr);
          }
          .hp-banner {
            grid-template-columns: 1fr;
            padding: 32px 24px;
          }
          .hp-float-card {
            left: 14px;
            bottom: 14px;
          }
        }

        @media (max-width: 600px) {
          .hp-title {
            font-size: 36px;
          }
          .hp-products-grid {
            grid-template-columns: 1fr;
          }
          .hp-cat-grid {
            grid-template-columns: 1fr;
          }
          .hp-main-img {
            height: 320px;
          }
        }
      `}</style>

      {/* 1. HERO SECTION */}
      <section className="hp-hero">
        <div className="reveal-block is-visible">
          <div className="hp-eyebrow">
            <span className="hp-dot"></span>
            Toshkent • Mualliflik qandolat uyi
          </div>

          <h1 className="hp-title">
            Har bir bo‘lakda <span>fransuz nafisligi</span> va tabiiy ta’m
          </h1>

          <p className="hp-lead">
            VaniLuxe ustaxonasida shirinliklar faqat tabiiy 82.5% sariyog‘, Belgiya shokoladi, Madagaskar vanili va yangi mavsumiy rezavorlardan har kuni tongda tayyorlanadi.
          </p>

          <div className="hp-hero-actions">
            <button className="btn-primary" onClick={() => navigateTo('catalog')}>
              Menyuni ko‘rish
            </button>
            <button className="btn-outline" onClick={() => navigateTo('about')}>
              Maxsus tort buyurtma qilish
            </button>
          </div>

          <div className="hp-metrics">
            <div>
              <div className="hp-metric-num">100%</div>
              <div className="hp-metric-lbl">Tabiiy masalliqlar</div>
            </div>
            <div>
              <div className="hp-metric-num">45 daq</div>
              <div className="hp-metric-lbl">Toshkent bo‘ylab yetkazish</div>
            </div>
            <div>
              <div className="hp-metric-num">4.9 ★</div>
              <div className="hp-metric-lbl">Mijozlar bahosi</div>
            </div>
          </div>
        </div>

        <div className="hp-visual-wrap reveal-block is-visible delay-1">
          <div className="hp-main-frame">
            <img
              src="https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=1000&q=85"
              alt="VaniLuxe mualliflik shirinligi"
              className="hp-main-img"
            />
          </div>

          <div className="hp-float-card">
            <span className="hp-float-tag">Bugun pishirildi</span>
            <div style={{ fontWeight: 700, fontSize: '15px', marginBottom: '3px' }}>
              Pistachio & Malina Kolleksiyasi
            </div>
            <div style={{ fontSize: '12px', color: 'var(--ink-muted)' }}>
              Eron pistasi pastasi va yangi uzilgan malinalar bilan
            </div>
          </div>
        </div>
      </section>

      {/* 2. KATEGORIYALAR BO'LIMI */}
      <section className="hp-strip-section">
        <div className="hp-container">
          <div className="hp-cat-grid">
            {[
              { idx: '01', name: 'Mualliflik Tortlari', desc: 'Bayram va tug‘ilgan kunlar uchun 1.2–2.5 kg tortlar' },
              { idx: '02', name: 'Fransuz Pirojniylari', desc: 'Tartalet, chizkeyk va mussli individual shirinliklar' },
              { idx: '03', name: 'Ekler va Makaron', desc: 'Sovg‘abop qutilardagi rang-barang makaronlar' },
              { idx: '04', name: 'Ertalabki Pishiriqlar', desc: 'Qarsildoq kruassan va danish bulochkalari' }
            ].map((cat, index) => (
              <div
                key={cat.idx}
                className={`hp-cat-card reveal-block delay-${index % 3}`}
                onClick={() => navigateTo('catalog')}
              >
                <span className="hp-cat-index">{cat.idx} — BO‘LIM</span>
                <h3 className="hp-cat-name">{cat.name}</h3>
                <p style={{ fontSize: '13px', color: 'var(--ink-muted)' }}>{cat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. MASHHUR SHIRINLIKLAR VITRINASI */}
      <section className="hp-section">
        <div className="hp-sec-head reveal-block">
          <div>
            <span
              style={{
                fontSize: '12px',
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
                color: 'var(--sky-accent)'
              }}
            >
              VaniLuxe Vitrina
            </span>
            <h2 className="hp-sec-title">Eng ko‘p sevilgan shirinliklar</h2>
          </div>

          <div className="hp-filter-pills">
            {['Barchasi', 'Tortlar', 'Pirojniylar', 'Ekler va Makaron'].map((tag) => (
              <button
                key={tag}
                className={`hp-pill ${selectedHeroTag === tag ? 'active' : ''}`}
                onClick={() => setSelectedHeroTag(tag)}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>

        <div className="hp-products-grid">
          {featuredProducts.map((item, idx) => (
            <article
              key={item.id}
              className={`hp-prod-card reveal-block delay-${idx % 3}`}
            >
              <div className="hp-prod-img-box">
                <img
                  src={item.image}
                  alt={item.name}
                  onError={(e) => {
                    e.target.src =
                      'https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=600&q=80';
                  }}
                />
                {item.badge && <span className="hp-prod-badge">{item.badge}</span>}
              </div>

              <div className="hp-prod-body">
                <span className="hp-prod-cat">
                  {item.category} • {item.weight}
                </span>
                <h3 className="hp-prod-title">{item.name}</h3>
                <p className="hp-prod-desc">
                  {item.description.length > 88
                    ? item.description.slice(0, 88) + '...'
                    : item.description}
                </p>

                <div className="hp-prod-footer">
                  <span className="hp-prod-price">{formatPrice(item.price)}</span>
                  <button
                    className="btn-sky"
                    style={{ padding: '9px 14px', fontSize: '13px' }}
                    onClick={() => addToCart(item, 1)}
                  >
                    + Savatchaga
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div style={{ textAlign: 'center', marginTop: '40px' }} className="reveal-block">
          <button className="btn-outline" onClick={() => navigateTo('catalog')}>
            Barcha {products.length} ta shirinlikni ko‘rish →
          </button>
        </div>
      </section>

      {/* 4. MAXSUS BUYURTMA BANNERI */}
      <section className="hp-section" style={{ paddingTop: '10px' }}>
        <div className="hp-banner reveal-block">
          <div>
            <span
              style={{
                display: 'inline-block',
                backgroundColor: '#FFFFFF',
                color: 'var(--sky-dark)',
                fontSize: '12px',
                fontWeight: 700,
                padding: '5px 12px',
                borderRadius: '6px',
                marginBottom: '14px'
              }}
            >
              Individual dizayn va ta’m
            </span>
            <h2 className="hp-sec-title" style={{ marginBottom: '14px' }}>
              To‘y, yubiley va korporativ tadbirlar uchun maxsus tortlar
            </h2>
            <p style={{ fontSize: '15px', color: 'var(--ink-primary)', maxWidth: '520px', marginBottom: '24px' }}>
              Biskvit turi, krem nachinkasi, qavatlar soni va bezak uslubini o‘zingiz tanlang. Qandolatchilarimiz 24 soat ichida buyurtmangizni tayyorlab berishadi.
            </p>
            <button className="btn-primary" onClick={() => navigateTo('about')}>
              Buyurtma kalkulyatoriga o‘tish
            </button>
          </div>

          <div className="hp-banner-card">
            <h4 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '24px', marginBottom: '14px' }}>
              Nima uchun VaniLuxe?
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '14px' }}>
              <li style={{ display: 'flex', gap: '10px' }}>
                <strong style={{ color: 'var(--sky-accent)' }}>01.</strong>
                <span>Margarin va sun’iy aromatizatorlardan mutlaqo foydalanilmaydi.</span>
              </li>
              <li style={{ display: 'flex', gap: '10px' }}>
                <strong style={{ color: 'var(--sky-accent)' }}>02.</strong>
                <span>Har bir tort maxsus sovutgichli qutilarda xavfsiz yetkaziladi.</span>
              </li>
              <li style={{ display: 'flex', gap: '10px' }}>
                <strong style={{ color: 'var(--sky-accent)' }}>03.</strong>
                <span>Katta tadbirlar uchun bepul degustatsiya to‘plami taqdim etiladi.</span>
              </li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}