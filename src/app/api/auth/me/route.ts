import { NextResponse } from 'next/server';
import { getAuthenticatedUser } from '@/lib/auth';

export async function GET() {
  try {
    const { user, isAdmin } = await getAuthenticatedUser();
    
    if (isAdmin) {
      const adminEmail = process.env.ADMIN_EMAIL || 'admin@gmail.com';
      return NextResponse.json({
        authenticated: true,
        isAdmin: true,
        user: { name: 'Admin', email: adminEmail, fullName: 'System Administrator' }
      });
    }

    if (!user) {
      return NextResponse.json({ authenticated: false, user: null, isAdmin: false });
    }

    const { passwordHash: _, ...safeUser } = user;
    return NextResponse.json({
      authenticated: true,
      isAdmin: false,
      user: safeUser
    });
  } catch (error) {
    console.error('Check auth error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
