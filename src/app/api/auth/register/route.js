import { NextResponse } from 'next/server';

// In-memory store (replace with DB in production)
const USERS = [
  { id: '1', name: 'Admin User', email: 'admin@phyo.com', password: 'admin123', role: 'admin' },
  { id: '2', name: 'Brand Co', email: 'brand@phyo.com', password: 'brand123', role: 'brand' },
  { id: '3', name: 'Jane Influencer', email: 'influencer@phyo.com', password: 'influencer123', role: 'influencer' },
];

export async function POST(request) {
  try {
    const { name, email, password, role } = await request.json();

    if (!name || !email || !password || !role) {
      return NextResponse.json({ error: 'All fields are required' }, { status: 400 });
    }

    if (password.length < 6) {
      return NextResponse.json({ error: 'Password must be at least 6 characters' }, { status: 400 });
    }

    const exists = USERS.find((u) => u.email.toLowerCase() === email.toLowerCase());
    if (exists) {
      return NextResponse.json({ error: 'An account with this email already exists' }, { status: 409 });
    }

    const newUser = {
      id: String(Date.now()),
      name,
      email,
      role,
      avatar: null,
    };

    // In production: save to database
    return NextResponse.json({ user: newUser, message: 'Account created successfully' }, { status: 201 });
  } catch {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
