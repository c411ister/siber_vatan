import { NextResponse } from 'next/server';

export async function GET() {
  try {
    const { getDb } = require('@/lib/db');
    const db = getDb();
    const posts = db.prepare('SELECT * FROM posts ORDER BY created_at DESC').all();
    return NextResponse.json(posts);
  } catch (error) {
    console.error('Get posts error:', error);
    return NextResponse.json({ error: 'Sunucu hatası' }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const { getDb } = require('@/lib/db');
    const { authenticateRequest } = require('@/lib/auth');

    const user = authenticateRequest(request);
    if (!user) {
      return NextResponse.json({ error: 'Yetkisiz erişim' }, { status: 401 });
    }

    const { title, content, excerpt, cover_image } = await request.json();

    if (!title || !content) {
      return NextResponse.json(
        { error: 'Başlık ve içerik gerekli' },
        { status: 400 }
      );
    }

    const slug = title
      .toLowerCase()
      .replace(/ğ/g, 'g').replace(/ü/g, 'u').replace(/ş/g, 's')
      .replace(/ı/g, 'i').replace(/ö/g, 'o').replace(/ç/g, 'c')
      .replace(/[^a-z0-9\s-]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-')
      .trim();

    const db = getDb();

    // Check if slug exists and make unique
    let finalSlug = slug;
    let counter = 1;
    while (db.prepare('SELECT id FROM posts WHERE slug = ?').get(finalSlug)) {
      finalSlug = `${slug}-${counter}`;
      counter++;
    }

    const result = db.prepare(
      'INSERT INTO posts (title, slug, excerpt, content, cover_image) VALUES (?, ?, ?, ?, ?)'
    ).run(title, finalSlug, excerpt || '', content, cover_image || null);

    const post = db.prepare('SELECT * FROM posts WHERE id = ?').get(result.lastInsertRowid);

    return NextResponse.json(post, { status: 201 });
  } catch (error) {
    console.error('Create post error:', error);
    return NextResponse.json({ error: 'Sunucu hatası' }, { status: 500 });
  }
}
