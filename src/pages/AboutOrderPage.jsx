import React, { useContext, useState } from 'react';
import { StoreContext } from '../App';

const BISCUIT_OPTIONS = [
  { id: 'choc', name: 'Belgiya Shokoladli Biskvit', extraPerKg: 0 },
  { id: 'vanil', name: 'Madagaskar Vanilli Klassik', extraPerKg: 0 },
  { id: 'pistachio', name: 'Eron Pistasi va Bodomli', extraPerKg: 35000 },
  { id: 'redvelvet', name: 'Red Velvet (Qizil Baxmal)', extraPerKg: 20000 }
];

const FILLING_OPTIONS = [
  { id: 'mascarpone', name: 'Maskarpone va Yangi Malina', extraPerKg: 25000 },
  { id: 'caramel', name: 'Tuzli Karamel va Qovurilgan Funduk', extraPerKg: 20000 },
  { id: 'ganache', name: 'Qora Shokoladli Ganash & Olcha', extraPerKg: 15000 },
  { id: 'mango', name: 'Mango-Marakuyya Krem-Chiz', extraPerKg: 30000 }
];

const DECOR_OPTIONS = [
  { id: 'minimal', name: 'Minimalist Velour (Tekis matte qoplama)', flatCost: 0 },
  { id: 'berries', name: 'Yangi Rezavorlar va Makaronlar bilan', flatCost: 45000 },
  { id: 'gold', name: 'Oltin barg va Mualliflik shokolad haykalcha', flatCost: 75000 }
];

