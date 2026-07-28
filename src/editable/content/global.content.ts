import { slot4BrandConfig } from '@/editable/theme/brand.config'

export const globalContent = {
  site: {
    name: slot4BrandConfig.siteName,
    tagline: slot4BrandConfig.tagline || 'Your local discovery platform',
    domain: slot4BrandConfig.domain,
    baseUrl: slot4BrandConfig.baseUrl,
  },
  nav: {
    tagline: 'Your local discovery platform',
    primaryLinks: [
      { label: 'Classifieds', href: '/classifieds' },
      { label: 'About', href: '/about' },
      { label: 'Contact', href: '/contact' },
    ],
    actions: {
      primary: { label: 'Get started', href: '/' },
      secondary: { label: 'Contact us', href: '/contact' },
    },
  },
  footer: {
    tagline: 'Discover, list, and connect',
    description: 'A modern discovery platform for classifieds and local listings. Find what you need or share what you have with a community that cares.',
    columns: [
      {
        title: 'Explore',
        links: [
          { label: 'Classifieds', href: '/classifieds' },
          { label: 'Search', href: '/search' },
        ],
      },
      {
        title: 'Site',
        links: [
          { label: 'About', href: '/about' },
          { label: 'Contact', href: '/contact' },
        ],
      },
    ],
    bottomNote: 'Built for discovery and connection.',
  },
  commonLabels: {
    readMore: 'View details',
    viewAll: 'View all',
    explore: 'Explore',
    latest: 'Latest',
    related: 'Related',
    published: 'Published',
  },
} as const
