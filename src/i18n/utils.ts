import type { Lang } from './ui';

export const defaultLang: Lang = 'es';

export function getLangFromPath(pathname: string): Lang {
  return pathname === '/en' || pathname.startsWith('/en/') ? 'en' : 'es';
}

export function homePath(lang: Lang): string {
  return lang === 'es' ? '/' : '/en/';
}

export function workPath(lang: Lang): string {
  return lang === 'es' ? '/proyectos' : '/en/projects';
}

export function aboutPath(lang: Lang): string {
  return lang === 'es' ? '/sobre-mi' : '/en/about';
}

export function cvPath(lang: Lang): string {
  return lang === 'es' ? '/cv' : '/en/cv';
}

export function casePath(lang: Lang, slug: string): string {
  return lang === 'es' ? `/proyectos/${slug}` : `/en/projects/${slug}`;
}

export function switchLangPath(pathname: string): string {
  const clean = pathname.replace(/\/+$/, '') || '/';

  if (clean === '/en') return '/';
  if (clean.startsWith('/en/')) {
    const rest = clean.slice(3);
    if (rest === '/projects') return '/proyectos';
    if (rest.startsWith('/projects/')) return `/proyectos/${rest.slice('/projects/'.length)}`;
    if (rest === '/about') return '/sobre-mi';
    if (rest === '/cv') return '/cv';
    return '/';
  }

  if (clean === '/') return '/en/';
  if (clean === '/proyectos') return '/en/projects';
  if (clean.startsWith('/proyectos/')) return `/en/projects/${clean.slice('/proyectos/'.length)}`;
  if (clean === '/sobre-mi') return '/en/about';
  if (clean === '/cv') return '/en/cv';
  return '/en/';
}

export function isActive(pathname: string, href: string): boolean {
  const clean = pathname.replace(/\/+$/, '') || '/';
  const target = href.replace(/\/+$/, '') || '/';
  if (target === '/' || target === '/en') return clean === target;
  return clean === target || clean.startsWith(`${target}/`);
}
