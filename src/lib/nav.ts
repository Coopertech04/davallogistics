export interface NavLink {
  label: string;
  to?: string;
  sectionId?: string;
}

export const NAV_LINKS: NavLink[] = [
  { label: 'Home', to: '/' },
  { label: 'About Us', sectionId: 'about' },
  { label: 'Services', sectionId: 'services' },
  { label: 'Our Fleet', to: '/fleet' },
  { label: 'Enquiry', to: '/enquiry' },
];
