export interface NavLink {
  label: string;
  to?: string;
  sectionId?: string;
}

export const NAV_LINKS: NavLink[] = [
  { label: 'Home', to: '/' },
  { label: 'Our Fleet', to: '/fleet' },
  { label: 'Services', sectionId: 'services' },
  { label: 'About Us', sectionId: 'about' },
  { label: 'Contact', to: '/contact' },
];
