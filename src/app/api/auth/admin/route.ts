import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const { username, password } = (await req.json()) as {
      username: string;
      password: string;
    };

    const validUser = process.env.ADMIN_USERNAME || 'januzz';
    const validPass = process.env.ADMIN_PASSWORD || '0308';

    if (username.trim() === validUser && password === validPass) {
      return NextResponse.json({
        authenticated: true,
        role: 'admin',
        name: 'Admin Januzz',
      });
    }

    return NextResponse.json(
      { authenticated: false, error: 'Invalid admin username or password' },
      { status: 401 }
    );
  } catch {
    return NextResponse.json({ error: 'Admin login failed' }, { status: 400 });
  }
}
