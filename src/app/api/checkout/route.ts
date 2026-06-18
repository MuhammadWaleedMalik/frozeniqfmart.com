import { NextResponse } from 'next/server';
import { getAuthenticatedUser } from '@/lib/auth';
import { updateUser } from '@/lib/db';

export async function POST(request: Request) {
  try {
    const { user, isAdmin } = await getAuthenticatedUser();
    
    if (isAdmin) {
      return NextResponse.json({ error: 'Admins cannot subscribe to plans.' }, { status: 403 });
    }

    if (!user) {
      return NextResponse.json({ error: 'Unauthorized. Please login first.' }, { status: 401 });
    }

    const { cardholderName, cardNumber, expiryDate, cvc, plan } = await request.json();

    if (!cardholderName || !cardNumber || !expiryDate || !cvc || !plan) {
      return NextResponse.json({ error: 'All fields are required.' }, { status: 400 });
    }

    const validPlans = ['basic', 'standard', 'premium'];
    if (!validPlans.includes(plan.toLowerCase())) {
      return NextResponse.json({ error: 'Invalid plan selected.' }, { status: 400 });
    }

    // Save plan and card details to database
    const updatedUser = updateUser(user.id, {
      package: plan.toLowerCase() as any,
      packageStatus: 'active',
      cardDetails: {
        cardholderName,
        cardNumber: cardNumber.replace(/\s?/g, '').slice(-4).padStart(16, '*'), // Store masked card for security
        expiryDate,
        cvc: '***', // Mask cvc
      }
    });

    if (!updatedUser) {
      return NextResponse.json({ error: 'User not found.' }, { status: 404 });
    }

    const { passwordHash: _, ...safeUser } = updatedUser;
    return NextResponse.json({
      success: true,
      user: safeUser,
      message: `Successfully subscribed to the ${plan} package!`
    });
  } catch (error) {
    console.error('Checkout error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
