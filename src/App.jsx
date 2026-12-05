import React, { useState, useEffect, createContext, useContext } from 'react';
import NavbarFooter from './components/NavbarFooter';
import HomePage from './pages/HomePage';
import CatalogPage from './pages/CatalogPage';
import AboutOrderPage from './pages/AboutOrderPage';

// Global kontekst
export const StoreContext = createContext();

// Boshlang'ich premium qandolat mahsulotlari bazasi
const INITIAL_PRODUCTS = [
  {
    id: 101,
    name: "Pistachio & Malina Tartalet",
    price: 68000,
    category: "Pirojniylar",
    weight: "180 g",
    badge: "Xit sotuv",
    image: "https://images.unsplash.com/photo-1519915028121-7d3463d20b13?auto=format&fit=crop&w=900&q=85",
    description: "Eron pistasi kremi, yangi uzilgan malina rezavorlari va qarsildoq bodomli xamirdan tayyorlangan klassik fransuz tartaleti."
  },
  {
    id: 102,
    name: "Belgiya Shokoladli Trufel Torti",
    price: 340000,
    category: "Tortlar",
    weight: "1.4 kg",
    badge: "Chef tanlovi",
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=900&q=85",
    description: "72% li tabiiy Belgiya qora shokoladi, mayin ganash va nam shokoladli biskvit qatlamlaridan iborat mualliflik torti."
  },
  {
    id: 103,
    name: "Vanil & Karamel Ekler To'plami",
    price: 85000,
    category: "Ekler va Makaron",
    weight: "4 dona",
    badge: "Yangi",
    image: "https://images.unsplash.com/photo-1612203985729-70726954388c?auto=format&fit=crop&w=900&q=85",
    description: "Madagaskar vanili urug'lari qo'shilgan qaymoqli krem va tuzli karamel qoplamasi bilan bezatilgan 4 xil ekler."
  },
  {
    id: 104,
    name: "Parij Makaron Assorti (12 dona)",
    price: 165000,
    category: "Ekler va Makaron",
    weight: "320 g",
    badge: "Sovg'abop",
    image: "https://images.unsplash.com/photo-1569864358642-9d1684040f43?auto=format&fit=crop&w=900&q=85",
    description: "Bodom unidan tayyorlangan nozik makaronlar: pista, qulupnay, limonli kurd, shokolad, lavanda va passion-fruit ta'mlari."
  },
  {
    id: 105,
    name: "Medovik Asalli Klassika",
    price: 260000,
    category: "Tortlar",
    weight: "1.2 kg",
    badge: "Klassik",
    image: "https://images.unsplash.com/photo-1535141192574-5d4897c12636?auto=format&fit=crop&w=900&q=85",
    description: "Tog' asali qo'shilgan 9 qatlamli yupqa korjlar va yengil smetanali-qaymoqli krem uyg'unligi."
  },
  {
    id: 106,
    name: "Krusan Almond & Matcha",
    price: 42000,
    category: "Pishiriqlar",
    weight: "145 g",
    badge: "Ertalabki",
    image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=900&q=85",
    description: "Sariyog'li qatlama xamir, Yaponiya matcha choyi kremi va qovurilgan bodom yaproqlari bilan pishirilgan kruassan."
  },
  {
    id: 107,
    name: "San-Sebastyan Chizkeyk",
    price: 55000,
    category: "Pirojniylar",
    weight: "200 g",
    badge: "Xit sotuv",
    image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=900&q=85",
    description: "Yuqori haroratda karamellashgan qobiqli va ichi ipakdek yumshoq krem-pishloqli mashhur ispan chizkeyki."
  },
  {
    id: 108,
    name: "Qulupnayli Napoleon",
    price: 295000,
    category: "Tortlar",
    weight: "1.3 kg",
    badge: "Mavsumiy",
    image: "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?auto=format&fit=crop&w=900&q=85",
    description: "Qarsildoq qatlama korjlar, tabiiy vanilli diplomat kremi va yangi uzilgan qulupnay bo'laklari."
  }
];

