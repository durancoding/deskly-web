# deskly. — Minimalist Çalışma Alanı ve Odak Platformu

> **"Your Space. Your Focus. — Alanın senin, odağın da."**

**deskly.**, küçük ve dağınık çalışma alanlarını daha sade, düzenli ve işlevsel hâle getirmeye yardımcı olan minimalist çalışma aksesuarları markası için geliştirilmiş modern bir web uygulamasıdır[cite: 2]. 

Bu proje, **Yapay Zeka Destekli Web Geliştirme** proje yönergesi kapsamında modern frontend teknolojileri ve üretken yapay zeka araçları birleştirilerek geliştirilmiştir.

## Canlı Önizleme ve Ekran Görüntüsü
- **Canlı Demo (Netlify):** `[https://deskly-web.netlify.app/](https://deskly-web.netlify.app/)`
- **GitHub Deposu:** `[https://github.com/durancoding/deskly-web](https://github.com/durancoding/deskly-web)`

![deskly. Uygulama Ekran Görüntüsü](./screenshot.png)

## Özellikler
- **Marka Vitrini ve Ürün Kataloğu:** Deskly'nin doğal tonlu temel aksesuarlarının (Çok Bölmeli Masa Düzenleyici, Minimalist Kablo Düzenleyici, Doğal Dokulu Masa Matı) incelenebildiği ürün kartları[cite: 2].
- **Kalıcı Sepet ve Favori Yönetimi (`LocalStorage`):** Kullanıcının favoriye aldığı ürünler ve sepetine eklediği adetler tarayıcı `LocalStorage` üzerinde saklanır; sayfa yenilense dahi veriler korunur.
- **İnteraktif Günlük Masa Düzeni Rutini (`LocalStorage`):** Kullanıcının günlük masa toparlama alışkanlıklarını işaretleyebildiği, ilerleme çubuğu (progress bar) destekli ve verileri tarayıcıda saklanan kontrol listesi[cite: 1].
- **Odak Blogu Okuma Modalı:** *"Küçük Çalışma Masası Düzenleme: 5 Pratik Öneri"* rehber yazısının tam metninin okunabildiği modüler okuma penceresi[cite: 2].

## Kullanılan Teknolojiler
- **Frontend Çatısı:** React 19 + Vite[cite: 1]
- **Stil ve Tasarım Sistemi:** Tailwind CSS (Özel marka renk tokenları: Forest Green `#263B35`, Sage Green `#A8B8A0`, Warm Beige `#F3EFE6`, Charcoal `#343434`)[cite: 1, 2]
- **Veri Kalıcılığı:** Tarayıcı `LocalStorage` API[cite: 1]
- **Tipografi & İkonografi:** Google Fonts (`Poppins` & `Inter`) ve Material Symbols[cite: 2]
- **Sürüm Kontrolü & Yayın:** GitHub & Netlify[cite: 1]

## Yapay Zeka Kullanım Süreci
Geliştirme sürecinin farklı aşamalarında yapay zeka araçlarından aktif olarak yararlanılmıştır:

| Aşama | Kullanılan Araç | Nasıl Kullanıldı? |
| :--- | :--- | :--- |
| **Marka & İçerik Stratejisi** | Gemini & ChatGPT | Marka kimliği, renk paleti, hedef persona analizi, SEO uyumlu blog metni ve görsel varlıkların kurgulanması[cite: 2]. |
| **UI Tasarımı & Prototipleme** | Google Stitch | Marka renk tokenlarına ve tipografisine uygun ana sayfa yerleşimi, kart yapıları ve HTML/Tailwind taslağının oluşturulması. |
| **Frontend Geliştirme** | Gemini & VS Code | Stitch'ten alınan statik arayüzün React bileşenlerine dönüştürülmesi, `useState`/`useEffect` ile `LocalStorage` entegrasyonu ve sepet/blog modallarının kodlanması[cite: 1]. |
| **Hata Ayıklama & Dokümantasyon** | Gemini | Kurulum ve bağımlılık yapılandırmalarının doğrulanması, proje mimarisinin ve `README.md` dokümantasyonunun hazırlanması[cite: 1]. |

## Yerel Kurulum Adımları
Projeyi kendi bilgisayarınızda çalıştırmak için:

1. Depoyu klonlayın:
   ```bash
   git clone [https://github.com/KULLANICI_ADINIZ/deskly-web.git](https://github.com/KULLANICI_ADINIZ/deskly-web.git)
   cd deskly-web
