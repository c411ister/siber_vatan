'use client';

import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';

export default function EditPostPage() {
  const router = useRouter();
  const params = useParams();
  const [title, setTitle] = useState('');
  const [excerpt, setExcerpt] = useState('');
  const [content, setContent] = useState('');
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(true);
  const [token, setToken] = useState('');

  useEffect(() => {
    const t = localStorage.getItem('token');
    if (!t) {
      router.push('/admin/login');
      return;
    }
    setToken(t);

    // Mevcut yazıyı yükle
    fetch('/api/posts')
      .then(res => res.json())
      .then(data => {
        const post = (Array.isArray(data) ? data : []).find(p => p.id === parseInt(params.id));
        if (post) {
          setTitle(post.title);
          setExcerpt(post.excerpt || '');
          setContent(post.content);
        } else {
          setError('Yazı bulunamadı');
        }
        setLoading(false);
      })
      .catch(() => {
        setError('Yükleme hatası');
        setLoading(false);
      });
  }, [params.id]);

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setSaving(true);

    try {
      const res = await fetch(`/api/posts/${params.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ title, excerpt, content }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || 'Güncelleme başarısız');
        setSaving(false);
        return;
      }

      router.push('/admin');
    } catch {
      setError('Bağlantı hatası');
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <div className="loading" style={{ minHeight: '60vh' }}>
        <div className="loading-spinner"></div>
      </div>
    );
  }

  return (
    <div className="admin-container">
      <div className="admin-header">
        <h1>✏️ Yazıyı Düzenle</h1>
        <a href="/admin" className="btn btn-outline btn-sm">← Dashboard</a>
      </div>

      {error && <div className="form-error">{error}</div>}

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="title">Başlık</label>
          <input
            id="title"
            type="text"
            className="form-input"
            value={title}
            onChange={e => setTitle(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="excerpt">Özet</label>
          <input
            id="excerpt"
            type="text"
            className="form-input"
            value={excerpt}
            onChange={e => setExcerpt(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label htmlFor="content">İçerik (Markdown destekli)</label>
          <textarea
            id="content"
            className="form-input form-textarea"
            value={content}
            onChange={e => setContent(e.target.value)}
            required
            style={{ minHeight: '350px' }}
          />
        </div>

        <div style={{ display: 'flex', gap: '12px' }}>
          <button type="submit" className="btn btn-primary" disabled={saving}>
            {saving ? 'Güncelleniyor...' : '💾 Güncelle'}
          </button>
          <a href="/admin" className="btn btn-outline">İptal</a>
        </div>
      </form>
    </div>
  );
}
