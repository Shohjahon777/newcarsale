/**
 * Next.js Middleware
 * 
 * LAYER 1: ROUTE PROTECTION
 * 
 * This middleware provides route-level protection for the application.
 * It checks if the user has an active session before allowing access to protected routes.
 * 
 * Architecture:
 * ```
 * Request → Check Session Cookie → Check Route → Allow/Deny
 *                                       ↓
 *                               Protected routes require session
 *                               Public routes (login, etc.) are open
 * ```
 * 
 * Note: This is the first layer of the dual-layer permission system.
 * Layer 2 (component-level permissions) is handled by useFormInterface hook.
 */

import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

// ============================================================================
// Route Configuration
// ============================================================================

/**
 * Public routes that don't require authentication
 */
const PUBLIC_ROUTES = [
  '/login',
  '/api/health',
  '/_next',
  '/favicon.ico',
  '/images',
  '/locales',
];

/**
 * API routes that are proxied to the backend
 * These are handled by Next.js rewrites, not middleware
 */
const API_ROUTES = ['/b/', '/util/'];

/**
 * Routes that require authentication
 */
const PROTECTED_ROUTES = [
  '/dashboard',
  '/ap',
  '/form',
  '/colors',
  '/settings',
  '/reports',
];

// ============================================================================
// Helper Functions
// ============================================================================

/**
 * Check if the path matches any of the patterns
 */
function matchesRoute(path: string, patterns: string[]): boolean {
  return patterns.some(pattern => {
    if (pattern.endsWith('*')) {
      return path.startsWith(pattern.slice(0, -1));
    }
    return path === pattern || path.startsWith(pattern + '/');
  });
}

/**
 * Check if the request has a valid session cookie
 * 
 * Note: The actual session validation happens on the backend.
 * This middleware only checks if the cookie exists.
 * The backend will return 401 if the session is invalid.
 */
function hasSessionCookie(request: NextRequest): boolean {
  // Biruni uses JSESSIONID for session tracking
  const sessionCookie = request.cookies.get('JSESSIONID');
  return !!sessionCookie?.value;
}

// ============================================================================
// Middleware
// ============================================================================

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  
  // Allow API routes to pass through (handled by rewrites)
  if (matchesRoute(pathname, API_ROUTES)) {
    return NextResponse.next();
  }
  
  // Allow public routes
  if (matchesRoute(pathname, PUBLIC_ROUTES)) {
    return NextResponse.next();
  }
  
  // Check for static files
  if (
    pathname.includes('.') &&
    !pathname.endsWith('.html')
  ) {
    return NextResponse.next();
  }
  
  // Check for session cookie on protected routes
  const hasSession = hasSessionCookie(request);
  
  // Redirect to root if accessing protected route without session
  if (!hasSession && matchesRoute(pathname, PROTECTED_ROUTES)) {
    const loginUrl = new URL('/login', request.url);
    loginUrl.searchParams.set('redirect', pathname);
    return NextResponse.redirect(loginUrl);
  }
  
  // Redirect to intro dashboard if accessing login with session
  if (hasSession && pathname === '/login') {
    return NextResponse.redirect(new URL('/ap/intro', request.url));
  }
  
  // Redirect root to intro dashboard if authenticated, login if not
  if (pathname === '/') {
    if (hasSession) {
      return NextResponse.redirect(new URL('/ap/intro', request.url));
    } else {
      return NextResponse.redirect(new URL('/login', request.url));
    }
  }
  
  return NextResponse.next();
}

// ============================================================================
// Middleware Config
// ============================================================================

export const config = {
  matcher: [
    /*
     * Match all request paths except:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public folder
     */
    '/((?!_next/static|_next/image|favicon.ico|.*\\..*|public).*)',
  ],
};
