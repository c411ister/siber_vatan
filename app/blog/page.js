'use client';

import { useState, useEffect } from 'react';

export default function BlogPage() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/posts')
      .then(res => res.json())
      .then(data => {
        setPosts(Array.isArray(data) ? data : []);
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
    <section className="section">
      <div className="container">
        <h1 className="section-title animate-in">Blog</h1>
        <p className="section-subtitle animate-in animate-delay-1">
          Siber güvenlik ve teknoloji üzerine yazılarım
        </p>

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
          <div className="posts-grid animate-in animate-delay-2">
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
  );
}
