import type { NextApiRequest, NextApiResponse } from 'next';
import type { LoginCredentials, LoginResponse } from '@/types/auth';

export default function handler(
  req: NextApiRequest,
  res: NextApiResponse<LoginResponse | { error: string }>
) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { email, password }: LoginCredentials = req.body;

  const DEMO_EMAIL = process.env.NEXT_PUBLIC_DEMO_EMAIL || 'demo@tenpo.com';
  const DEMO_PASSWORD = process.env.NEXT_PUBLIC_DEMO_PASSWORD || 'demo123';

  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password are required' });
  }

  if (email !== DEMO_EMAIL || password !== DEMO_PASSWORD) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }

  const response: LoginResponse = {
    token: `fake_token_${Date.now()}`,
    user: {
      id: '1',
      email,
      name: email.split('@')[0],
    },
  };

  res.status(200).json(response);
}
