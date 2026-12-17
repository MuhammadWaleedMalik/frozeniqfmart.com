import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { getUserByEmail, createSession, updateUser } from '@/lib/db';
import { hashPassword, passwordMatches } from '@/lib/auth';

export async function POST(request: Request) {
  try {
    const { email, password } = await request.json();

    if (typeof email !== 'string' || typeof password !== 'string' || !email || !password || password.length > 128) {
      return NextResponse.json({ error: 'Email and password are required' }, { status: 400 });
    }

    const emailLower = email.toLowerCase();
    const adminEmail = process.env.ADMIN_EMAIL?.toLowerCase();
    const adminPassword = process.env.ADMIN_PASSWORD;

    // Check if credentials match Admin env values
    if (adminEmail && adminPassword && emailLower === adminEmail && password === adminPassword) {
      const session = (await createSession('admin'));
      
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
    const user = (await getUserByEmail(emailLower));
    if (!user) {
      return NextResponse.json({ error: 'Invalid email or password' }, { status: 401 });
    }

    if (!passwordMatches(password, user.passwordHash)) {
      return NextResponse.json({ error: 'Invalid email or password' }, { status: 401 });
    }
    if (!user.passwordHash.includes(':')) {
      await updateUser(user.id, { passwordHash: hashPassword(password) });
    }

    // Create session for the standard user
    const session = (await createSession(user.id));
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
