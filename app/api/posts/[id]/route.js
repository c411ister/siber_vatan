import { NextResponse } from 'next/server';

export async function PUT(request, { params }) {
  try {
    const { getDb } = require('@/lib/db');
    const { authenticateRequest } = require('@/lib/auth');

    const user = authenticateRequest(request);
    if (!user) {
      return NextResponse.json({ error: 'Yetkisiz erişim' }, { status: 401 });
    }

    const { id } = params;
    const { title, content, excerpt, cover_image } = await request.json();

    if (!title || !content) {
      return NextResponse.json(
        { error: 'Başlık ve içerik gerekli' },
        { status: 400 }
      );
    }

    const db = getDb();
    const existing = db.prepare('SELECT * FROM posts WHERE id = ?').get(id);

    if (!existing) {
      return NextResponse.json({ error: 'Yazı bulunamadı' }, { status: 404 });
    }

    db.prepare(
      'UPDATE posts SET title = ?, content = ?, excerpt = ?, cover_image = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?'
    ).run(title, content, excerpt || '', cover_image || null, id);

    const post = db.prepare('SELECT * FROM posts WHERE id = ?').get(id);
    return NextResponse.json(post);
  } catch (error) {
    console.error('Update post error:', error);
    return NextResponse.json({ error: 'Sunucu hatası' }, { status: 500 });
  }
}

export async function DELETE(request, { params }) {
  try {
    const { getDb } = require('@/lib/db');
    const { authenticateRequest } = require('@/lib/auth');

    const user = authenticateRequest(request);
    if (!user) {
      return NextResponse.json({ error: 'Yetkisiz erişim' }, { status: 401 });
    }

    const { id } = params;
    const db = getDb();
    const existing = db.prepare('SELECT * FROM posts WHERE id = ?').get(id);

    if (!existing) {
      return NextResponse.json({ error: 'Yazı bulunamadı' }, { status: 404 });
    }

    db.prepare('DELETE FROM posts WHERE id = ?').run(id);

    return NextResponse.json({ message: 'Yazı silindi' });
  } catch (error) {
    console.error('Delete post error:', error);
    return NextResponse.json({ error: 'Sunucu hatası' }, { status: 500 });
  }
}
