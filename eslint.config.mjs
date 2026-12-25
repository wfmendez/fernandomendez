import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTs from 'eslint-config-next/typescript';

const config = [
  ...nextVitals,
  ...nextTs,
  // The home page is answered by app/route.ts, which next/link cannot open.
  { rules: { '@next/next/no-html-link-for-pages': 'off' } },
  { ignores: ['.next/**', 'node_modules/**', 'next-env.d.ts', 'ride/src/**', '.ride/**', 'public/ride/**'] },
];

export default config;
