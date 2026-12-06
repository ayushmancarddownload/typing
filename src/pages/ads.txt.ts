import type { APIRoute } from 'astro';
import site from '../data/site.json';
export const GET: APIRoute = () => {
  const id = (site.adsense?.client || '').replace('ca-', '');
  const body = id ? `google.com, ${id}, DIRECT, f08c47fec0942fa0\n` : '# Add your AdSense client in src/data/site.json, then this file fills in automatically.\n';
  return new Response(body, { headers: { 'Content-Type': 'text/plain' } });
};
