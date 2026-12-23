import { NextResponse, type NextRequest } from 'next/server';

export function proxy(_request: NextRequest) {
  // Backend auth guard disabled while running frontend standalone.
  return NextResponse.next();
}

export const config = {
  matcher: ['/dashboard/:path*', '/checkout/:path*'],
};
