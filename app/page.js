'use client';

import { useState, useEffect } from 'react';

export default function HomePage() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/posts')
      .then(res => res.json())
      .then(data => {
        setPosts(Array.isArray(data) ? data.slice(0, 3) : []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  function formatDate(dateStr) {
    return new Date(dateStr).toLocaleDateString('tr-TR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  }

  return (
    <>
      {/* Hero */}
      <section className="hero">
        <div className="container">
          <div className="animate-in">
            <span className="hero-badge">🛡️ Siber Güvenlik & Teknoloji</span>
          </div>
          <h1 className="animate-in animate-delay-1">
            Merhaba, Ben <span>Mehmet</span>
          </h1>
          <p className="hero-desc animate-in animate-delay-2">
            Siber güvenlik, yazılım geliştirme ve teknoloji dünyasındaki deneyimlerimi, 
            öğrendiklerimi ve projelerimi bu blogda paylaşıyorum.
          </p>
          <div className="hero-buttons animate-in animate-delay-3">
            <a href="/blog" className="btn btn-primary">
              📝 Blog Yazıları
            </a>
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="btn btn-outline">
              ⚡ GitHub
            </a>
          </div>
        </div>
      </section>

      {/* Recent Posts */}
      <section className="section">
        <div className="container">
          <h2 className="section-title">Son Yazılar</h2>
          <p className="section-subtitle">En son paylaştığım blog yazıları</p>

          {loading ? (
            <div className="loading">
              <div className="loading-spinner"></div>
            </div>
          ) : posts.length === 0 ? (
            <div className="empty-state">
              <div className="empty-state-icon">📝</div>
              <h3>Henüz yazı yok</h3>
              <p>Blog yazıları yakında burada olacak!</p>
            </div>
          ) : (
            <div className="posts-grid">
              {posts.map((post) => (
                <a href={`/blog/${post.slug}`} key={post.id} className="post-card">
                  <div className="post-card-date">
                    📅 {formatDate(post.created_at)}
                  </div>
                  <h3>{post.title}</h3>
                  <p>{post.excerpt}</p>
                  <div className="post-card-arrow">
                    Devamını oku →
                  </div>
                </a>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
