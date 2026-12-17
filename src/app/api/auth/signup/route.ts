import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { getUserByEmail, getUserByName, createUser, createSession } from '@/lib/db';
import { hashPassword } from '@/lib/auth';

export async function POST(request: Request) {
  try {
    const { name, email, password, fullName, description, experience, age } = await request.json();

    if (!name || !email || !password || !fullName) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const emailLower = email.toLowerCase();
    const adminEmail = (process.env.ADMIN_EMAIL || 'admin@gmail.com').toLowerCase();

    if (emailLower === adminEmail) {
      return NextResponse.json({ error: 'This email is reserved for Admin' }, { status: 400 });
    }

    if ((await getUserByEmail(emailLower))) {
      return NextResponse.json({ error: 'Email already registered' }, { status: 400 });
    }

    if ((await getUserByName(name))) {
      return NextResponse.json({ error: 'Username already taken' }, { status: 400 });
    }

    const passwordHash = hashPassword(password);
    const parsedAge = parseInt(age, 10) || 0;

    const user = (await createUser({
      name,
      email: emailLower,
      passwordHash,
      fullName,
      description: description || '',
      experience: experience || '',
      age: parsedAge,
    }));

    const session = (await createSession(user.id));

    const cookieStore = await cookies();
    cookieStore.set('sessionId', session.id, {
      path: '/',
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      maxAge: 24 * 60 * 60, // 1 day
      sameSite: 'lax',
    });

    // Return user without password hash
    const { passwordHash: _, ...safeUser } = user;
    return NextResponse.json({ user: safeUser, success: true });
  } catch (error: any) {
    console.error('Signup error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
