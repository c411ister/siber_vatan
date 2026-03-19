# 🛡️ SiberVatan Blog

Siber güvenlik, yazılım ve teknoloji üzerine kişisel blog web uygulaması. Modern dark theme tasarım, admin paneli ve blog yönetim sistemi ile tam yığın (full-stack) bir proje.

## 📖 Proje Hakkında

SiberVatan Blog, **Next.js 14** ile geliştirilmiş, **SQLite** veritabanı kullanan tam yığın bir blog uygulamasıdır. Admin paneli üzerinden blog yazıları ekleyebilir, düzenleyebilir ve silebilirsiniz.

## ✨ Özellikler

- 🏠 **Ana Sayfa** — Hero bölümü ve son 3 blog yazısının kartlar halinde görüntülenmesi
- 📝 **Blog Sayfası** — Tüm yazıların listelendiği sayfa
- 📄 **Yazı Detay Sayfası** — Markdown formatında yazı içeriği
- 🔐 **Admin Giriş Sistemi** — JWT tabanlı güvenli kimlik doğrulama
- ⚙️ **Admin Paneli** — Yazı ekleme, düzenleme ve silme (CRUD) işlemleri
- 🎨 **Modern Dark Theme** — Glassmorphism, gradient vurgular, mikro animasyonlar
- 📱 **Responsive Tasarım** — Mobil ve masaüstü uyumlu
- 🗄️ **SQLite Veritabanı** — Hafif, dosya tabanlı veritabanı

## 📸 Ekran Görüntüleri

### 🏠 Ana Sayfa
![Ana Sayfa](screenshots/anasayfa.png)

### 📝 Blog Sayfası
![Blog Sayfası](screenshots/blog.png)

### 📄 Yazı Detay
![Yazı Detay](screenshots/yazi_detay.png)

### 🔐 Admin Giriş
![Admin Giriş](screenshots/admin_giris.png)

### ⚙️ Admin Paneli
![Admin Paneli](screenshots/admin_panel.png)

## 🛠️ Teknolojiler

| Teknoloji | Açıklama |
|---|---|
| **Next.js 14** | React tabanlı full-stack framework (App Router) |
| **React 18** | Kullanıcı arayüzü kütüphanesi |
| **SQLite** | Dosya tabanlı ilişkisel veritabanı (better-sqlite3) |
| **JWT** | JSON Web Token ile kimlik doğrulama (jsonwebtoken) |
| **bcryptjs** | Şifre hashleme |
| **CSS** | Vanilla CSS ile dark theme tasarım sistemi |

## 📂 Proje Yapısı

```
sibervatan/
├── app/
│   ├── layout.js                     # Global layout (navbar + footer)
│   ├── page.js                       # Ana sayfa
│   ├── globals.css                   # Tüm stiller (dark theme)
│   ├── blog/
│   │   ├── page.js                   # Blog listesi
│   │   └── [slug]/page.js            # Blog detay
│   ├── admin/
│   │   ├── login/page.js             # Admin giriş
│   │   ├── page.js                   # Dashboard
│   │   └── posts/
│   │       ├── new/page.js           # Yeni yazı ekleme
│   │       └── [id]/edit/page.js     # Yazı düzenleme
│   └── api/
│       ├── auth/login/route.js       # Giriş API
│       └── posts/
│           ├── route.js              # GET/POST yazılar
│           └── [id]/route.js         # PUT/DELETE yazı
├── lib/
│   ├── db.js                         # SQLite bağlantısı
│   ├── auth.js                       # JWT yardımcı fonksiyonları
│   └── seed.js                       # Veritabanı seed
├── screenshots/                      # Ekran görüntüleri
├── package.json
├── next.config.js
└── .gitignore
```

## 🔌 API Endpointleri

| Metot | Endpoint | Açıklama | Yetki |
|---|---|---|---|
| `POST` | `/api/auth/login` | Admin girişi | Herkese açık |
| `GET` | `/api/posts` | Tüm yazıları getir | Herkese açık |
| `POST` | `/api/posts` | Yeni yazı ekle | 🔐 JWT gerekli |
| `PUT` | `/api/posts/:id` | Yazı güncelle | 🔐 JWT gerekli |
| `DELETE` | `/api/posts/:id` | Yazı sil | 🔐 JWT gerekli |

## 🗄️ Veritabanı Yapısı

### posts Tablosu

| Alan | Tip | Açıklama |
|---|---|---|
| `id` | INTEGER | Birincil anahtar (otomatik artış) |
| `title` | TEXT | Yazı başlığı |
| `slug` | TEXT | URL-uyumlu başlık (benzersiz) |
| `excerpt` | TEXT | Kısa özet |
| `content` | TEXT | Yazı içeriği (Markdown) |
| `cover_image` | TEXT | Kapak görseli URL'si |
| `created_at` | DATETIME | Oluşturulma tarihi |
| `updated_at` | DATETIME | Güncellenme tarihi |

### admin Tablosu

| Alan | Tip | Açıklama |
|---|---|---|
| `id` | INTEGER | Birincil anahtar |
| `username` | TEXT | Kullanıcı adı (benzersiz) |
| `password_hash` | TEXT | bcrypt ile hashlenmiş şifre |

## 🚀 Kurulum ve Çalıştırma

### Gereksinimler
- [Node.js](https://nodejs.org/) (v18 veya üzeri)
- npm (Node.js ile birlikte gelir)

### Adım Adım Kurulum

#### 1️⃣ Projeyi Klonlayın
```bash
git clone https://github.com/c411ister/siber_vatan.git
cd siber_vatan
```

#### 2️⃣ Bağımlılıkları Yükleyin
```bash
npm install
```

#### 3️⃣ Veritabanını Seed'leyin
```bash
npm run seed
```
Bu komut varsayılan admin kullanıcısı ve örnek blog yazıları oluşturur.

#### 4️⃣ Sunucuyu Başlatın
```bash
npm run dev
```

#### 5️⃣ Tarayıcıda Açın
```
http://localhost:3000
```

## 🔐 Admin Paneli Kullanımı

### Giriş Bilgileri
- **Kullanıcı Adı:** `admin`
- **Şifre:** `admin123`

### Admin Panelinde Yapabilecekleriniz:
1. 📊 **Dashboard** — Tüm blog yazılarını tablo halinde görüntüleyin
2. ✏️ **Yeni Yazı** — Başlık, özet ve Markdown formatında içerik ile yeni yazı ekleyin
3. 🔄 **Yazı Düzenle** — Mevcut yazıları güncelleyin
4. 🗑️ **Yazı Sil** — İstemediğiniz yazıları kaldırın

## 📋 Nasıl Çalışır?

1. **Kullanıcı** siteye giriş yapar ve blog yazılarını okur
2. **Admin** giriş yaparak yönetim paneline erişir
3. Admin panelinden **yeni yazı ekler** veya **mevcut yazıları düzenler/siler**
4. Tüm veriler **SQLite** veritabanında saklanır
5. Kimlik doğrulama **JWT token** ile yapılır (24 saat geçerli)

## 👨‍💻 Geliştirici

**Mehmet** — Siber güvenlik ve yazılım geliştirme tutkunu

## 📜 Lisans

Bu proje eğitim amaçlıdır.
