import type { APIRoute } from 'astro';
import { business } from '../config/site';
export const GET: APIRoute = () =>
  new Response(
    JSON.stringify({
      name: business.name,
      short_name: 'Bond Cleaning Co.',
      description: business.positioning,
      start_url: '/',
      display: 'standalone',
      background_color: '#FFFFFF',
      theme_color: '#12304A',
      icons: [
        { src: '/favicon-192x192.png', sizes: '192x192', type: 'image/png' },
        { src: '/favicon-512x512.png', sizes: '512x512', type: 'image/png' },
        { src: '/favicon.ico', sizes: 'any' },
      ],
    }),
    { headers: { 'Content-Type': 'application/manifest+json' } }
  );
