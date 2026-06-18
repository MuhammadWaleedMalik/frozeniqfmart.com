import { cookies } from 'next/headers';
import crypto from 'crypto';
import { getSession, getUserById, User } from './db';

const HASH_SALT = process.env.SESSION_SECRET || 'frozenigfmart-default-salt-1234';

export function hashPassword(password: string): string {
  return crypto.createHmac('sha256', HASH_SALT).update(password).digest('hex');
}

export async function getAuthenticatedUser(): Promise<{ user: User | null; isAdmin: boolean }> {
  try {
    const cookieStore = await cookies();
    const sessionId = cookieStore.get('sessionId')?.value;
    if (!sessionId) {
      return { user: null, isAdmin: false };
    }

    // Admin session ID mock check or database session check
    const session = getSession(sessionId);
    if (!session) {
      // Check if it's the direct admin session ID
      if (sessionId.startsWith('admin-session-')) {
        return { user: null, isAdmin: true };
      }
      return { user: null, isAdmin: false };
    }

    if (session.userId === 'admin') {
      return { user: null, isAdmin: true };
    }

    const user = getUserById(session.userId);
    if (!user) {
      return { user: null, isAdmin: false };
    }

    return { user, isAdmin: false };
  } catch (error) {
    console.error('Error getting authenticated user:', error);
    return { user: null, isAdmin: false };
  }
}
