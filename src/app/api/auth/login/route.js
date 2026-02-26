import { NextResponse } from 'next/server';

const USERS = [
  { id: '1', name: 'Admin User', email: 'admin@phyo.com', password: 'admin123', role: 'admin', avatar: null },
  { id: '2', name: 'Brand Co', email: 'brand@phyo.com', password: 'brand123', role: 'brand', avatar: null },
  { id: '3', name: 'Jane Influencer', email: 'influencer@phyo.com', password: 'influencer123', role: 'influencer', avatar: null },
];

export async function POST(request) {
  try {
    const { email, password } = await request.json();

    if (!email || !password) {
      return NextResponse.json({ error: 'Email and password are required' }, { status: 400 });
    }

    const user = USERS.find((u) => u.email === email && u.password === password);
    if (!user) {
      return NextResponse.json({ error: 'Invalid email or password' }, { status: 401 });
    }

    const { password: _, ...safeUser } = user;
    return NextResponse.json({ user: safeUser, message: 'Login successful' });
  } catch {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
