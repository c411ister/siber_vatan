import './globals.css';

export const metadata = {
  title: 'SiberVatan — Kişisel Blog',
  description: 'Siber güvenlik, yazılım ve teknoloji üzerine kişisel blog.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="tr">
      <body>
        <nav className="navbar">
          <div className="navbar-inner">
            <a href="/" className="navbar-logo">
              SiberVatan
            </a>
            <div className="navbar-links">
              <a href="/">Ana Sayfa</a>
              <a href="/blog">Blog</a>
              <a href="/admin">Admin</a>
            </div>
          </div>
        </nav>
        <main className="main-content">
          {children}
        </main>
        <footer className="footer">
          <div className="container">
            <p>© 2026 SiberVatan. Tüm hakları saklıdır.</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
