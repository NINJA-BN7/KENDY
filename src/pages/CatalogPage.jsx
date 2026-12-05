import React, { useContext, useState, useMemo } from 'react';
import { StoreContext } from '../App';

export default function CatalogPage() {
  const { products, addToCart, formatPrice } = useContext(StoreContext);

  const [selectedCategory, setSelectedCategory] = useState('Barchasi');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('default');
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [modalQty, setModalQty] = useState(1);

  // Mavjud barcha kategoriyalarni dinamik yig'ish
  const categories = useMemo(() => {
    const uniqueCats = Array.from(new Set(products.map((p) => p.category)));
    return ['Barchasi', ...uniqueCats];
  }, [products]);

  // Filtrlangan va saralangan mahsulotlar
  const filteredProducts = useMemo(() => {
    let list = products.filter((item) => {
      const matchesCat =
        selectedCategory === 'Barchasi' || item.category === selectedCategory;
      const matchesQuery =
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCat && matchesQuery;
    });

    if (sortBy === 'price-asc') {
      list = [...list].sort((a, b) => Number(a.price) - Number(b.price));
    } else if (sortBy === 'price-desc') {
      list = [...list].sort((a, b) => Number(b.price) - Number(a.price));
    } else if (sortBy === 'name-asc') {
      list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    }

    return list;
  }, [products, selectedCategory, searchQuery, sortBy]);

  const openQuickView = (product) => {
    setQuickViewProduct(product);
    setModalQty(1);
  };

  return (
    <div className="cat-page-wrap">
      <style>{`
        .cat-page-wrap {
          max-width: 1280px;
          margin: 0 auto;
          padding: 44px 24px 88px;
        }

        /* Yuqori sarlavha bloki */
        .cat-header-box {
          background-color: var(--bg-surface);
          border: 1.5px solid var(--border-line);
          border-radius: 18px;
          padding: 36px 40px;
          margin-bottom: 28px;
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: space-between;
          gap: 24px;
        }

        .cat-eyebrow {
          display: inline-block;
          background-color: var(--sky-soft);
          color: var(--sky-dark);
          font-size: 12px;
          font-weight: 700;
          padding: 5px 12px;
          border-radius: 6px;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          margin-bottom: 10px;
        }

        .cat-main-title {
          font-size: 44px;
          line-height: 1.1;
          font-weight: 700;
          color: var(--ink-primary);
        }

        .cat-sub-text {
          font-size: 15px;
          color: var(--ink-muted);
          max-width: 560px;
          margin-top: 8px;
        }

        .cat-count-pill {
          background-color: var(--bg-sand);
          border: 1.5px solid var(--border-line);
          padding: 14px 22px;
          border-radius: 12px;
          text-align: center;
        }

        /* Filtr va qidiruv paneli */
        .cat-controls-bar {
          background-color: var(--bg-surface);
          border: 1.5px solid var(--border-line);
          border-radius: 16px;
          padding: 20px 24px;
          margin-bottom: 32px;
          display: flex;
          flex-direction: column;
          gap: 18px;
        }

        .cat-top-controls {
          display: flex;
          flex-wrap: wrap;
          gap: 14px;
          align-items: center;
          justify-content: space-between;
        }

        .cat-search-box {
          position: relative;
          flex: 1;
          min-width: 260px;
          max-width: 440px;
        }

        .cat-search-input {
          width: 100%;
          padding: 12px 16px;
          border: 1.5px solid var(--border-line);
          border-radius: 10px;
          background-color: var(--bg-cream);
          font-size: 14px;
          color: var(--ink-primary);
          transition: border-color 0.2s ease, background-color 0.2s ease;
        }

        .cat-search-input:focus {
          outline: none;
          border-color: var(--sky-accent);
          background-color: #FFFFFF;
        }

        .cat-sort-select {
          padding: 12px 16px;
          border: 1.5px solid var(--border-line);
          border-radius: 10px;
          background-color: var(--bg-cream);
          font-size: 14px;
          font-weight: 600;
          color: var(--ink-primary);
          cursor: pointer;
        }

        .cat-sort-select:focus {
          outline: none;
          border-color: var(--sky-accent);
        }

        .cat-tabs-row {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          padding-top: 14px;
          border-top: 1px solid var(--border-line);
        }

        .cat-tab-btn {
          padding: 9px 18px;
          border-radius: 9px;
          border: 1.5px solid var(--border-line);
          background-color: var(--bg-cream);
          color: var(--ink-muted);
          font-size: 13px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .cat-tab-btn:hover {
          border-color: var(--sky-accent);
          color: var(--ink-primary);
        }

        .cat-tab-btn.active {
          background-color: var(--sky-accent);
          border-color: var(--sky-accent);
          color: #FFFFFF;
        }

        /* Mahsulotlar setkasi */
        .cat-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 24px;
        }

        @keyframes cardAppear {
          from {
            opacity: 0;
            transform: translateY(18px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .cat-card {
          background-color: var(--bg-surface);
          border: 1.5px solid var(--border-line);
          border-radius: 16px;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          animation: cardAppear 0.4s cubic-bezier(0.22, 1, 0.36, 1) backwards;
          transition: transform 0.28s ease, border-color 0.28s ease;
        }

        .cat-card:hover {
          transform: translateY(-6px);
          border-color: var(--sky-accent);
        }

        .cat-img-wrap {
          position: relative;
          height: 235px;
          background-color: var(--bg-sand);
          border-bottom: 1px solid var(--border-line);
          overflow: hidden;
          cursor: pointer;
        }

        .cat-img-wrap img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.5s ease;
        }

        .cat-card:hover .cat-img-wrap img {
          transform: scale(1.06);
        }

        .cat-badge {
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

        .cat-quick-hint {
          position: absolute;
          bottom: 12px;
          right: 12px;
          background-color: rgba(30, 27, 24, 0.88);
          color: #FFFFFF;
          font-size: 11px;
          font-weight: 600;
          padding: 6px 11px;
          border-radius: 7px;
          opacity: 0;
          transform: translateY(6px);
          transition: all 0.22s ease;
        }

        .cat-img-wrap:hover .cat-quick-hint {
          opacity: 1;
          transform: translateY(0);
        }

        .cat-card-body {
          padding: 18px;
          flex: 1;
          display: flex;
          flex-direction: column;
        }

        .cat-meta {
          font-size: 11px;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          color: var(--sky-accent);
          margin-bottom: 5px;
        }

        .cat-title {
          font-family: 'Cormorant Garamond', Georgia, serif;
          font-size: 22px;
          font-weight: 700;
          line-height: 1.2;
          margin-bottom: 8px;
          cursor: pointer;
          transition: color 0.2s ease;
        }

        .cat-title:hover {
          color: var(--sky-accent);
        }

        .cat-desc {
          font-size: 13px;
          color: var(--ink-muted);
          line-height: 1.55;
          margin-bottom: 16px;
          flex: 1;
        }

        .cat-card-bottom {
          padding-top: 14px;
          border-top: 1px solid var(--border-line);
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
        }

        .cat-price {
          font-size: 16px;
          font-weight: 700;
          color: var(--ink-primary);
        }

        /* Quick View Modal */
        .qv-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 28px;
          align-items: center;
        }

        .qv-img {
          width: 100%;
          height: 320px;
          object-fit: cover;
          border-radius: 14px;
          border: 1.5px solid var(--border-line);
        }

        @media (max-width: 1080px) {
          .cat-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 720px) {
          .qv-grid {
            grid-template-columns: 1fr;
          }
          .qv-img {
            height: 240px;
          }
          .cat-header-box {
            padding: 24px;
          }
          .cat-main-title {
            font-size: 34px;
          }
        }

        @media (max-width: 560px) {
          .cat-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>

      {/* Yuqori sarlavha */}
      <div className="cat-header-box">
        <div>
          <span className="cat-eyebrow">VaniLuxe • To‘liq Assortiment</span>
          <h1 className="cat-main-title">Shirinliklar Katalogi</h1>
          <p className="cat-sub-text">
            Har bir shirinlik buyurtma berilgan kuni yangi pishiriladi. Katalogimizdagi barcha tort va pirojniylarni online buyurtma qilishingiz mumkin.
          </p>
        </div>

        <div className="cat-count-pill">
          <div
            style={{
              fontFamily: 'Cormorant Garamond, serif',
              fontSize: '32px',
              fontWeight: 700,
              lineHeight: 1
            }}
          >
            {filteredProducts.length}
          </div>
          <div style={{ fontSize: '12px', color: 'var(--ink-muted)', marginTop: '4px' }}>
            ta mahsulot topildi
          </div>
        </div>
      </div>

      {/* Qidiruv, saralash va kategoriya filtrlari */}
      <div className="cat-controls-bar">
        <div className="cat-top-controls">
          <div className="cat-search-box">
            <input
              type="text"
              className="cat-search-input"
              placeholder="Shirinlik nomi yoki tarkibi bo‘yicha qidirish..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <span style={{ fontSize: '13px', color: 'var(--ink-muted)', fontWeight: 600 }}>
              Saralash:
            </span>
            <select
              className="cat-sort-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="default">Tavsiya etilgan</option>
              <option value="price-asc">Arzonroq narxdan</option>
              <option value="price-desc">Qimmatroq narxdan</option>
              <option value="name-asc">Nomi bo‘yicha (A–Z)</option>
            </select>
          </div>
        </div>

        <div className="cat-tabs-row">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`cat-tab-btn ${selectedCategory === cat ? 'active' : ''}`}
              onClick={() => setSelectedCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Mahsulotlar ro'yxati */}
      {filteredProducts.length === 0 ? (
        <div
          style={{
            backgroundColor: '#FFFFFF',
            border: '1.5px solid var(--border-line)',
            borderRadius: '16px',
            padding: '64px 24px',
            textAlign: 'center'
          }}
        >
          <h3 style={{ fontSize: '28px', marginBottom: '8px' }}>
            So‘rovingiz bo‘yicha mahsulot topilmadi
          </h3>
          <p style={{ color: 'var(--ink-muted)', fontSize: '14px', marginBottom: '20px' }}>
            Qidiruv so‘zini o‘zgartirib ko‘ring yoki barcha kategoriyalarni tanlang.
          </p>
          <button
            className="btn-sky"
            onClick={() => {
              setSelectedCategory('Barchasi');
              setSearchQuery('');
              setSortBy('default');
            }}
          >
            Filtrlarni tozalash
          </button>
        </div>
      ) : (
        <div className="cat-grid">
          {filteredProducts.map((item, idx) => (
            <article
              key={item.id}
              className="cat-card"
              style={{ animationDelay: `${(idx % 8) * 0.05}s` }}
            >
              <div className="cat-img-wrap" onClick={() => openQuickView(item)}>
                <img
                  src={item.image}
                  alt={item.name}
                  onError={(e) => {
                    e.target.src =
                      'https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=600&q=80';
                  }}
                />
                {item.badge && <span className="cat-badge">{item.badge}</span>}
                <span className="cat-quick-hint">Batafsil ko‘rish</span>
              </div>

              <div className="cat-card-body">
                <div className="cat-meta">
                  {item.category} {item.weight ? `• ${item.weight}` : ''}
                </div>
                <h3 className="cat-title" onClick={() => openQuickView(item)}>
                  {item.name}
                </h3>
                <p className="cat-desc">
                  {item.description.length > 92
                    ? item.description.slice(0, 92) + '...'
                    : item.description}
                </p>

                <div className="cat-card-bottom">
                  <span className="cat-price">{formatPrice(item.price)}</span>
                  <button
                    className="btn-primary"
                    style={{ padding: '9px 15px', fontSize: '13px' }}
                    onClick={() => addToCart(item, 1)}
                  >
                    + Savatchaga
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Mahsulotni batafsil ko'rish modali (Quick View) */}
      {quickViewProduct && (
        <div className="modal-backdrop" onClick={() => setQuickViewProduct(null)}>
          <div
            className="modal-card"
            style={{ maxWidth: '720px' }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="modal-close-btn"
              onClick={() => setQuickViewProduct(null)}
              aria-label="Yopish"
            >
              ✕
            </button>

            <div className="qv-grid">
              <img
                src={quickViewProduct.image}
                alt={quickViewProduct.name}
                className="qv-img"
              />

              <div>
                <span className="cat-eyebrow">{quickViewProduct.category}</span>
                <h2 style={{ fontSize: '32px', lineHeight: 1.15, marginBottom: '10px' }}>
                  {quickViewProduct.name}
                </h2>
                <div
                  style={{
                    fontSize: '20px',
                    fontWeight: 700,
                    color: 'var(--sky-dark)',
                    marginBottom: '14px'
                  }}
                >
                  {formatPrice(quickViewProduct.price)}
                  {quickViewProduct.weight && (
                    <span
                      style={{
                        fontSize: '13px',
                        color: 'var(--ink-muted)',
                        fontWeight: 500,
                        marginLeft: '10px'
                      }}
                    >
                      ({quickViewProduct.weight})
                    </span>
                  )}
                </div>

                <p
                  style={{
                    fontSize: '14px',
                    color: 'var(--ink-muted)',
                    lineHeight: 1.65,
                    marginBottom: '20px'
                  }}
                >
                  {quickViewProduct.description}
                </p>

                <div
                  style={{
                    backgroundColor: 'var(--bg-cream)',
                    border: '1px solid var(--border-line)',
                    borderRadius: '10px',
                    padding: '12px 14px',
                    fontSize: '13px',
                    marginBottom: '20px'
                  }}
                >
                  <strong>Saqlash sharti:</strong> +2°C dan +6°C gacha bo‘lgan haroratda 48 soat davomida yangi saqlanadi.
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div className="qty-controls" style={{ height: '44px' }}>
                    <button
                      className="qty-btn"
                      style={{ width: '36px', height: '44px' }}
                      onClick={() => setModalQty((q) => Math.max(1, q - 1))}
                    >
                      −
                    </button>
                    <span style={{ padding: '0 14px', fontWeight: 700 }}>{modalQty}</span>
                    <button
                      className="qty-btn"
                      style={{ width: '36px', height: '44px' }}
                      onClick={() => setModalQty((q) => q + 1)}
                    >
                      +
                    </button>
                  </div>

                  <button
                    className="btn-primary"
                    style={{ flex: 1, height: '44px' }}
                    onClick={() => {
                      addToCart(quickViewProduct, modalQty);
                      setQuickViewProduct(null);
                    }}
                  >
                    Savatchaga qo‘shish ({formatPrice(quickViewProduct.price * modalQty)})
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}