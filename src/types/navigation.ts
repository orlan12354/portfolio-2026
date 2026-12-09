export type SectionId = 'home' | 'about' | 'project' | 'contact';

export interface NavItem {
  id: SectionId;
  label: string;
  hash: string;
  sectionDomId: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', hash: '#home', sectionDomId: 'home' },
  { id: 'about', label: 'About Me', hash: '#about-me', sectionDomId: 'about-me' },
  { id: 'project', label: 'Project', hash: '#project', sectionDomId: 'project' },
  { id: 'contact', label: 'Contact', hash: '#contact', sectionDomId: 'contact' },
];

export function getSectionFromHash(hash: string): SectionId {
  const normalized = hash.trim().toLowerCase();
  const matched = NAV_ITEMS.find((item) => item.hash === normalized);
  return matched ? matched.id : 'home';
}
