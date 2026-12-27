import fs from 'node:fs';
import { resumePdf } from '../lib/content';

export const GET = () => {
  const file = resumePdf();
  return file
    ? new Response(new Uint8Array(fs.readFileSync(file)), { headers: { 'Content-Type': 'application/pdf' } })
    : new Response(null, { status: 404 });
};
