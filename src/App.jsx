import { useState, useEffect } from 'react';
import { PRODUCTS, INITIAL_ROUTINE, BLOG_POST } from './data/desklyData';

export default function App() {
  // LocalStorage State: Sepet
  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem('deskly_cart');
    return saved ? JSON.parse(saved) : [];
  });

  // LocalStorage State: Favoriler
  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem('deskly_favorites');
    return saved ? JSON.parse(saved) : ['org-01'];
  });

  // LocalStorage State: Günlük Rutin
  const [routine, setRoutine] = useState(() => {
    const saved = localStorage.getItem('deskly_routine');
    return saved ? JSON.parse(saved) : INITIAL_ROUTINE;
  });

  // UI Modals & Drawers
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isBlogOpen, setIsBlogOpen] = useState(false);
  const [addedFeedback, setAddedFeedback] = useState(null);

  // LocalStorage Senkronizasyonu
  useEffect(() => {
    localStorage.setItem('deskly_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('deskly_favorites', JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    localStorage.setItem('deskly_routine', JSON.stringify(routine));
  }, [routine]);

  // Sepet İşlemleri
  const addToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prev, { ...product, qty: 1 }];
    });
    setAddedFeedback(product.id);
    setTimeout(() => setAddedFeedback(null), 1200);
  };

  const updateQty = (id, delta) => {
    setCart((prev) =>
      prev
        .map((item) => (item.id === id ? { ...item, qty: item.qty + delta } : item))
        .filter((item) => item.qty > 0)
    );
  };

  // Favori İşlemleri
  const toggleFavorite = (id) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  // Rutin İşlemleri
  const toggleRoutineItem = (id) => {
    setRoutine((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, completed: !item.completed } : item
      )
    );
  };

  const resetRoutine = () => {
    setRoutine((prev) => prev.map((item) => ({ ...item, completed: false })));
  };

  const completedCount = routine.filter((r) => r.completed).length;
  const progressPct = Math.round((completedCount / routine.length) * 100);
  const totalCartItems = cart.reduce((sum, item) => sum + item.qty, 0);
  const totalCartPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface font-body">
      {/* Navbar */}
      <header className="sticky top-0 z-30 bg-surface/95 backdrop-blur-sm border-b border-outline-subtle">
        <nav aria-label="Ana menü" className="max-w-7xl mx-auto px-5 md:px-8 h-20 flex items-center justify-between gap-4">
          <a href="#" className="font-display text-2xl font-semibold text-primary tracking-tight">
            deskly.
          </a>

          <ul className="hidden md:flex items-center gap-8">
            <li>
              <a href="#urunler" className="font-label text-sm font-medium text-on-surface hover:text-primary transition-colors">
                Ürünler
              </a>
            </li>
            <li>
              <a href="#duzen-rutini" className="font-label text-sm font-medium text-on-surface hover:text-primary transition-colors">
                Düzen Rutini
              </a>
            </li>
            <li>
              <a href="#blog" className="font-label text-sm font-medium text-on-surface hover:text-primary transition-colors">
                Blog
              </a>
            </li>
          </ul>

          <div className="flex items-center gap-2">
            <div
              title="Favori Ürün Sayısı"
              className="relative inline-flex items-center justify-center w-10 h-10 rounded-full bg-surface-card border border-outline-subtle text-on-surface"
            >
              <span className="material-symbols-outlined text-[20px] text-primary">favorite</span>
              <span className="absolute -top-1 -right-1 min-w-[20px] h-5 px-1 rounded-full bg-secondary text-on-secondary font-label text-xs font-medium flex items-center justify-center tabular-nums">
                {favorites.length}
              </span>
            </div>

            <button
              type="button"
              onClick={() => setIsCartOpen(true)}
              aria-label="Sepeti Aç"
              className="relative inline-flex items-center justify-center w-10 h-10 rounded-full bg-surface-card border border-outline-subtle text-on-surface hover:bg-surface-subtle transition-colors"
            >
              <span className="material-symbols-outlined text-[20px]">shopping_bag</span>
              <span className="absolute -top-1 -right-1 min-w-[20px] h-5 px-1 rounded-full bg-primary text-on-primary font-label text-xs font-medium flex items-center justify-center tabular-nums">
                {totalCartItems}
              </span>
            </button>
          </div>
        </nav>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="max-w-7xl mx-auto px-5 md:px-8 pt-10 pb-16 md:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-6 flex flex-col items-start gap-6">
              <span className="inline-flex items-center px-3.5 py-1.5 rounded-full bg-secondary-container text-on-secondary-container font-label text-xs font-medium">
                Your Space. Your Focus.
              </span>

              <h1 className="font-display text-3xl md:text-5xl font-semibold text-on-surface leading-tight tracking-tight">
                Alanın senin, odağın da.
              </h1>

              <p className="font-body text-base text-on-surface-muted max-w-prose leading-relaxed">
                Sade, doğal dokulu ve zamansız masa aksesuarlarıyla dikkatini dağıtan kalabalığı geride bırak. Gün ışığıyla uyumlu, sakin ve düzenli bir çalışma alanı kur.
              </p>

              <div className="pt-1">
                <a
                  href="#urunler"
                  className="inline-flex items-center justify-center gap-2 bg-primary hover:bg-primary-hover text-on-primary font-label text-sm font-medium px-6 py-3.5 rounded-xl transition-colors"
                >
                  <span>Koleksiyonu Keşfet</span>
                  <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-3xl overflow-hidden bg-surface-card border border-outline-subtle p-2">
                <img
  src="/images/mat.jpeg"
  alt="Doğal pencere ışığında minimalist ahşap çalışma masası düzeni"
  className="w-full aspect-[4/3] object-cover rounded-2xl"
