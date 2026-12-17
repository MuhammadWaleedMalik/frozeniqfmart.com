import { NextResponse } from 'next/server';
import { getContactInfo, updateContactInfo } from '@/lib/db';
import { getAuthenticatedUser } from '@/lib/auth';

export async function GET() {
  try {
    const contact = (await getContactInfo());
    return NextResponse.json({ success: true, contact });
  } catch (error) {
    console.error('Get contact error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const { isAdmin } = await getAuthenticatedUser();
    
    if (!isAdmin) {
      return NextResponse.json({ error: 'Forbidden. Admin privileges required.' }, { status: 403 });
    }

    const { email, phone, address, companyName } = await request.json();

    if (!email || !phone || !address || !companyName) {
      return NextResponse.json({ error: 'All fields are required.' }, { status: 400 });
    }

    const updated = (await updateContactInfo({ email, phone, address, companyName }));
    return NextResponse.json({ success: true, contact: updated, message: 'Contact info updated successfully!' });
  } catch (error) {
    console.error('Update contact error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