export default function App() {
  // Sahifa marshruti: 'home' | 'catalog' | 'about' | 'admin'
  const [activePage, setActivePage] = useState('home');

  // Mahsulotlar ro'yxati (localStorage bilan sinxron)
  const [products, setProducts] = useState(() => {
    try {
      const saved = localStorage.getItem('vaniluxe_products_v1');
      return saved ? JSON.parse(saved) : INITIAL_PRODUCTS;
    } catch {
      return INITIAL_PRODUCTS;
    }
  });

  // Savatcha holati
  const [cart, setCart] = useState(() => {
    try {
      const saved = localStorage.getItem('vaniluxe_cart_v1');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Admin autentifikatsiya holati
  const [isAdmin, setIsAdmin] = useState(() => {
    return localStorage.getItem('vaniluxe_admin_auth') === 'true';
  });

  // Modallar va bildirishnomalar
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [toast, setToast] = useState(null);

  // Login forma holati
  const [loginInput, setLoginInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');
  const [loginError, setLoginError] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  // Admin Panel CRUD holatlari
  const [adminSearch, setAdminSearch] = useState('');
  const [adminCategoryFilter, setAdminCategoryFilter] = useState('Barchasi');
  const [isProductModalOpen, setIsProductModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [deleteConfirmId, setDeleteConfirmId] = useState(null);

  // Mahsulot qo'shish/tahrirlash formasi
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    category: 'Tortlar',
    weight: '1.0 kg',
    badge: 'Yangi',
    image: '',
    description: ''
  });

  // LocalStorage saqlash
  useEffect(() => {
    localStorage.setItem('vaniluxe_products_v1', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('vaniluxe_cart_v1', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('vaniluxe_admin_auth', isAdmin ? 'true' : 'false');
  }, [isAdmin]);

  // Sahifa almashganda yuqoriga skroll
  const navigateTo = (page) => {
    if (page === 'admin' && !isAdmin) {
      setIsLoginOpen(true);
      return;
    }
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Bildirishnoma (Toast) ko'rsatish
  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => {
      setToast(null);
    }, 3200);
  };

  // Narxni formatlash (UZS)
  const formatPrice = (num) => {
    return Number(num).toLocaleString('uz-UZ') + " so'm";
  };

  // Savatchaga qo'shish
  const addToCart = (product, qty = 1) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + qty } : item
        );
      }
      return [...prev, { ...product, qty }];
    });
    showToast(`"${product.name}" savatchaga qo'shildi`);
  };

  // Savatcha miqdorini o'zgartirish
  const updateCartQty = (id, delta) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, qty: Math.max(0, item.qty + delta) } : item
        )
        .filter((item) => item.qty > 0)
    );
  };

  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const clearCart = () => {
    setCart([]);
  };

  // Login tekshiruvi: login = salom, parol = 7777
  const handleLoginSubmit = (e) => {
    e.preventDefault();
    if (loginInput.trim().toLowerCase() === 'salom' && passwordInput.trim() === '7777') {
      setIsAdmin(true);
      setIsLoginOpen(false);
      setLoginInput('');
      setPasswordInput('');
      setLoginError('');
      setActivePage('admin');
      showToast("Xush kelibsiz! Admin panel ochildi.");
    } else {
      setLoginError("Login yoki parol noto'g'ri! (Login: salom, Parol: 7777)");
    }
  };

  const handleLogout = () => {
    setIsAdmin(false);
    if (activePage === 'admin') {
      setActivePage('home');
    }
    showToast("Admin tizimidan chiqildi", "info");
  };

  // Admin: Yangi mahsulot modalini ochish
  const openAddModal = () => {
    setEditingProduct(null);
    setFormData({
      name: '',
      price: '',
      category: 'Tortlar',
      weight: '1.0 kg',
      badge: 'Yangi',
      image: '',
      description: ''
    });
    setIsProductModalOpen(true);
  };

  // Admin: Tahrirlash modalini ochish
  const openEditModal = (product) => {
    setEditingProduct(product);
    setFormData({
      name: product.name,
      price: product.price,
      category: product.category || 'Tortlar',
      weight: product.weight || '1.0 kg',
      badge: product.badge || 'Yangi',
      image: product.image,
      description: product.description
    });
    setIsProductModalOpen(true);
  };

  // Admin: Kompyuterdan rasm yuklash (Base64)
  const handleImageFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => {
      setFormData((prev) => ({ ...prev, image: reader.result }));
    };
    reader.readAsDataURL(file);
  };

  // Admin: Mahsulotni saqlash (Qo'shish yoki Tahrirlash)
  const handleSaveProduct = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.price || !formData.description.trim()) {
      showToast("Barcha majburiy maydonlarni to'ldiring!", "error");
      return;
    }

    const finalImage =
      formData.image.trim() ||
      "https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=900&q=85";

    if (editingProduct) {
      setProducts((prev) =>
        prev.map((item) =>
          item.id === editingProduct.id
            ? {
                ...item,
                name: formData.name.trim(),
                price: Number(formData.price),
                category: formData.category,
                weight: formData.weight.trim() || '250 g',
                badge: formData.badge.trim(),
                image: finalImage,
                description: formData.description.trim()
              }
            : item
        )
      );
      showToast(`"${formData.name}" muvaffaqiyatli yangilandi`);
    } else {
      const newProduct = {
        id: Date.now(),
        name: formData.name.trim(),
        price: Number(formData.price),
        category: formData.category,
        weight: formData.weight.trim() || '250 g',
        badge: formData.badge.trim(),
        image: finalImage,
        description: formData.description.trim()
      };
      setProducts((prev) => [newProduct, ...prev]);
      showToast(`"${newProduct.name}" do'kon katalogiga qo'shildi`);
    }

    setIsProductModalOpen(false);
    setEditingProduct(null);
  };

  // Admin: Mahsulotni o'chirish
  const confirmDeleteProduct = (id) => {
    const target = products.find((p) => p.id === id);
    setProducts((prev) => prev.filter((item) => item.id !== id));
    setCart((prev) => prev.filter((item) => item.id !== id));
    setDeleteConfirmId(null);
    showToast(`"${target?.name || 'Mahsulot'}" o'chirildi`, "info");
  };

  // Admin: Boshlang'ich bazani tiklash
  const resetDefaultCatalog = () => {
    setProducts(INITIAL_PRODUCTS);
    showToast("Boshlang'ich mahsulotlar bazasi tiklandi");
  };

  // Savatcha umumiy hisob-kitoblari
  const totalCartCount = cart.reduce((acc, item) => acc + item.qty, 0);
  const totalCartSum = cart.reduce((acc, item) => acc + item.price * item.qty, 0);

  // Admin filtrlangan mahsulotlar
  const filteredAdminProducts = products.filter((p) => {
    const matchesSearch =
      p.name.toLowerCase().includes(adminSearch.toLowerCase()) ||
      p.description.toLowerCase().includes(adminSearch.toLowerCase());
    const matchesCat =
      adminCategoryFilter === 'Barchasi' || p.category === adminCategoryFilter;
    return matchesSearch && matchesCat;
  });

  const contextValue = {
    products,
    cart,
    addToCart,
    updateCartQty,
    removeFromCart,
    clearCart,
    totalCartCount,
    totalCartSum,
    formatPrice,
    activePage,
    navigateTo,
    isAdmin,
    setIsLoginOpen,
    setIsCartOpen,
    handleLogout,
    showToast
  };

  return (
    <StoreContext.Provider value={contextValue}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,600;0,700;1,600&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap');

        :root {
          --bg-cream: #FBF8F3;
          --bg-surface: #FFFFFF;
          --bg-sand: #F3EDE2;
          --sky-soft: #DCEBF7;
          --sky-accent: #2F74A8;
          --sky-dark: #1E5682;
          --ink-primary: #1E1B18;
          --ink-muted: #655D54;
          --border-line: #E5DDD0;
          --danger: #C83E3B;
          --success: #257A4E;
        }

        * {
          box-sizing: border-box;
          margin: 0;
          padding: 0;
        }

        body {
          background-color: var(--bg-cream);
          color: var(--ink-primary);
          font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif;
          line-height: 1.6;
          overflow-x: hidden;
          -webkit-font-smoothing: antialiased;
        }

        h1, h2, h3, .serif-title {
          font-family: 'Cormorant Garamond', Georgia, serif;
          letter-spacing: -0.01em;
        }

        /* Global Motion & Keyframes */
        @keyframes fadeUpMotion {
          from {
            opacity: 0;
            transform: translateY(24px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes scalePop {
          from {
            opacity: 0;
            transform: scale(0.95) translateY(10px);
          }
          to {
            opacity: 1;
            transform: scale(1) translateY(0);
          }
        }

        @keyframes slideInRight {
          from {
            transform: translateX(100%);
          }
          to {
            transform: translateX(0);
          }
        }

        @keyframes floatSlow {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-8px);
          }
        }

        .page-transition {
          animation: fadeUpMotion 0.45s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }

        /* Universal Flat Matte Tugmalar */
        .btn-primary {
          background-color: var(--ink-primary);
          color: #FFFFFF;
          border: 1.5px solid var(--ink-primary);
          padding: 13px 26px;
          border-radius: 10px;
          font-weight: 600;
          font-size: 14px;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          transition: transform 0.2s ease, background-color 0.2s ease, border-color 0.2s ease;
        }

        .btn-primary:hover {
          background-color: var(--sky-accent);
          border-color: var(--sky-accent);
          transform: translateY(-2px);
        }

        .btn-primary:active {
          transform: translateY(0);
        }

        .btn-sky {
          background-color: var(--sky-accent);
          color: #FFFFFF;
          border: 1.5px solid var(--sky-accent);
          padding: 12px 24px;
          border-radius: 10px;
          font-weight: 600;
          font-size: 14px;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          transition: transform 0.2s ease, background-color 0.2s ease;
        }

        .btn-sky:hover {
          background-color: var(--sky-dark);
          border-color: var(--sky-dark);
          transform: translateY(-2px);
        }

        .btn-outline {
          background-color: transparent;
          color: var(--ink-primary);
          border: 1.5px solid var(--border-line);
          padding: 12px 24px;
          border-radius: 10px;
          font-weight: 600;
          font-size: 14px;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          transition: all 0.2s ease;
        }

        .btn-outline:hover {
          background-color: var(--sky-soft);
          border-color: var(--sky-accent);
          color: var(--ink-primary);
        }

        /* Modal Overlay */
        .modal-backdrop {
          position: fixed;
          inset: 0;
          background-color: rgba(30, 27, 24, 0.58);
          backdrop-filter: blur(4px);
          z-index: 1200;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
        }

        .modal-card {
          background-color: var(--bg-surface);
          border: 1.5px solid var(--border-line);
          border-radius: 18px;
          width: 100%;
          max-width: 460px;
          padding: 32px;
          animation: scalePop 0.3s cubic-bezier(0.22, 1, 0.36, 1) forwards;
          position: relative;
          max-height: 92vh;
          overflow-y: auto;
        }

        .modal-card-wide {
          max-width: 640px;
        }

        .modal-close-btn {
          position: absolute;
          top: 18px;
          right: 18px;
          width: 36px;
          height: 36px;
          border-radius: 8px;
          border: 1px solid var(--border-line);
          background: var(--bg-cream);
          color: var(--ink-primary);
          font-size: 18px;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.2s ease;
        }

        .modal-close-btn:hover {
          background: var(--ink-primary);
          color: #FFFFFF;
        }

        .form-group {
          margin-bottom: 16px;
        }

        .form-label {
          display: block;
          font-size: 13px;
          font-weight: 600;
          color: var(--ink-primary);
          margin-bottom: 6px;
        }

        .form-input, .form-select, .form-textarea {
          width: 100%;
          padding: 12px 14px;
          border: 1.5px solid var(--border-line);
          border-radius: 10px;
          background-color: var(--bg-cream);
          color: var(--ink-primary);
          font-family: inherit;
          font-size: 14px;
          transition: border-color 0.2s ease, background-color 0.2s ease;
        }

        .form-input:focus, .form-select:focus, .form-textarea:focus {
          outline: none;
          border-color: var(--sky-accent);
          background-color: #FFFFFF;
        }

        /* Cart Drawer */
        .cart-backdrop {
          position: fixed;
          inset: 0;
          background-color: rgba(30, 27, 24, 0.5);
          z-index: 1150;
          display: flex;
          justify-content: flex-end;
        }

        .cart-drawer {
          width: 100%;
          max-width: 440px;
          height: 100%;
          background-color: var(--bg-surface);
          border-left: 1.5px solid var(--border-line);
          display: flex;
          flex-direction: column;
          animation: slideInRight 0.35s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }

        .cart-header {
          padding: 24px;
          border-bottom: 1px solid var(--border-line);
          display: flex;
          align-items: center;
          justify-content: space-between;
          background-color: var(--bg-cream);
        }

        .cart-body {
          flex: 1;
          overflow-y: auto;
          padding: 20px 24px;
        }

        .cart-item {
          display: flex;
          gap: 14px;
          padding: 14px 0;
          border-bottom: 1px solid var(--border-line);
        }

        .cart-item img {
          width: 72px;
          height: 72px;
          border-radius: 10px;
          object-fit: cover;
          border: 1px solid var(--border-line);
        }

        .qty-controls {
          display: inline-flex;
          align-items: center;
          border: 1px solid var(--border-line);
          border-radius: 8px;
          background: var(--bg-cream);
          overflow: hidden;
        }

        .qty-btn {
          width: 28px;
          height: 28px;
          border: none;
          background: transparent;
          cursor: pointer;
          font-weight: 700;
          color: var(--ink-primary);
        }

        .qty-btn:hover {
          background: var(--sky-soft);
        }

        .cart-footer {
          padding: 22px 24px;
          border-top: 1px solid var(--border-line);
          background-color: var(--bg-cream);
        }

        /* Toast Notification */
        .toast-banner {
          position: fixed;
          bottom: 24px;
          right: 24px;
          z-index: 2000;
          background-color: var(--ink-primary);
          color: #FFFFFF;
          padding: 14px 20px;
          border-radius: 12px;
          border-left: 4px solid var(--sky-accent);
          font-size: 14px;
          font-weight: 500;
          display: flex;
          align-items: center;
          gap: 10px;
          animation: fadeUpMotion 0.3s ease forwards;
        }

        .toast-banner.error {
          border-left-color: var(--danger);
        }

        /* ================= ADMIN PANEL STYLES ================= */
        .admin-wrapper {
          max-width: 1280px;
          margin: 0 auto;
          padding: 36px 24px 80px;
        }

        .admin-top-bar {
          background-color: var(--bg-surface);
          border: 1.5px solid var(--border-line);
          border-radius: 16px;
          padding: 28px 32px;
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
          margin-bottom: 28px;
        }

        .admin-badge {
          display: inline-block;
          background-color: var(--sky-soft);
          color: var(--sky-dark);
          font-size: 12px;
          font-weight: 700;
          padding: 4px 12px;
          border-radius: 6px;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          margin-bottom: 8px;
        }

        .admin-stats-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 18px;
          margin-bottom: 28px;
        }

        .admin-stat-card {
          background-color: var(--bg-surface);
          border: 1.5px solid var(--border-line);
          border-radius: 14px;
          padding: 20px 22px;
          transition: transform 0.2s ease, border-color 0.2s ease;
        }

        .admin-stat-card:hover {
          transform: translateY(-3px);
          border-color: var(--sky-accent);
        }

        .admin-stat-label {
          font-size: 13px;
          color: var(--ink-muted);
          font-weight: 500;
        }

        .admin-stat-value {
          font-size: 26px;
          font-weight: 700;
          color: var(--ink-primary);
          margin-top: 6px;
        }

        .admin-toolbar {
          background-color: var(--bg-surface);
          border: 1.5px solid var(--border-line);
          border-radius: 14px;
          padding: 18px 22px;
          display: flex;
          flex-wrap: wrap;
          gap: 14px;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 24px;
        }

        .admin-table-box {
          background-color: var(--bg-surface);
          border: 1.5px solid var(--border-line);
          border-radius: 16px;
          overflow: hidden;
        }

        .admin-table-scroll {
          overflow-x: auto;
        }

        .admin-table {
          width: 100%;
          border-collapse: collapse;
          text-align: left;
        }

        .admin-table th {
          background-color: var(--bg-sand);
          padding: 15px 20px;
          font-size: 12px;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          color: var(--ink-muted);
          font-weight: 700;
          border-bottom: 1.5px solid var(--border-line);
        }

        .admin-table td {
          padding: 16px 20px;
          border-bottom: 1px solid var(--border-line);
          vertical-align: middle;
          font-size: 14px;
        }

        .admin-table tr:last-child td {
          border-bottom: none;
        }

        .admin-table tr:hover td {
          background-color: #FCFBF8;
        }

        .admin-thumb {
          width: 64px;
          height: 64px;
          border-radius: 10px;
          object-fit: cover;
          border: 1px solid var(--border-line);
          display: block;
        }

        .cat-pill {
          display: inline-block;
          padding: 4px 10px;
          border-radius: 6px;
          font-size: 12px;
          font-weight: 600;
          background-color: var(--sky-soft);
          color: var(--sky-dark);
        }

        .action-btn-group {
          display: flex;
          gap: 8px;
        }

        .btn-icon-edit {
          padding: 8px 14px;
          border-radius: 8px;
          border: 1px solid var(--sky-accent);
          background-color: var(--sky-soft);
          color: var(--sky-dark);
          font-size: 13px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .btn-icon-edit:hover {
          background-color: var(--sky-accent);
          color: #FFFFFF;
        }

        .btn-icon-del {
          padding: 8px 14px;
          border-radius: 8px;
          border: 1px solid #EBC8C7;
          background-color: #FDF2F2;
          color: var(--danger);
          font-size: 13px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .btn-icon-del:hover {
          background-color: var(--danger);
          color: #FFFFFF;
          border-color: var(--danger);
        }

        .image-preview-box {
          margin-top: 10px;
          border: 1.5px dashed var(--border-line);
          border-radius: 12px;
          padding: 10px;
          background: var(--bg-cream);
          display: flex;
          align-items: center;
          gap: 14px;
        }

        .image-preview-box img {
          width: 76px;
          height: 76px;
          object-fit: cover;
          border-radius: 8px;
          border: 1px solid var(--border-line);
        }

        @media (max-width: 960px) {
          .admin-stats-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 600px) {
          .admin-stats-grid {
            grid-template-columns: 1fr;
          }
          .admin-top-bar {
            padding: 20px;
          }
        }
      `}</style>

      {/* Asosiy Header + Sahifalar + Footer */}
      <NavbarFooter>
        <main className="page-transition" key={activePage}>
          {activePage === 'home' && <HomePage />}
          {activePage === 'catalog' && <CatalogPage />}
          {activePage === 'about' && <AboutOrderPage />}

          {/* ================= TO'LIQ ADMIN PANEL SAHIFASI ================= */}
          {activePage === 'admin' && isAdmin && (
            <section className="admin-wrapper">
              {/* Yuqori boshqaruv sarlavhasi */}
              <div className="admin-top-bar">
                <div>
                  <span className="admin-badge">VaniLuxe • Boshqaruv Markazi</span>
                  <h1 style={{ fontSize: '34px', lineHeight: 1.15 }}>
                    Qandolat Do‘koni Admin Paneli
                  </h1>
                  <p style={{ color: 'var(--ink-muted)', fontSize: '14px', marginTop: '4px' }}>
                    Yangi shirinliklar qo‘shing, narx va tavsiflarni tahrirlang yoki assortimentni boshqaring.
                  </p>
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                  <button className="btn-outline" onClick={resetDefaultCatalog}>
                    Standart bazani tiklash
                  </button>
                  <button className="btn-sky" onClick={openAddModal}>
                    + Yangi mahsulot qo‘shish
                  </button>
                  <button
                    className="btn-outline"
                    style={{ borderColor: '#EBC8C7', color: 'var(--danger)' }}
                    onClick={handleLogout}
                  >
                    Chiqish
                  </button>
                </div>
              </div>

              {/* Statistika kartochkalari */}
              <div className="admin-stats-grid">
                <div className="admin-stat-card">
                  <div className="admin-stat-label">Jami mahsulotlar</div>
                  <div className="admin-stat-value">{products.length} ta</div>
                </div>
                <div className="admin-stat-card">
                  <div className="admin-stat-label">Kategoriyalar soni</div>
                  <div className="admin-stat-value">
                    {new Set(products.map((p) => p.category)).size} xil
                  </div>
                </div>
                <div className="admin-stat-card">
                  <div className="admin-stat-label">O‘rtacha narx</div>
                  <div className="admin-stat-value">
                    {products.length
                      ? formatPrice(
                          Math.round(
                            products.reduce((s, p) => s + Number(p.price), 0) / products.length
                          )
                        )
                      : "0 so'm"}
                  </div>
                </div>
                <div className="admin-stat-card">
                  <div className="admin-stat-label">Faol savatchadagi buyurtma</div>
                  <div className="admin-stat-value">{totalCartCount} dona</div>
                </div>
              </div>

              {/* Qidiruv va kategoriya filtri */}
              <div className="admin-toolbar">
                <input
                  type="text"
                  className="form-input"
                  style={{ maxWidth: '340px', backgroundColor: '#FFFFFF' }}
                  placeholder="Mahsulot nomi yoki tavsifi bo‘yicha qidirish..."
                  value={adminSearch}
                  onChange={(e) => setAdminSearch(e.target.value)}
                />

                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  {['Barchasi', 'Tortlar', 'Pirojniylar', 'Ekler va Makaron', 'Pishiriqlar'].map(
                    (cat) => (
                      <button
                        key={cat}
                        onClick={() => setAdminCategoryFilter(cat)}
                        style={{
                          padding: '8px 14px',
                          borderRadius: '8px',
                          border: '1.5px solid',
                          borderColor:
                            adminCategoryFilter === cat
                              ? 'var(--sky-accent)'
                              : 'var(--border-line)',
                          backgroundColor:
                            adminCategoryFilter === cat ? 'var(--sky-soft)' : '#FFFFFF',
                          color: 'var(--ink-primary)',
                          fontSize: '13px',
                          fontWeight: 600,
                          cursor: 'pointer'
                        }}
                      >
                        {cat}
                      </button>
                    )
                  )}
                </div>
              </div>

              {/* Mahsulotlar jadvali */}
              <div className="admin-table-box">
                <div className="admin-table-scroll">
                  <table className="admin-table">
                    <thead>
                      <tr>
                        <th>Rasm</th>
                        <th>Mahsulot nomi</th>
                        <th>Kategoriya</th>
                        <th>Narxi</th>
                        <th>Opisaniya</th>
                        <th style={{ textAlign: 'right' }}>Amallar</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredAdminProducts.length === 0 ? (
                        <tr>
                          <td
                            colSpan="6"
                            style={{
                              textAlign: 'center',
                              padding: '48px 20px',
                              color: 'var(--ink-muted)'
                            }}
                          >
                            Hech qanday mahsulot topilmadi. Yangi mahsulot qo‘shib ko‘ring.
                          </td>
                        </tr>
                      ) : (
                        filteredAdminProducts.map((item) => (
                          <tr key={item.id}>
                            <td>
                              <img
                                src={item.image}
                                alt={item.name}
                                className="admin-thumb"
                                onError={(e) => {
                                  e.target.src =
                                    'https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=400&q=80';
                                }}
                              />
                            </td>
                            <td>
                              <div style={{ fontWeight: 700, fontSize: '15px' }}>{item.name}</div>
                              <div style={{ fontSize: '12px', color: 'var(--ink-muted)' }}>
                                Vazni: {item.weight || '—'} {item.badge ? `• ${item.badge}` : ''}
                              </div>
                            </td>
                            <td>
                              <span className="cat-pill">{item.category}</span>
                            </td>
                            <td style={{ fontWeight: 700, whiteSpace: 'nowrap' }}>
                              {formatPrice(item.price)}
                            </td>
                            <td style={{ maxWidth: '340px', color: 'var(--ink-muted)', fontSize: '13px' }}>
                              {item.description.length > 95
                                ? item.description.slice(0, 95) + '...'
                                : item.description}
                            </td>
                            <td style={{ textAlign: 'right' }}>
                              <div className="action-btn-group" style={{ justifyContent: 'flex-end' }}>
                                <button
                                  className="btn-icon-edit"
                                  onClick={() => openEditModal(item)}
                                >
                                  Tahrirlash
                                </button>
                                <button
                                  className="btn-icon-del"
                                  onClick={() => setDeleteConfirmId(item.id)}
                                >
                                  O‘chirish
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </section>
          )}
        </main>
      </NavbarFooter>

      {/* ================= LOGIN MODAL (login: salom | parol: 7777) ================= */}
      {isLoginOpen && (
        <div className="modal-backdrop" onClick={() => setIsLoginOpen(false)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <button
              className="modal-close-btn"
              onClick={() => setIsLoginOpen(false)}
              aria-label="Yopish"
            >
              ✕
            </button>

            <span className="admin-badge">Xodimlar va Admin uchun</span>
            <h2 style={{ fontSize: '30px', marginBottom: '6px' }}>Admin Panelga Kirish</h2>
            <p style={{ fontSize: '14px', color: 'var(--ink-muted)', marginBottom: '22px' }}>
              Do‘kon mahsulotlarini boshqarish uchun tizimga kiring.
            </p>

            <form onSubmit={handleLoginSubmit}>
              <div className="form-group">
                <label className="form-label">Login</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="Loginni kiriting..."
                  value={loginInput}
                  onChange={(e) => {
                    setLoginInput(e.target.value);
                    setLoginError('');
                  }}
                  autoFocus
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Parol</label>
                <div style={{ position: 'relative' }}>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    className="form-input"
                    placeholder="Parolni kiriting..."
                    value={passwordInput}
                    onChange={(e) => {
                      setPasswordInput(e.target.value);
                      setLoginError('');
                    }}
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    style={{
                      position: 'absolute',
                      right: '12px',
                      top: '50%',
                      transform: 'translateY(-50%)',
                      border: 'none',
                      background: 'transparent',
                      color: 'var(--sky-accent)',
                      fontSize: '12px',
                      fontWeight: 600,
                      cursor: 'pointer'
                    }}
                  >
                    {showPassword ? 'Yashirish' : "Ko'rsatish"}
                  </button>
                </div>
              </div>

              {loginError && (
                <div
                  style={{
                    backgroundColor: '#FDF2F2',
                    border: '1px solid #EBC8C7',
                    color: 'var(--danger)',
                    padding: '10px 14px',
                    borderRadius: '8px',
                    fontSize: '13px',
                    marginBottom: '16px',
                    fontWeight: 500
                  }}
                >
                  {loginError}
                </div>
              )}

              <button type="submit" className="btn-primary" style={{ width: '100%' }}>
                Kirish
              </button>
            </form>
          </div>
        </div>
      )}

      {/* ================= ADMIN: MAHSULOT QO'SHISH / TAHRIRLASH MODALI ================= */}
      {isProductModalOpen && (
        <div className="modal-backdrop" onClick={() => setIsProductModalOpen(false)}>
          <div className="modal-card modal-card-wide" onClick={(e) => e.stopPropagation()}>
            <button
              className="modal-close-btn"
              onClick={() => setIsProductModalOpen(false)}
              aria-label="Yopish"
            >
              ✕
            </button>

            <span className="admin-badge">
              {editingProduct ? 'Tahrirlash rejimi' : 'Yangi assortiment'}
            </span>
            <h2 style={{ fontSize: '28px', marginBottom: '18px' }}>
              {editingProduct ? "Mahsulotni tahrirlash" : "Yangi mahsulot qo‘shish"}
            </h2>

            <form onSubmit={handleSaveProduct}>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: '14px'
                }}
              >
                <div className="form-group">
                  <label className="form-label">Mahsulot nomi *</label>
                  <input
                    type="text"
                    className="form-input"
                    placeholder="Masalan: Pistachio Ekler"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Narxi (so‘mda) *</label>
                  <input
                    type="number"
                    min="1000"
                    step="500"
                    className="form-input"
                    placeholder="Masalan: 75000"
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr 1fr',
                  gap: '14px'
                }}
              >
                <div className="form-group">
                  <label className="form-label">Kategoriya</label>
                  <select
                    className="form-select"
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  >
                    <option value="Tortlar">Tortlar</option>
                    <option value="Pirojniylar">Pirojniylar</option>
                    <option value="Ekler va Makaron">Ekler va Makaron</option>
                    <option value="Pishiriqlar">Pishiriqlar</option>
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">Vazni / Miqdori</label>
                  <input
                    type="text"
                    className="form-input"
                    placeholder="Masalan: 220 g"
                    value={formData.weight}
                    onChange={(e) => setFormData({ ...formData, weight: e.target.value })}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Belgi (Badge)</label>
                  <input
                    type="text"
                    className="form-input"
                    placeholder="Masalan: Xit sotuv"
                    value={formData.badge}
                    onChange={(e) => setFormData({ ...formData, badge: e.target.value })}
                  />
                </div>
              </div>

              {/* Rasm URL yoki Fayl yuklash */}
              <div className="form-group">
                <label className="form-label">Mahsulot rasmi (URL manzil yoki kompyuterdan yuklang)</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="https://images.unsplash.com/..."
                  value={formData.image}
                  onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                />
                <div style={{ marginTop: '8px', display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <label
                    style={{
                      padding: '8px 14px',
                      backgroundColor: 'var(--sky-soft)',
                      color: 'var(--sky-dark)',
                      borderRadius: '8px',
                      fontSize: '13px',
                      fontWeight: 600,
                      cursor: 'pointer',
                      border: '1px solid var(--sky-accent)'
                    }}
                  >
                    Kompyuterdan rasm tanlash
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageFileUpload}
                      style={{ display: 'none' }}
                    />
                  </label>
                  <span style={{ fontSize: '12px', color: 'var(--ink-muted)' }}>
                    JPG, PNG yoki WebP formatlar qo‘llab-quvvatlanadi
                  </span>
                </div>

                {formData.image && (
                  <div className="image-preview-box">
                    <img src={formData.image} alt="Preview" />
                    <div style={{ fontSize: '13px', color: 'var(--ink-muted)' }}>
                      <strong style={{ color: 'var(--ink-primary)', display: 'block' }}>
                        Rasm oldindan ko‘rinishi
                      </strong>
                      Katalog va vitrinada shu ko‘rinishda chiqadi.
                    </div>
                  </div>
                )}
              </div>

              <div className="form-group">
                <label className="form-label">Mahsulot opisaniyasi (tarkibi va ta’rifi) *</label>
                <textarea
                  rows="3"
                  className="form-textarea"
                  placeholder="Shirinlik tarkibi, krem turi va o'ziga xos ta'mi haqida yozing..."
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  required
                />
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '20px' }}>
                <button
                  type="button"
                  className="btn-outline"
                  onClick={() => setIsProductModalOpen(false)}
                >
                  Bekor qilish
                </button>
                <button type="submit" className="btn-primary">
                  {editingProduct ? "O‘zgarishlarni saqlash" : "Katalogga qo‘shish"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ================= ADMIN: O'CHIRISHNI TASDIQLASH MODALI ================= */}
      {deleteConfirmId !== null && (
        <div className="modal-backdrop" onClick={() => setDeleteConfirmId(null)}>
          <div className="modal-card" style={{ maxWidth: '400px' }} onClick={(e) => e.stopPropagation()}>
            <h3 style={{ fontSize: '24px', marginBottom: '10px' }}>Mahsulotni o‘chirish</h3>
            <p style={{ fontSize: '14px', color: 'var(--ink-muted)', marginBottom: '22px' }}>
              Haqiqatan ham ushbu shirinlikni katalogdan o‘chirmoqchimisiz? Bu amalni ortga qaytarib bo‘lmaydi.
            </p>
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
              <button className="btn-outline" onClick={() => setDeleteConfirmId(null)}>
                Bekor qilish
              </button>
              <button
                className="btn-primary"
                style={{ backgroundColor: 'var(--danger)', borderColor: 'var(--danger)' }}
                onClick={() => confirmDeleteProduct(deleteConfirmId)}
              >
                Ha, o‘chirilsin
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ================= SAVATCHA (CART DRAWER) ================= */}
      {isCartOpen && (
        <div className="cart-backdrop" onClick={() => setIsCartOpen(false)}>
          <div className="cart-drawer" onClick={(e) => e.stopPropagation()}>
            <div className="cart-header">
              <div>
                <h3 style={{ fontSize: '24px' }}>Sizning savatchangiz</h3>
                <span style={{ fontSize: '13px', color: 'var(--ink-muted)' }}>
                  {totalCartCount} ta shirinlik tanlangan
                </span>
              </div>
              <button
                className="modal-close-btn"
                style={{ position: 'static' }}
                onClick={() => setIsCartOpen(false)}
              >
                ✕
              </button>
            </div>

            <div className="cart-body">
              {cart.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '60px 10px' }}>
                  <p style={{ fontSize: '16px', fontWeight: 600, marginBottom: '8px' }}>
                    Savatchangiz hozircha bo‘sh
                  </p>
                  <p style={{ fontSize: '14px', color: 'var(--ink-muted)', marginBottom: '20px' }}>
                    Yangi pishirilgan tort va pirojniylarimizni katalogdan tanlang.
                  </p>
                  <button
                    className="btn-sky"
                    onClick={() => {
                      setIsCartOpen(false);
                      navigateTo('catalog');
                    }}
                  >
                    Katalogga o‘tish
                  </button>
                </div>
              ) : (
                cart.map((item) => (
                  <div className="cart-item" key={item.id}>
                    <img src={item.image} alt={item.name} />
                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: 700, fontSize: '15px' }}>{item.name}</div>
                      <div style={{ fontSize: '13px', color: 'var(--sky-dark)', fontWeight: 600 }}>
                        {formatPrice(item.price)}
                      </div>

                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          marginTop: '10px'
                        }}
                      >
                        <div className="qty-controls">
                          <button
                            className="qty-btn"
                            onClick={() => updateCartQty(item.id, -1)}
                          >
                            −
                          </button>
                          <span style={{ padding: '0 10px', fontSize: '13px', fontWeight: 600 }}>
                            {item.qty}
                          </span>
                          <button
                            className="qty-btn"
                            onClick={() => updateCartQty(item.id, 1)}
                          >
                            +
                          </button>
                        </div>

                        <button
                          onClick={() => removeFromCart(item.id)}
                          style={{
                            border: 'none',
                            background: 'transparent',
                            color: 'var(--danger)',
                            fontSize: '12px',
                            fontWeight: 600,
                            cursor: 'pointer'
                          }}
                        >
                          O‘chirish
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {cart.length > 0 && (
              <div className="cart-footer">
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    marginBottom: '14px',
                    fontSize: '16px',
                    fontWeight: 700
                  }}
                >
                  <span>Jami summa:</span>
                  <span>{formatPrice(totalCartSum)}</span>
                </div>
                <button
                  className="btn-primary"
                  style={{ width: '100%' }}
                  onClick={() => {
                    clearCart();
                    setIsCartOpen(false);
                    showToast("Buyurtmangiz qabul qilindi! Tez orada operator bog'lanadi.");
                  }}
                >
                  Buyurtmani rasmiylashtirish
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Toast xabarnoma */}
      {toast && (
        <div className={`toast-banner ${toast.type === 'error' ? 'error' : ''}`}>
          <span>{toast.message}</span>
        </div>
      )}
    </StoreContext.Provider>
  );
}