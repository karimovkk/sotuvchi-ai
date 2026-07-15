export interface NavLink {
  key: string;
  href: string;
}

export const navLinks: NavLink[] = [
  { key: 'features', href: '#features' },
  { key: 'how_it_works', href: '#how-it-works' },
  { key: 'integrations', href: '#integrations' },
  { key: 'pricing', href: '#pricing' },
  { key: 'faq', href: '#faq' }
];
