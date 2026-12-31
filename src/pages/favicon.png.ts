import type { APIRoute } from 'astro';
import sharp from 'sharp';
import { buildFaviconSvg, loadIcon } from '../lib/icons.ts';

export const GET: APIRoute = async () => {
  const svg = buildFaviconSvg(loadIcon('island', 'compass'), '#5cb4f2', 96);
  const png = await sharp(Buffer.from(svg)).png().toBuffer();
  return new Response(new Uint8Array(png), {
    headers: { 'Content-Type': 'image/png' },
  });
};