export default function AboutOrderPage() {
  const { addToCart, formatPrice, showToast } = useContext(StoreContext);

  // Maxsus tort kalkulyatori holatlari
  const [selectedBiscuit, setSelectedBiscuit] = useState(BISCUIT_OPTIONS[0]);
  const [selectedFilling, setSelectedFilling] = useState(FILLING_OPTIONS[0]);
  const [selectedDecor, setSelectedDecor] = useState(DECOR_OPTIONS[0]);
  const [weightKg, setWeightKg] = useState(2);
  const [cakeInscription, setCakeInscription] = useState('');
  const [eventDate, setEventDate] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');

  // Narx hisoblash (bazaviy 1 kg = 220 000 so'm)
  const basePricePerKg = 220000;
  const totalCustomPrice =
    (basePricePerKg + selectedBiscuit.extraPerKg + selectedFilling.extraPerKg) * weightKg +
    selectedDecor.flatCost;

  // Maxsus tortni savatchaga qo'shish
  const handleAddCustomCakeToCart = (e) => {
    e.preventDefault();
    const customProduct = {
      id: Date.now(),
      name: `Maxsus Tort (${weightKg} kg) — ${selectedBiscuit.name.split(' ')[0]}`,
      price: totalCustomPrice,
      category: 'Maxsus Buyurtma',
      weight: `${weightKg} kg`,
      badge: 'Individual',
      image:
        'https://images.unsplash.com/photo-1535254973040-607b474cb50d?auto=format&fit=crop&w=900&q=85',
      description: `Biskvit: ${selectedBiscuit.name} | Nachinka: ${selectedFilling.name} | Bezak: ${selectedDecor.name}${
        cakeInscription ? ` | Yozuv: "${cakeInscription}"` : ''
      }${eventDate ? ` | Sana: ${eventDate}` : ''}`
    };

    addToCart(customProduct, 1);
    setCakeInscription('');
  };

  // Tezkor konsultatsiya so'rovi
  const handleQuickConsult = (e) => {
    e.preventDefault();
    if (!customerPhone.trim()) return;
    setCustomerPhone('');
    showToast("Arizangiz qabul qilindi! Bosh qandolatchimiz 15 daqiqa ichida qo'ng'iroq qiladi.");
  };

  return (
    <div className="ao-wrapper">
      <style>{`
        .ao-wrapper {
          max-width: 1280px;
          margin: 0 auto;
          padding: 44px 24px 88px;
        }

        /* ================= STORY & HERO ================= */
        .ao-story-grid {
          background-color: var(--bg-surface);
          border: 1.5px solid var(--border-line);
          border-radius: 20px;
          padding: 44px;
          display: grid;
          grid-template-columns: 1.1fr 0.9fr;
          gap: 40px;
          align-items: center;
          margin-bottom: 48px;
        }

        .ao-badge {
          display: inline-block;
          background-color: var(--sky-soft);
          color: var(--sky-dark);
          font-size: 12px;
          font-weight: 700;
          padding: 5px 12px;
          border-radius: 6px;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          margin-bottom: 14px;
        }

        .ao-title {
          font-size: 44px;
          line-height: 1.12;
          font-weight: 700;
          margin-bottom: 16px;
        }

        .ao-text {
          font-size: 15px;
          color: var(--ink-muted);
          line-height: 1.72;
          margin-bottom: 18px;
        }

        .ao-story-img {
          width: 100%;
          height: 390px;
          object-fit: cover;
          border-radius: 16px;
          border: 1.5px solid var(--border-line);
        }

        .ao-pillars {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 14px;
          margin-top: 24px;
        }

        .ao-pillar-box {
          background-color: var(--bg-cream);
          border: 1px solid var(--border-line);
          border-radius: 12px;
          padding: 14px;
        }

        /* ================= CUSTOM CAKE BUILDER ================= */
        .ao-builder-section {
          display: grid;
          grid-template-columns: 1.3fr 0.7fr;
          gap: 28px;
          align-items: start;
          margin-bottom: 56px;
        }

        .ao-builder-card {
          background-color: var(--bg-surface);
          border: 1.5px solid var(--border-line);
          border-radius: 20px;
          padding: 36px;
        }

        .ao-step-title {
          font-size: 14px;
          font-weight: 700;
          color: var(--ink-primary);
          margin-bottom: 10px;
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .ao-step-num {
          background-color: var(--sky-soft);
          color: var(--sky-dark);
          width: 24px;
          height: 24px;
          border-radius: 6px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          font-size: 12px;
          font-weight: 700;
        }

        .ao-options-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 10px;
          margin-bottom: 24px;
        }

        .ao-option-btn {
          text-align: left;
          padding: 14px 16px;
          border-radius: 12px;
          border: 1.5px solid var(--border-line);
          background-color: var(--bg-cream);
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .ao-option-btn:hover {
          border-color: var(--sky-accent);
        }

        .ao-option-btn.selected {
          background-color: var(--sky-soft);
          border-color: var(--sky-accent);
        }

        .ao-weight-row {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
          margin-bottom: 24px;
        }

        .ao-weight-chip {
          padding: 10px 18px;
          border-radius: 10px;
          border: 1.5px solid var(--border-line);
          background-color: var(--bg-cream);
          font-weight: 700;
          font-size: 14px;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .ao-weight-chip.selected {
          background-color: var(--ink-primary);
          border-color: var(--ink-primary);
          color: #FFFFFF;
        }

        /* Summary Sticky Box */
        .ao-summary-card {
          position: sticky;
          top: 96px;
          background-color: var(--bg-sand);
          border: 1.5px solid var(--border-line);
          border-radius: 20px;
          padding: 30px;
        }

        .ao-summary-row {
          display: flex;
          justify-content: space-between;
          gap: 12px;
          padding: 10px 0;
          border-bottom: 1px solid var(--border-line);
          font-size: 14px;
        }

        /* ================= CHEFS & LOCATIONS ================= */
        .ao-branches-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 22px;
        }

        .ao-branch-card {
          background-color: var(--bg-surface);
          border: 1.5px solid var(--border-line);
          border-radius: 16px;
          padding: 26px;
          transition: transform 0.25s ease, border-color 0.25s ease;
        }

        .ao-branch-card:hover {
          transform: translateY(-4px);
          border-color: var(--sky-accent);
        }

        @media (max-width: 1024px) {
          .ao-story-grid,
          .ao-builder-section {
            grid-template-columns: 1fr;
          }
          .ao-summary-card {
            position: static;
          }
          .ao-branches-grid {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 640px) {
          .ao-story-grid,
          .ao-builder-card {
            padding: 24px;
          }
          .ao-options-grid,
          .ao-pillars {
            grid-template-columns: 1fr;
          }
          .ao-title {
            font-size: 34px;
          }
        }
      `}</style>

      {/* 1. BIZ HAQIMIZDA */}
      <section className="ao-story-grid">
        <div>
          <span className="ao-badge">Bizning Falsafamiz</span>
          <h1 className="ao-title">
            Shirinlik — bu san’at va samimiy mehmondo‘stlik
          </h1>
          <p className="ao-text">
            2019-yilda Toshkent markazida kichik oilaviy qandolat ustaxonasi sifatida boshlangan <strong>VaniLuxe</strong> bugungi kunda zamonaviy fransuz texnologiyalari va milliy ta’m nozikliklarini birlashtirgan yetakchi konditer uyiga aylandi.
          </p>
          <p className="ao-text">
            Biz yarim tayyor aralashmalar yoki o‘simlik yog‘laridan foydalanmaymiz. Har bir krem va biskvit noldan, tabiiy fermer suti, sariyog‘i hamda saralangan yong‘oqlardan tayyorlanadi.
          </p>

          <div className="ao-pillars">
            <div className="ao-pillar-box">
              <strong style={{ display: 'block', fontSize: '15px', marginBottom: '4px' }}>
                7+ yil tajriba
              </strong>
              <span style={{ fontSize: '12px', color: 'var(--ink-muted)' }}>
                Parij va Istanbul maktablarida malaka oshirgan shef-konditerlar
              </span>
            </div>
            <div className="ao-pillar-box">
              <strong style={{ display: 'block', fontSize: '15px', marginBottom: '4px' }}>
                14 000+ tort
              </strong>
              <span style={{ fontSize: '12px', color: 'var(--ink-muted)' }}>
                To‘y, tug‘ilgan kun va bayram dasturxonlariga yetkazilgan
              </span>
            </div>
            <div className="ao-pillar-box">
              <strong style={{ display: 'block', fontSize: '15px', marginBottom: '4px' }}>
                24/7 Qabul
              </strong>
              <span style={{ fontSize: '12px', color: 'var(--ink-muted)' }}>
                Veb-sayt orqali istalgan vaqtda online buyurtma berish
              </span>
            </div>
          </div>
        </div>

        <div>
          <img
            src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=1000&q=85"
            alt="VaniLuxe qandolatchilar ustaxonasi"
            className="ao-story-img"
          />
        </div>
      </section>

      {/* 2. MAXSUS TORT BUYURTMA KONSTRUKTORI */}
      <section className="ao-builder-section">
        <form className="ao-builder-card" onSubmit={handleAddCustomCakeToCart}>
          <span className="ao-badge">Online Konstruktor</span>
          <h2 style={{ fontSize: '36px', lineHeight: 1.15, marginBottom: '8px' }}>
            O‘z orzuingizdagi tortni yig‘ing
          </h2>
          <p style={{ fontSize: '14px', color: 'var(--ink-muted)', marginBottom: '26px' }}>
            Biskvit, nachinka va og‘irlikni tanlang — tizim yakuniy narxni avtomatik hisoblaydi.
          </p>

          {/* 1-qadam: Biskvit */}
          <div className="ao-step-title">
            <span className="ao-step-num">1</span> Biskvit asosini tanlang
          </div>
          <div className="ao-options-grid">
            {BISCUIT_OPTIONS.map((opt) => (
              <button
                type="button"
                key={opt.id}
                className={`ao-option-btn ${selectedBiscuit.id === opt.id ? 'selected' : ''}`}
                onClick={() => setSelectedBiscuit(opt)}
              >
                <div style={{ fontWeight: 700, fontSize: '14px' }}>{opt.name}</div>
                <div style={{ fontSize: '12px', color: 'var(--sky-dark)', marginTop: '3px' }}>
                  {opt.extraPerKg === 0
                    ? 'Bazaviy narx ichida'
                    : `+ ${formatPrice(opt.extraPerKg)} / kg`}
                </div>
              </button>
            ))}
          </div>

          {/* 2-qadam: Nachinka */}
          <div className="ao-step-title">
            <span className="ao-step-num">2</span> Krem va mevali nachinka
          </div>
          <div className="ao-options-grid">
            {FILLING_OPTIONS.map((opt) => (
              <button
                type="button"
                key={opt.id}
                className={`ao-option-btn ${selectedFilling.id === opt.id ? 'selected' : ''}`}
                onClick={() => setSelectedFilling(opt)}
              >
                <div style={{ fontWeight: 700, fontSize: '14px' }}>{opt.name}</div>
                <div style={{ fontSize: '12px', color: 'var(--sky-dark)', marginTop: '3px' }}>
                  + {formatPrice(opt.extraPerKg)} / kg
                </div>
              </button>
            ))}
          </div>

          {/* 3-qadam: Og'irligi */}
          <div className="ao-step-title">
            <span className="ao-step-num">3</span> Tort og‘irligi (mehmonlar soniga qarab)
          </div>
          <div className="ao-weight-row">
            {[
              { kg: 1.5, note: '6–8 kishi' },
              { kg: 2, note: '10–12 kishi' },
              { kg: 3, note: '15–18 kishi' },
              { kg: 5, note: '25–30 kishi' }
            ].map((w) => (
              <button
                type="button"
                key={w.kg}
                className={`ao-weight-chip ${weightKg === w.kg ? 'selected' : ''}`}
                onClick={() => setWeightKg(w.kg)}
              >
                {w.kg} kg{' '}
                <span style={{ fontWeight: 400, fontSize: '12px', opacity: 0.85 }}>
                  ({w.note})
                </span>
              </button>
            ))}
          </div>

          {/* 4-qadam: Bezak */}
          <div className="ao-step-title">
            <span className="ao-step-num">4</span> Tashqi bezak uslubi
          </div>
          <div className="ao-options-grid" style={{ gridTemplateColumns: '1fr' }}>
            {DECOR_OPTIONS.map((opt) => (
              <button
                type="button"
                key={opt.id}
                className={`ao-option-btn ${selectedDecor.id === opt.id ? 'selected' : ''}`}
                onClick={() => setSelectedDecor(opt)}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontWeight: 700, fontSize: '14px' }}>{opt.name}</span>
                  <span style={{ fontSize: '12px', fontWeight: 700, color: 'var(--sky-dark)' }}>
                    {opt.flatCost === 0 ? 'Bepul' : `+ ${formatPrice(opt.flatCost)}`}
                  </span>
                </div>
              </button>
            ))}
          </div>

          {/* 5-qadam: Tabrik yozuvi va sana */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
            <div className="form-group" style={{ marginBottom: 0 }}>
              <label className="form-label">Tort ustidagi tabrik yozuvi (ixtiyoriy)</label>
              <input
                type="text"
                className="form-input"
                placeholder="Masalan: Tug'ilgan kuning bilan, Madina!"
                value={cakeInscription}
                onChange={(e) => setCakeInscription(e.target.value)}
              />
            </div>
            <div className="form-group" style={{ marginBottom: 0 }}>
              <label className="form-label">Tadbir sanasi</label>
              <input
                type="date"
                className="form-input"
                value={eventDate}
                onChange={(e) => setEventDate(e.target.value)}
              />
            </div>
          </div>

          <button type="submit" className="btn-primary" style={{ width: '100%', marginTop: '24px' }}>
            Maxsus tortni savatchaga qo‘shish — {formatPrice(totalCustomPrice)}
          </button>
        </form>

        {/* O'ng taraf: Hisob-kitob cheki */}
        <aside className="ao-summary-card">
          <h3 style={{ fontSize: '28px', marginBottom: '6px' }}>Buyurtma tarkibi</h3>
          <p style={{ fontSize: '13px', color: 'var(--ink-muted)', marginBottom: '18px' }}>
            Tanlangan parametrlar bo‘yicha shaffof narx hisobi:
          </p>

          <div className="ao-summary-row">
            <span style={{ color: 'var(--ink-muted)' }}>Biskvit:</span>
            <strong style={{ textAlign: 'right' }}>{selectedBiscuit.name}</strong>
          </div>
          <div className="ao-summary-row">
            <span style={{ color: 'var(--ink-muted)' }}>Nachinka:</span>
            <strong style={{ textAlign: 'right' }}>{selectedFilling.name}</strong>
          </div>
          <div className="ao-summary-row">
            <span style={{ color: 'var(--ink-muted)' }}>Og‘irlik:</span>
            <strong>{weightKg} kg</strong>
          </div>
          <div className="ao-summary-row">
            <span style={{ color: 'var(--ink-muted)' }}>Bezak:</span>
            <strong style={{ textAlign: 'right' }}>{selectedDecor.name}</strong>
          </div>

          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginTop: '20px',
              paddingTop: '16px',
              borderTop: '2px solid var(--ink-primary)'
            }}
          >
            <span style={{ fontWeight: 700, fontSize: '15px' }}>Jami qiymati:</span>
            <span style={{ fontSize: '22px', fontWeight: 700, color: 'var(--sky-dark)' }}>
              {formatPrice(totalCustomPrice)}
            </span>
          </div>

          <div
            style={{
              marginTop: '24px',
              paddingTop: '20px',
              borderTop: '1px solid var(--border-line)'
            }}
          >
            <div style={{ fontWeight: 700, fontSize: '14px', marginBottom: '6px' }}>
              Dizayn bo‘yicha maslahat kerakmi?
            </div>
            <p style={{ fontSize: '12px', color: 'var(--ink-muted)', marginBottom: '12px' }}>
              Telefon raqamingizni qoldiring, shef-konditerimiz qo‘ng‘iroq qiladi.
            </p>
            <form onSubmit={handleQuickConsult} style={{ display: 'flex', gap: '8px' }}>
              <input
                type="tel"
                className="form-input"
                style={{ backgroundColor: '#FFFFFF' }}
                placeholder="+998 90 123-45-67"
                value={customerPhone}
                onChange={(e) => setCustomerPhone(e.target.value)}
                required
              />
              <button type="submit" className="btn-sky" style={{ whiteSpace: 'nowrap' }}>
                Yuborish
              </button>
            </form>
          </div>
        </aside>
      </section>

      {/* 3. MANZILLAR VA ALOQA */}
      <section>
        <div style={{ marginBottom: '24px' }}>
          <span className="ao-badge">Toshkent bo‘ylab</span>
          <h2 style={{ fontSize: '38px' }}>Qandolat uylarimiz manzillari</h2>
        </div>

        <div className="ao-branches-grid">
          <div className="ao-branch-card">
            <span className="ao-badge">Asosiy Butik</span>
            <h3 style={{ fontSize: '24px', marginBottom: '8px' }}>Shayxontohur Filiali</h3>
            <p style={{ fontSize: '14px', color: 'var(--ink-muted)', marginBottom: '12px' }}>
              Alisher Navoiy shoh ko‘chasi, 24-uy (Mo‘ljal: Hyatt Regency yaqinida)
            </p>
            <div style={{ fontSize: '13px', fontWeight: 600 }}>
              Ish vaqti: Har kuni 08:00 – 22:00
            </div>
          </div>

          <div className="ao-branch-card">
            <span className="ao-badge">Kafe & Vitrina</span>
            <h3 style={{ fontSize: '24px', marginBottom: '8px' }}>Mirzo Ulug‘bek Filiali</h3>
            <p style={{ fontSize: '14px', color: 'var(--ink-muted)', marginBottom: '12px' }}>
              Buyuk Ipak Yo‘li ko‘chasi, 105-uy (Markaziy bog‘ ro‘parasida)
            </p>
            <div style={{ fontSize: '13px', fontWeight: 600 }}>
              Ish vaqti: Har kuni 08:30 – 22:30
            </div>
          </div>

          <div className="ao-branch-card">
            <span className="ao-badge">Tezkor Aloqa</span>
            <h3 style={{ fontSize: '24px', marginBottom: '8px' }}>Buyurtma va Yetkazish</h3>
            <p style={{ fontSize: '14px', color: 'var(--ink-muted)', marginBottom: '12px' }}>
              Toshkent shahri bo‘ylab 45–60 daqiqada sovutgichli avtomobilda yetkaziladi.
            </p>
            <div style={{ fontSize: '14px', fontWeight: 700, color: 'var(--sky-dark)' }}>
              Tel: +998 (71) 200-77-88
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}