import { cookies } from 'next/headers';
import crypto from 'crypto';
import { getSession, getUserById, User } from './db';

export function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString('hex');
  return salt + ':' + crypto.scryptSync(password, salt, 64).toString('hex');
}

export function passwordMatches(password: string, saved: string): boolean {
  if (/^[0-9a-f]{32}:[0-9a-f]{128}$/.test(saved)) {
    const [salt, digest] = saved.split(':');
    return crypto.timingSafeEqual(crypto.scryptSync(password, salt, 64), Buffer.from(digest, 'hex'));
  }
  if (!/^[0-9a-f]{64}$/.test(saved)) return false;
  const legacyKeys = [process.env.SESSION_SECRET, 'frozenigfmart-default-salt-1234'];
  return legacyKeys.some(key => !!key && crypto.timingSafeEqual(
    crypto.createHmac('sha256', key).update(password).digest(),
    Buffer.from(saved, 'hex'),
  ));
}

export async function getAuthenticatedUser(): Promise<{ user: User | null; isAdmin: boolean }> {
  try {
    const cookieStore = await cookies();
    const sessionId = cookieStore.get('sessionId')?.value;
    if (!sessionId) {
      return { user: null, isAdmin: false };
    }

    // Admin session ID mock check or database session check
    const session = (await getSession(sessionId));
    if (!session) {
      return { user: null, isAdmin: false };
    }

    if (session.userId === 'admin') {
      return { user: null, isAdmin: true };
    }

    const user = (await getUserById(session.userId));
    if (!user) {
      return { user: null, isAdmin: false };
    }

    return { user, isAdmin: false };
  } catch (error) {
    console.error('Error getting authenticated user:', error);
    return { user: null, isAdmin: false };
  }
}
