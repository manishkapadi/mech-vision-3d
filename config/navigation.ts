export interface NavItem {
  title: string
  href: string
  description?: string
}

export interface NavItemWithChildren extends NavItem {
  items: NavItem[]
}

export const mainNav: NavItem[] = [
  {
    title: 'Home',
    href: '/',
  },
  {
    title: 'About',
    href: '/about',
  },
  {
    title: 'Services',
    href: '/services',
  },
  {
    title: 'Industries',
    href: '/industries',
  },
  {
    title: 'Our Work',
    href: '/portfolio',
  },
  {
    title: 'Contact',
    href: '/contact',
  },
]

export const servicesNav: NavItem[] = [
  {
    title: '3D Printing & Prototyping',
    href: '/services/3d-printing',
    description: 'Transform digital designs into physical components through advanced additive manufacturing',
  },
  {
    title: '3D Scanning & Digitisation',
    href: '/services/3d-scanning',
    description: 'Capture physical objects and transform them into accurate digital representations',
  },
  {
    title: 'Engineering Design & Development',
    href: '/services/engineering-design',
    description: 'Transform concepts and requirements into practical engineering designs',
  },
]
