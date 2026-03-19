'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function NewPostPage() {
  const router = useRouter();
  const [title, setTitle] = useState('');
  const [excerpt, setExcerpt] = useState('');
  const [content, setContent] = useState('');
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);
  const [token, setToken] = useState('');

  useEffect(() => {
    const t = localStorage.getItem('token');
    if (!t) {
      router.push('/admin/login');
      return;
    }
    setToken(t);
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setSaving(true);

    try {
      const res = await fetch('/api/posts', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ title, excerpt, content }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || 'Kaydetme başarısız');
        setSaving(false);
        return;
      }

      router.push('/admin');
    } catch {
      setError('Bağlantı hatası');
      setSaving(false);
    }
  }

  return (
    <div className="admin-container">
      <div className="admin-header">
        <h1>✏️ Yeni Yazı</h1>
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
            placeholder="Yazı başlığını girin..."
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
            placeholder="Kısa bir özet yazın..."
            value={excerpt}
            onChange={e => setExcerpt(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label htmlFor="content">İçerik (Markdown destekli)</label>
          <textarea
            id="content"
            className="form-input form-textarea"
            placeholder="Blog yazınızı buraya yazın... Markdown formatı desteklenmektedir."
            value={content}
            onChange={e => setContent(e.target.value)}
            required
            style={{ minHeight: '350px' }}
          />
        </div>

        <div style={{ display: 'flex', gap: '12px' }}>
          <button type="submit" className="btn btn-primary" disabled={saving}>
            {saving ? 'Kaydediliyor...' : '💾 Yazıyı Kaydet'}
          </button>
          <a href="/admin" className="btn btn-outline">İptal</a>
        </div>
      </form>
    </div>
  );
}
