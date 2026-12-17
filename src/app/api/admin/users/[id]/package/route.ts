import { NextResponse } from 'next/server';
import { updateUser, getUserById } from '@/lib/db';
import { getAuthenticatedUser } from '@/lib/auth';

export async function POST(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { isAdmin } = await getAuthenticatedUser();
    
    if (!isAdmin) {
      return NextResponse.json({ error: 'Forbidden. Admin privileges required.' }, { status: 403 });
    }

    const { id } = await context.params;
    const { action } = await request.json(); // action: 'seize' | 'unseize'

    if (!id || !action || !['seize', 'unseize'].includes(action)) {
      return NextResponse.json({ error: 'Invalid user ID or action' }, { status: 400 });
    }

    const user = (await getUserById(id));
    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    const status = action === 'seize' ? 'seized' : 'active';
    const updatedUser = (await updateUser(id, { packageStatus: status }));

    if (!updatedUser) {
      return NextResponse.json({ error: 'Failed to update user package' }, { status: 500 });
    }

    return NextResponse.json({
      success: true,
      message: `Package successfully ${action === 'seize' ? 'seized' : 'restored'}.`
    });
  } catch (error) {
    console.error('Admin update package error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
