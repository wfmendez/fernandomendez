// The home page is served by app/route.ts, outside the Next.js router, so
// links to it load it as a whole page.
export const isHome = (href: string) => href === '/' || href.startsWith('/#');