/>
              </div>
            </div>
          </div>
        </section>

        {/* Product Grid */}
        <section id="urunler" className="max-w-7xl mx-auto px-5 md:px-8 py-12 md:py-16 border-t border-outline-subtle">
          <div className="flex flex-col gap-1 mb-10">
            <h2 className="font-headline text-2xl md:text-3xl font-semibold text-on-surface">
              Öne Çıkan Parçalar
            </h2>
            <p className="font-body text-sm text-on-surface-muted">
              Masanın ritmini sadeleştiren üç temel aksesuar.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {PRODUCTS.map((product) => {
              const isFav = favorites.includes(product.id);
              const isJustAdded = addedFeedback === product.id;

              return (
                <article
                  key={product.id}
                  className="h-full bg-surface-card border border-outline-subtle rounded-2xl p-4 flex flex-col justify-between gap-4 transition-colors hover:border-secondary"
                >
                  <div className="flex flex-col gap-4">
                    <div className="relative rounded-xl overflow-hidden bg-surface-subtle aspect-[4/3]">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover"
                      />
                      <button
                        type="button"
                        onClick={() => toggleFavorite(product.id)}
                        aria-pressed={isFav}
                        aria-label={`${product.name} favorilere ekle`}
                        className={`absolute top-3 right-3 inline-flex items-center justify-center w-9 h-9 rounded-full bg-surface-card/90 border border-outline-subtle transition-colors ${
                          isFav ? 'text-primary' : 'text-on-surface-muted hover:text-primary'
                        }`}
                      >
                        <span
                          className="material-symbols-outlined text-[18px]"
                          style={{ fontVariationSettings: isFav ? "'FILL' 1" : "'FILL' 0" }}
                        >
                          favorite
                        </span>
                      </button>
                    </div>

                    <div className="flex flex-col gap-1">
                      <h3 className="font-title text-lg font-semibold text-on-surface">
                        {product.name}
                      </h3>
                      <p className="font-body text-sm text-on-surface-muted leading-relaxed">
                        {product.description}
                      </p>
                    </div>
                  </div>

                  <footer className="flex items-center justify-between gap-2 pt-4 border-t border-outline-subtle">
                    <span className="font-title text-lg font-semibold text-on-surface tabular-nums">
                      {product.price.toLocaleString('tr-TR')} TL
                    </span>
                    <button
                      type="button"
                      onClick={() => addToCart(product)}
                      className="inline-flex items-center justify-center gap-2 bg-primary hover:bg-primary-hover text-on-primary font-label text-sm font-medium px-4 py-2.5 rounded-xl transition-colors"
                    >
                      <span className="material-symbols-outlined text-[18px]">
                        {isJustAdded ? 'check' : 'shopping_bag'}
                      </span>
                      <span>{isJustAdded ? 'Eklendi' : 'Sepete Ekle'}</span>
                    </button>
                  </footer>
                </article>
              );
            })}
          </div>
        </section>

        {/* Routine Widget & Blog Section */}
        <section className="max-w-7xl mx-auto px-5 md:px-8 py-12 md:py-16 border-t border-outline-subtle">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Daily Desk Routine Widget */}
            <div id="duzen-rutini" className="lg:col-span-6">
              <article className="h-full bg-surface-card border border-outline-subtle rounded-2xl p-6 md:p-8 flex flex-col justify-between gap-6">
                <div className="flex flex-col gap-4">
                  <header className="flex items-start justify-between gap-4">
                    <div className="flex flex-col gap-1">
                      <span className="inline-flex self-start items-center px-3 py-1 rounded-full bg-secondary-container text-on-secondary-container font-label text-xs font-medium">
                        Günlük Alışkanlık
                      </span>
                      <h2 className="font-headline text-2xl font-semibold text-on-surface">
                        Günlük Masa Düzeni Rutini
                      </h2>
                    </div>
                    <div className="flex items-center gap-3 pt-1">
                      <span className="font-label text-sm font-medium text-primary tabular-nums">
                        {completedCount} / {routine.length}
                      </span>
                      {completedCount > 0 && (
                        <button
                          type="button"
                          onClick={resetRoutine}
                          className="text-xs text-on-surface-muted hover:text-primary underline"
                        >
                          Sıfırla
                        </button>
                      )}
                    </div>
                  </header>

                  {/* Progress Bar */}
                  <div className="flex flex-col gap-1.5">
                    <div
                      className="w-full h-2.5 rounded-full bg-surface-subtle overflow-hidden"
                      role="progressbar"
                      aria-valuemin="0"
                      aria-valuemax={routine.length}
                      aria-valuenow={completedCount}
                    >
                      <div
                        className="h-full bg-primary rounded-full transition-all duration-300"
                        style={{ width: `${progressPct}%` }}
                      />
                    </div>
                    <p className="font-label text-xs text-on-surface-muted">
                      {completedCount === routine.length
                        ? 'Harika, masan bugünkü odak seansına tamamen hazır.'
                        : completedCount >= 3
                        ? 'Çok iyi gidiyorsun, masan giderek sakinleşiyor.'
                        : 'Odaklanmaya başlamak için sakin bir adım daha.'}
                    </p>
                  </div>

                  {/* Checklist */}
                  <div className="flex flex-col gap-2 pt-1">
                    {routine.map((item) => (
                      <label
                        key={item.id}
                        className="flex items-center gap-3 px-4 py-3 rounded-xl bg-surface border border-outline-subtle cursor-pointer hover:border-secondary transition-colors"
                      >
                        <input
                          type="checkbox"
                          checked={item.completed}
                          onChange={() => toggleRoutineItem(item.id)}
                          className="w-5 h-5 rounded border-outline accent-[#263B35]"
                        />
                        <span
                          className={`font-body text-sm ${
                            item.completed
                              ? 'line-through text-on-surface-muted'
                              : 'text-on-surface'
                          }`}
                        >
                          {item.text}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>
              </article>
            </div>

            {/* Blog Preview */}
            <div id="blog" className="lg:col-span-6">
              <article className="h-full bg-surface-card border border-outline-subtle rounded-2xl p-6 md:p-8 flex flex-col justify-between gap-6 hover:border-secondary transition-colors">
                <div className="flex flex-col gap-4">
                  <div className="rounded-xl overflow-hidden bg-surface-subtle aspect-[16/10]">
                    <img
                      src={BLOG_POST.image}
                      alt={BLOG_POST.title}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="inline-flex items-center px-3 py-1 rounded-full bg-secondary-container text-on-secondary-container font-label text-xs font-medium">
                      {BLOG_POST.tag}
                    </span>
                    <span className="font-label text-xs text-on-surface-muted">
                      {BLOG_POST.readTime}
                    </span>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <h2 className="font-headline text-2xl font-semibold text-on-surface">
                      {BLOG_POST.title}
                    </h2>
                    <p className="font-body text-sm text-on-surface-muted leading-relaxed">
                      Dar bir alanda bile ferah, nefes alan ve zihinsel yorgunluğu azaltan bir çalışma köşesi kurmak için dikey depolamadan doğal ışık kullanımına beş temel yaklaşım.
                    </p>
                  </div>
                </div>

                <footer className="pt-3 border-t border-outline-subtle flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => setIsBlogOpen(true)}
                    className="inline-flex items-center gap-2 font-label text-sm font-medium text-primary hover:text-primary-hover transition-colors"
                  >
                    <span>Yazıyı Oku</span>
                    <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
                  </button>
                </footer>
              </article>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-outline-subtle bg-surface">
        <div className="max-w-7xl mx-auto px-5 md:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <span className="font-display text-lg font-semibold text-primary">deskly.</span>
            <span className="font-body text-sm text-on-surface-muted">Your Space. Your Focus.</span>
          </div>
          <p className="font-label text-xs text-on-surface-muted">
            © 2026 deskly. Tüm hakları saklıdır.
          </p>
        </div>
      </footer>

      {/* Sepet Drawer (Yan Panel) */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/40 backdrop-blur-xs">
          <div className="w-full max-w-md bg-surface-card h-full p-6 flex flex-col justify-between shadow-xl">
            <div className="flex flex-col gap-6 overflow-y-auto">
              <div className="flex items-center justify-between pb-4 border-b border-outline-subtle">
                <h3 className="font-headline text-xl font-semibold text-on-surface">
                  Sepetim ({totalCartItems})
                </h3>
                <button
                  type="button"
                  onClick={() => setIsCartOpen(false)}
                  className="p-2 rounded-full hover:bg-surface-subtle"
                >
                  <span className="material-symbols-outlined">close</span>
                </button>
              </div>

              {cart.length === 0 ? (
                <p className="text-sm text-on-surface-muted py-12 text-center">
                  Sepetin şu an boş. Masanı sadeleştirecek parçalara göz atabilirsin.
                </p>
              ) : (
                <div className="flex flex-col gap-4">
                  {cart.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between gap-3 p-3 rounded-xl bg-surface border border-outline-subtle"
                    >
                      <div className="flex-1">
                        <h4 className="font-title text-sm font-semibold text-on-surface">
                          {item.name}
                        </h4>
                        <p className="text-xs text-on-surface-muted mt-0.5">
                          {(item.price * item.qty).toLocaleString('tr-TR')} TL
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => updateQty(item.id, -1)}
                          className="w-7 h-7 rounded-lg bg-surface-card border border-outline-subtle flex items-center justify-center text-sm"
                        >
                          -
                        </button>
                        <span className="text-sm font-medium w-5 text-center tabular-nums">
                          {item.qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQty(item.id, 1)}
                          className="w-7 h-7 rounded-lg bg-surface-card border border-outline-subtle flex items-center justify-center text-sm"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {cart.length > 0 && (
              <div className="pt-4 border-t border-outline-subtle flex flex-col gap-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-on-surface-muted">Toplam Tutar</span>
                  <span className="font-title text-xl font-semibold text-primary tabular-nums">
                    {totalCartPrice.toLocaleString('tr-TR')} TL
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    alert('Sipariş önizlemesi oluşturuldu! (Demo Projesi)');
                    setCart([]);
                    setIsCartOpen(false);
                  }}
                  className="w-full py-3.5 rounded-xl bg-primary hover:bg-primary-hover text-on-primary font-label text-sm font-medium transition-colors"
                >
                  Siparişi Tamamla
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Blog Tam Metin Okuma Modalı */}
      {isBlogOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs">
          <div className="w-full max-w-2xl max-h-[85vh] bg-surface-card rounded-2xl p-6 md:p-8 overflow-y-auto shadow-xl flex flex-col gap-6">
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-outline-subtle">
              <div>
                <span className="inline-block px-3 py-1 rounded-full bg-secondary-container text-on-secondary-container text-xs font-medium mb-2">
                  {BLOG_POST.tag} • {BLOG_POST.readTime}
                </span>
                <h3 className="font-headline text-2xl font-semibold text-on-surface">
                  {BLOG_POST.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setIsBlogOpen(false)}
                className="p-2 rounded-full hover:bg-surface-subtle shrink-0"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>

            <div className="flex flex-col gap-4 text-sm text-on-surface leading-relaxed">
              <p>{BLOG_POST.intro}</p>
              {BLOG_POST.sections.map((sec, idx) => (
                <div key={idx} className="flex flex-col gap-1.5 pt-2">
                  <h4 className="font-title text-base font-semibold text-primary">
                    {sec.heading}
                  </h4>
                  <p className="text-on-surface-muted">{sec.body}</p>
                </div>
              ))}
              <p className="pt-3 border-t border-outline-subtle font-medium text-on-surface">
                {BLOG_POST.conclusion}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}