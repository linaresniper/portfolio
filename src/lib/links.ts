import type { Project } from '../data/projects';
import type { Lang } from '../i18n/ui';
import { casePath } from '../i18n/utils';

export function projectHref(project: Project, lang: Lang): string {
  if (project.sections?.length) return casePath(lang, project.slug);
  return project.demo ?? project.repo ?? '#';
}

export function isExternal(href: string): boolean {
  return href.startsWith('http');
}

export function projectLinkAttrs(href: string) {
  return isExternal(href) ? { target: '_blank', rel: 'noopener' } : {};
}
