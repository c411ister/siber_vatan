const { getDb } = require('./db');
const bcrypt = require('bcryptjs');

function seed() {
  const db = getDb();

  // Admin kullanıcısı oluştur
  const existingAdmin = db.prepare('SELECT id FROM admin WHERE username = ?').get('admin');
  if (!existingAdmin) {
    const hash = bcrypt.hashSync('admin123', 10);
    db.prepare('INSERT INTO admin (username, password_hash) VALUES (?, ?)').run('admin', hash);
    console.log('✅ Admin kullanıcısı oluşturuldu (admin / admin123)');
  } else {
    console.log('ℹ️  Admin kullanıcısı zaten mevcut.');
  }

  // Örnek blog yazıları
  const existingPosts = db.prepare('SELECT COUNT(*) as count FROM posts').get();
  if (existingPosts.count === 0) {
    const posts = [
      {
        title: 'Siber Güvenliğe İlk Adım',
        slug: 'siber-guvenlige-ilk-adim',
        excerpt: 'Siber güvenlik dünyasına nasıl adım atılır? Temel kavramlar ve öneriler.',
        content: `# Siber Güvenliğe İlk Adım

Siber güvenlik, günümüzün en önemli alanlarından biri haline geldi. İnternetin hayatımızdaki yeri arttıkça, dijital varlıklarımızı korumak da bir o kadar önemli hale geliyor.

## Temel Kavramlar

- **Firewall**: Ağ trafiğini filtreleyen güvenlik duvarı
- **Encryption**: Verilerin şifrelenmesi
- **Authentication**: Kimlik doğrulama süreçleri
- **Penetration Testing**: Sistemlerdeki açıkları bulmak için yapılan testler

## Nereden Başlamalı?

1. Linux temellerini öğrenin
2. Ağ (networking) kavramlarını anlayın
3. Programlama dili öğrenin (Python önerilir)
4. CTF (Capture The Flag) yarışmalarına katılın
5. TryHackMe ve HackTheBox gibi platformlarda pratik yapın

Unutmayın, siber güvenlik bir maraton, sprint değil. Sabırlı olun ve sürekli öğrenmeye devam edin!`,
        cover_image: null,
      },
      {
        title: 'Linux Komut Satırı Rehberi',
        slug: 'linux-komut-satiri-rehberi',
        excerpt: 'Sık kullanılan Linux komutları ve terminal ipuçları.',
        content: `# Linux Komut Satırı Rehberi

Linux komut satırı, bir siber güvenlik uzmanının en güçlü aracıdır. İşte bilmeniz gereken temel komutlar:

## Dosya İşlemleri

\`\`\`bash
ls -la          # Dizin içeriğini listele
cd /path        # Dizin değiştir
mkdir yeni      # Yeni dizin oluştur
cp dosya hedef  # Dosya kopyala
mv dosya hedef  # Dosya taşı/yeniden adlandır
rm dosya        # Dosya sil
\`\`\`

## Ağ Komutları

\`\`\`bash
ifconfig        # Ağ arayüzlerini göster
ping hedef      # Bağlantı testi
nmap hedef      # Port tarama
netstat -tulpn  # Açık portları göster
\`\`\`

## Dosya İzinleri

\`\`\`bash
chmod 755 dosya   # İzinleri ayarla
chown user dosya  # Sahipliği değiştir
\`\`\`

Bu komutları düzenli kullanarak kas hafızanızı geliştirin. Terminal sizin en iyi arkadaşınız olacak!`,
        cover_image: null,
      },
      {
        title: 'Web Uygulama Güvenliği',
        slug: 'web-uygulama-guvenligi',
        excerpt: 'OWASP Top 10 ve web uygulamalarında dikkat edilmesi gerekenler.',
        content: `# Web Uygulama Güvenliği

Web uygulamaları, siber saldırıların en yaygın hedeflerinden biridir. OWASP Top 10 listesi, en kritik güvenlik risklerini tanımlar.

## OWASP Top 10 (Özet)

1. **Broken Access Control** — Yetkisiz erişim
2. **Cryptographic Failures** — Şifreleme hataları
3. **Injection** — SQL, NoSQL, OS komut enjeksiyonları
4. **Insecure Design** — Güvensiz tasarım
5. **Security Misconfiguration** — Yanlış güvenlik yapılandırması

## SQL Injection Örneği

\`\`\`sql
-- Kötü niyetli giriş
' OR '1'='1' --

-- Korumasız sorgu
SELECT * FROM users WHERE username = '' OR '1'='1' --'
\`\`\`

## Korunma Yöntemleri

- Parametreli sorgular kullanın
- Girdi doğrulaması yapın
- En az yetki ilkesini uygulayın
- Güvenlik başlıklarını yapılandırın
- Düzenli güvenlik taramaları yapın

Web güvenliği, hem geliştiricilerin hem de güvenlik uzmanlarının sorumluluğundadır!`,
        cover_image: null,
      },
    ];

    const insert = db.prepare(
      'INSERT INTO posts (title, slug, excerpt, content, cover_image) VALUES (?, ?, ?, ?, ?)'
    );

    for (const post of posts) {
      insert.run(post.title, post.slug, post.excerpt, post.content, post.cover_image);
    }

    console.log(`✅ ${posts.length} örnek blog yazısı eklendi.`);
  } else {
    console.log('ℹ️  Blog yazıları zaten mevcut.');
  }

  console.log('🎉 Seed işlemi tamamlandı!');
}

seed();
