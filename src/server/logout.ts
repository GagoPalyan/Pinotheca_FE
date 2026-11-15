'use server';

import { Token } from '@/types';
import { NextResponse } from 'next/server';

export async function logoutServer() {
  const response = NextResponse.json({ success: true });

  response.cookies.delete(Token.ACCESS);
  response.cookies.delete(Token.REFRESH);

  return response;
}
