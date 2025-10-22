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

  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password are required' });
  }

  if (password.length < 6) {
    return res
      .status(400)
      .json({ error: 'Password must be at least 6 characters' });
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
