import { readFileSync } from 'node:fs';

const templateRoot = new URL('./templates/', import.meta.url);
const templateCache = new Map<string, string>();

const escapeHtml = (value: string) =>
  value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');

const loadTemplate = (relativePath: string) => {
  const cached = templateCache.get(relativePath);
  if (cached) return cached;

  const template = readFileSync(new URL(relativePath, templateRoot), 'utf8');
  templateCache.set(relativePath, template);
  return template;
};

const renderTemplate = (
  relativePath: string,
  values: Record<string, string> = {},
) => {
  const template = loadTemplate(relativePath);

  return template.replace(/\{\{\s*([a-zA-Z0-9_]+)\s*\}\}/g, (_, key: string) => {
    return values[key] ?? '';
  });
};

type RenderPageOptions = {
  title: string;
  heading: string;
  description: string;
  bodyTemplate: string;
  bodyValues?: Record<string, string>;
};

export const renderPage = ({
  title,
  heading,
  description,
  bodyTemplate,
  bodyValues = {},
}: RenderPageOptions) =>
  renderTemplate('layout.htm', {
    title: escapeHtml(title),
    styles: loadTemplate('partials/styles.htm'),
    nav: loadTemplate('partials/nav.htm'),
    hero: renderTemplate('partials/hero.htm', {
      heading: escapeHtml(heading),
      description: escapeHtml(description),
    }),
    body: renderTemplate(`pages/${bodyTemplate}.htm`, bodyValues),
  });

export const html = (markup: string) =>
  new Response(markup, {
    headers: {
      'content-type': 'text/html; charset=utf-8',
    },
  });
