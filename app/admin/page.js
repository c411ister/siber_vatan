'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function AdminDashboard() {
  const router = useRouter();
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [token, setToken] = useState('');

  useEffect(() => {
    const t = localStorage.getItem('token');
    if (!t) {
      router.push('/admin/login');
      return;
    }
    setToken(t);
    fetchPosts();
  }, []);

  async function fetchPosts() {
    try {
      const res = await fetch('/api/posts');
      const data = await res.json();
      setPosts(Array.isArray(data) ? data : []);
    } catch {
      setPosts([]);
    }
    setLoading(false);
  }

  async function deletePost(id) {
    if (!confirm('Bu yazıyı silmek istediğinize emin misiniz?')) return;

    try {
      const res = await fetch(`/api/posts/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });

      if (res.ok) {
        setPosts(posts.filter(p => p.id !== id));
      } else {
        alert('Silme işlemi başarısız');
      }
    } catch {
      alert('Bağlantı hatası');
    }
  }

  function handleLogout() {
    localStorage.removeItem('token');
    localStorage.removeItem('admin_user');
    router.push('/admin/login');
  }

  function formatDate(dateStr) {
    return new Date(dateStr).toLocaleDateString('tr-TR', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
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
        <div>
          <h1>📊 Dashboard</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginTop: '4px' }}>
            Blog yazılarınızı yönetin
          </p>
        </div>
        <div style={{ display: 'flex', gap: '10px' }}>
          <a href="/admin/posts/new" className="btn btn-primary btn-sm">
            ✏️ Yeni Yazı
          </a>
          <button onClick={handleLogout} className="btn btn-outline btn-sm">
            Çıkış
          </button>
        </div>
      </div>

      {posts.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">📝</div>
          <h3>Henüz yazı yok</h3>
          <p>İlk blog yazınızı oluşturmak için &quot;Yeni Yazı&quot; butonuna tıklayın.</p>
        </div>
      ) : (
        <table className="admin-table">
          <thead>
            <tr>
              <th>Başlık</th>
              <th>Tarih</th>
              <th>Özet</th>
              <th>İşlemler</th>
            </tr>
          </thead>
          <tbody>
            {posts.map(post => (
              <tr key={post.id}>
                <td>
                  <strong>{post.title}</strong>
                </td>
                <td style={{ color: 'var(--text-secondary)', whiteSpace: 'nowrap' }}>
                  {formatDate(post.created_at)}
                </td>
                <td style={{ color: 'var(--text-secondary)', maxWidth: '200px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {post.excerpt}
                </td>
                <td>
                  <div className="admin-table-actions">
                    <a href={`/blog/${post.slug}`} className="btn btn-outline btn-sm" target="_blank">
                      👁️
                    </a>
                    <a href={`/admin/posts/${post.id}/edit`} className="btn btn-outline btn-sm">
                      ✏️
                    </a>
                    <button onClick={() => deletePost(post.id)} className="btn btn-danger btn-sm">
                      🗑️
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
