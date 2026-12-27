// Reads everything in content/. Blank fields are dropped, so pages can simply check
// whether something exists. Mistakes stop the build with a message naming the file.
import fs from 'node:fs';
import path from 'node:path';
import { parse } from 'yaml';
import { marked } from 'marked';
import type { ImageMetadata } from 'astro';

const ROOT = path.resolve('content');
const photos = import.meta.glob<ImageMetadata>('/content/**/*.{png,jpg,jpeg,webp,PNG,JPG,JPEG}', { eager: true, import: 'default' });
const vectors = import.meta.glob<string>('/content/**/*.svg', { eager: true, query: '?url', import: 'default' });

export type Picture = { src: ImageMetadata | string; alt: string; caption?: string };

// Remove blank text, empty lists and list items with nothing filled in
function clean(v: any): any {
  if (typeof v === 'string') return v.trim() || undefined;
  if (Array.isArray(v)) {
    const a = v.map(clean).filter((x) => x !== undefined);
    return a.length ? a : undefined;
  }
  if (v && typeof v === 'object') {
    const e = Object.entries(v).map(([k, x]) => [k, clean(x)]).filter(([, x]) => x !== undefined);
    return e.length ? Object.fromEntries(e) : undefined;
  }
  return v ?? undefined;
}

export function read(file: string) {
  const text = fs.readFileSync(path.join(ROOT, file), 'utf8').replace(/^\uFEFF/, '').replace(/\r\n/g, '\n');
  const m = text.match(/^---\n([\s\S]*?)\n---[ \t]*(?:\n([\s\S]*))?$/);
  if (!m) throw new Error(`content/${file}: the file should start with facts between two --- lines.`);
  let facts: any;
  try {
    facts = clean(parse(m[1])) ?? {};
  } catch (e) {
    throw new Error(`content/${file}: check the quotes and indentation near the top. ${(e as Error).message}`);
  }
  const sections: Record<string, string> = {};
  for (const part of (m[2] ?? '').replace(/<!--[\s\S]*?-->/g, '').split(/^## /m).slice(1)) {
    const [heading, ...rest] = part.split('\n');
    const body = rest.join('\n').trim();
    if (body) sections[heading.trim()] = marked.parse(body, { async: false }) as string;
  }
  return { facts, sections };
}

// Finds an image named in a content file
export function picture(folder: string, image?: { file?: string; alt?: string; caption?: string }): Picture | undefined {
  if (!image?.file) return;
  const key = `/content/${folder}/images/${image.file}`;
  const src = photos[key] ?? vectors[key];
  if (!src) throw new Error(`content/${folder}: can't find "${image.file}" in its images folder. Check the spelling, including capital letters.`);
  return { src, alt: image.alt ?? '', caption: image.caption };
}

export const link = (url?: string) => (url && !/^https?:\/\//.test(url) ? `https://${url}` : url);
export const list = (text?: string) => (text ?? '').split(',').map((s) => s.trim()).filter(Boolean);

const folders = (dir: string) =>
  fs.existsSync(path.join(ROOT, dir))
    ? fs.readdirSync(path.join(ROOT, dir), { withFileTypes: true }).filter((d) => d.isDirectory() && !d.name.startsWith('_')).map((d) => d.name)
    : [];

export const site = read('site/site.md').facts;

export const projects = folders('projects')
  .map((slug) => {
    const { facts, sections } = read(`projects/${slug}/project.md`);
    return {
      ...facts,
      slug,
      sections,
      title: facts.title ?? slug,
      page: facts.publish === true,
      tile: facts.show_tile === true,
      inProgress: /progress/i.test(facts.status ?? ''),
      image: picture(`projects/${slug}`, facts.main_image),
      pictures: (facts.figures ?? []).map((f: any) => picture(`projects/${slug}`, f)).filter(Boolean) as Picture[],
    } as any;
  })
  .sort((a, b) => (a.order ?? 99) - (b.order ?? 99));

export const posts = folders('social/posts')
  .map((slug) => {
    const { facts, sections } = read(`social/posts/${slug}/post.md`);
    return { ...facts, slug, body: sections['Post'], picture: picture(`social/posts/${slug}`, facts.image) } as any;
  })
  .filter((p) => p.publish === true)
  .sort((a, b) => String(b.date ?? '').localeCompare(String(a.date ?? '')));

export const resumePdf = () => {
  const { pdf } = read('resume/resume.md').facts;
  if (!pdf) return;
  const file = path.join(ROOT, 'resume/files', pdf);
  if (!fs.existsSync(file)) throw new Error(`content/resume: can't find "${pdf}" in its files folder.`);
  return file;
};
