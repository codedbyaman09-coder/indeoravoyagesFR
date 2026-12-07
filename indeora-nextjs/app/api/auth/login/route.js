import { NextResponse } from 'next/server';
import Admin from '../../../../backend/models/Admin.js';
import { signToken } from '../../../../backend/utils/jwt.js';

export async function POST(request) {
  try {
    const { email, password } = await request.json();

    if (!email || !password) {
      return NextResponse.json(
        { success: false, message: 'Email and password are required' },
        { status: 400 }
      );
    }

    const admin = await Admin.findByEmail(email);

    if (!admin) {
      return NextResponse.json(
        { success: false, message: 'Invalid email or password' },
        { status: 401 }
      );
    }

    if (admin.status !== 'active') {
      return NextResponse.json(
        { success: false, message: 'Account is inactive' },
        { status: 401 }
      );
    }

    const isValidPassword = await Admin.verifyPassword(password, admin.password);

    if (!isValidPassword) {
      return NextResponse.json(
        { success: false, message: 'Invalid email or password' },
        { status: 401 }
      );
    }

    const tokenPayload = {
      id: admin.id,
      email: admin.email,
      role: admin.role
    };

    const token = await signToken(tokenPayload);
    const cookieName = process.env.COOKIE_NAME || 'admin_token';
    const isProduction = process.env.NODE_ENV === 'production';

    const response = NextResponse.json(
      {
        success: true,
        message: 'Login successful',
        user: {
          id: admin.id,
          name: admin.name,
          email: admin.email,
          role: admin.role
        }
      },
      { status: 200 }
    );

    response.cookies.set(cookieName, token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production' || request.url.startsWith('https://'),
      sameSite: 'lax',
      path: '/',
      maxAge: 60 * 60 * 24 // 1 day in seconds
    });

    return response;
  } catch (error) {
    console.error('Login error:', error);
    return NextResponse.json(
      { success: false, message: 'Internal server error' },
      { status: 500 }
    );
  }
}
