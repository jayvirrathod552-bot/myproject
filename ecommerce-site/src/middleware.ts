import { clerkMiddleware, createRouteMatcher } from '@clerk/nextjs/server';

// Routes that do NOT require authentication
const isPublicRoute = createRouteMatcher([
  '/',
  '/login(.*)',
  '/sso-callback(.*)',
  '/trending(.*)',
  '/categories(.*)',
  '/problem-solving(.*)',
  '/under-499(.*)',
  '/product(.*)',
  '/search(.*)',
  '/api/products(.*)',
  '/api/chat(.*)',
  '/api/generate-search(.*)',
  '/api/seed(.*)',
]);

export default clerkMiddleware(async (auth, request) => {
  if (!isPublicRoute(request)) {
    await auth.protect();
  }
});

export const config = {
  matcher: [
    // Skip Next.js internals and all static files
    '/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)',
    // Always run for API routes
    '/(api|trpc)(.*)',
    // Always run for Clerk-specific frontend API routes
    '/__clerk/(.*)',
  ],
};
