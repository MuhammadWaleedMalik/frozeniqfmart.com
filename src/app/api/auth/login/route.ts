import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { getUserByEmail, createSession } from '@/lib/db';
import { hashPassword } from '@/lib/auth';

export async function POST(request: Request) {
  try {
    const { email, password } = await request.json();

    if (!email || !password) {
      return NextResponse.json({ error: 'Email and password are required' }, { status: 400 });
    }

    const emailLower = email.toLowerCase();
    const adminEmail = (process.env.ADMIN_EMAIL || 'admin@gmail.com').toLowerCase();
    const adminPassword = process.env.ADMIN_PASSWORD || 'admin@123456';

    // Check if credentials match Admin env values
    if (emailLower === adminEmail && password === adminPassword) {
      const session = createSession('admin');
      
      const cookieStore = await cookies();
      cookieStore.set('sessionId', session.id, {
        path: '/',
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        maxAge: 24 * 60 * 60, // 1 day
        sameSite: 'lax',
      });

      return NextResponse.json({
        success: true,
        isAdmin: true,
        user: { name: 'Admin', email: adminEmail, fullName: 'System Administrator' }
      });
    }

    // Otherwise, check standard user database
    const user = getUserByEmail(emailLower);
    if (!user) {
      return NextResponse.json({ error: 'Invalid email or password' }, { status: 401 });
    }

    const passwordHash = hashPassword(password);
    if (user.passwordHash !== passwordHash) {
      return NextResponse.json({ error: 'Invalid email or password' }, { status: 401 });
    }

    // Create session for the standard user
    const session = createSession(user.id);
    const cookieStore = await cookies();
    cookieStore.set('sessionId', session.id, {
      path: '/',
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      maxAge: 24 * 60 * 60, // 1 day
      sameSite: 'lax',
    });

    const { passwordHash: _, ...safeUser } = user;
    return NextResponse.json({
      success: true,
      isAdmin: false,
      user: safeUser
    });
  } catch (error: any) {
    console.error('Login error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
