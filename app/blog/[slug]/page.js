'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';

export default function BlogDetailPage() {
  const params = useParams();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/posts')
      .then(res => res.json())
      .then(data => {
        const found = (Array.isArray(data) ? data : []).find(p => p.slug === params.slug);
        setPost(found || null);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [params.slug]);

  function formatDate(dateStr) {
    return new Date(dateStr).toLocaleDateString('tr-TR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  }

  function renderMarkdown(text) {
    if (!text) return '';

    let html = text;

    // Code blocks
    html = html.replace(/```(\w*)\n([\s\S]*?)```/g, '<pre><code>$2</code></pre>');

    // Inline code
    html = html.replace(/`([^`]+)`/g, '<code>$1</code>');

    // Headers
    html = html.replace(/^### (.+)$/gm, '<h3>$1</h3>');
    html = html.replace(/^## (.+)$/gm, '<h2>$1</h2>');
    html = html.replace(/^# (.+)$/gm, '<h1>$1</h1>');

    // Bold
    html = html.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');

    // List items
    html = html.replace(/^- (.+)$/gm, '<li>$1</li>');
    html = html.replace(/^(\d+)\. (.+)$/gm, '<li>$2</li>');

    // Wrap consecutive <li> tags in <ul>
    html = html.replace(/((?:<li>.*<\/li>\n?)+)/g, '<ul>$1</ul>');

    // Paragraphs
    html = html.replace(/^(?!<[huploc])((?!<).+)$/gm, '<p>$1</p>');

    // Clean up empty paragraphs
    html = html.replace(/<p>\s*<\/p>/g, '');

    return html;
  }

  if (loading) {
    return (
      <div className="loading" style={{ minHeight: '60vh' }}>
        <div className="loading-spinner"></div>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="blog-detail">
        <div className="empty-state">
          <div className="empty-state-icon">🔍</div>
          <h3>Yazı bulunamadı</h3>
          <p>Aradığınız blog yazısı mevcut değil.</p>
          <a href="/blog" className="btn btn-outline" style={{ marginTop: '20px' }}>
            ← Blog'a Dön
          </a>
        </div>
      </div>
    );
  }

  return (
    <article className="blog-detail">
      <a href="/blog" className="blog-detail-back">← Blog'a Dön</a>
      <h1>{post.title}</h1>
      <div className="blog-detail-meta">
        📅 {formatDate(post.created_at)}
      </div>
      <div
        className="blog-detail-content"
        dangerouslySetInnerHTML={{ __html: renderMarkdown(post.content) }}
      />
    </article>
  );
}
