import { NextResponse } from 'next/server';
import { checkoutError, demoPlan, invalidPlan, plans, signIn } from '@/lib/demo-checkout';
import { getAuthenticatedUser } from '@/lib/auth';
import { updateUser } from '@/lib/db';

export async function POST(request: Request) {
  try {
    const plan = await demoPlan(request);
    if (!plan) return invalidPlan();
    const { user, isAdmin } = await getAuthenticatedUser();
    if (!user || isAdmin || user.packageStatus === 'seized') return signIn();
    const updated = await updateUser(user.id, { package: plan, packageStatus: 'active', demoCheckout: true });
    if (!updated) return signIn();
    const { passwordHash: _, ...safe } = updated;
    return NextResponse.json({ demo: true, plan: plans[plan], user: safe });
  } catch {
    return checkoutError();
  }
}
