import { NextResponse } from 'next/server';
import { ConnectDb } from '@/public/lib/config/db';
import Email from '@/public/lib/models/EmailModel';

export async function POST(req) {
  try {
    await ConnectDb();

    const form = await req.formData();
    const email = form.get('email');

    if (typeof email !== 'string' || !email.trim()) {
      return NextResponse.json(
        { success: false, message: 'Email is required' },
        { status: 400 }
      );
    }

    // ✅ await the write
    const created = await Email.create({ email: email.trim() });

    return NextResponse.json({
      success: true,
      message: 'Subscribed successfully',
      id: created._id,
    });
  } catch (err) {
    // Handle duplicate email nicely (Mongo E11000)
    if (err && err.code === 11000) {
      return NextResponse.json(
        { success: false, message: 'Email already subscribed' },
        { status: 409 }
      );
    }
    console.error('POST /api/email failed:', err);
    return NextResponse.json(
      { success: false, message: err?.message || 'Server error' },
      { status: 500 }
    );
  }
}
export async function GET(request) {
  await ConnectDb();
  const emails = await Email.find({});
  return NextResponse.json({ emails });
}
export async function DELETE(request) {
  try {
    await ConnectDb();
    const id = await request.nextUrl.searchParams.get('id');
    await Email.findByIdAndDelete(id);
    return NextResponse({ success: true, message: 'Email Deleted!' });
  } catch (error) {
    return NextResponse({ success: false, message: error.message });
  }
}
