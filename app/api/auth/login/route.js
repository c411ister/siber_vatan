import { NextResponse } from 'next/server';

export async function POST(request) {
  try {
    const { getDb } = require('@/lib/db');
    const bcrypt = require('bcryptjs');
    const { createToken } = require('@/lib/auth');

    const { username, password } = await request.json();

    if (!username || !password) {
      return NextResponse.json(
        { error: 'Kullanıcı adı ve şifre gerekli' },
        { status: 400 }
      );
    }

    const db = getDb();
    const admin = db.prepare('SELECT * FROM admin WHERE username = ?').get(username);

    if (!admin || !bcrypt.compareSync(password, admin.password_hash)) {
      return NextResponse.json(
        { error: 'Geçersiz kullanıcı adı veya şifre' },
        { status: 401 }
      );
    }

    const token = createToken({ id: admin.id, username: admin.username });

    return NextResponse.json({ token, username: admin.username });
  } catch (error) {
    console.error('Login error:', error);
    return NextResponse.json({ error: 'Sunucu hatası' }, { status: 500 });
  }
}
