import { slot4BrandConfig } from '@/editable/theme/brand.config'

export const pagesContent = {
  home: {
    metadata: {
      title: 'Discover classifieds and local listings',
      description: 'Browse classifieds and find local listings through a modern discovery experience.',
      openGraphTitle: 'Discover classifieds and local listings',
      openGraphDescription: 'A modern discovery platform for classifieds and local listings.',
      keywords: ['classifieds', 'directory', 'local listings', 'marketplace'],
    },
    hero: {
      badge: 'Your discovery platform',
      title: ['Find what you need,', 'share what you have.'],
      description: 'Browse classifieds and connect with your local community through one powerful, modern platform.',
      primaryCta: { label: 'Browse classifieds', href: '/classified' },
      secondaryCta: { label: 'Contact us', href: '/contact' },
      searchPlaceholder: 'Search classifieds and more...',
      focusLabel: 'Focus',
      featureCardBadge: 'Latest activity',
      featureCardTitle: 'New posts keep the platform fresh and active.',
      featureCardDescription: 'Recent listings stay visible at the center of the experience.',
    },
    intro: {
      badge: 'Why choose us',
      title: 'Built for real people who want to discover, list, and connect.',
      paragraphs: [
        'Whether you are listing something for sale or searching for local services — this platform makes it simple and fast.',
        'Clean design, powerful search, and a community-first approach mean you spend less time browsing and more time connecting.',
      ],
      sideBadge: 'At a glance',
      sidePoints: [
        'Post classifieds and reach buyers instantly.',
        'Connect with buyers and sellers instantly.',
        'Search and filter with powerful discovery tools.',
        'Modern, fast, and easy to use on any device.',
      ],
      primaryLink: { label: 'Browse classifieds', href: '/classified' },
      secondaryLink: { label: 'Contact us', href: '/contact' },
    },
    cta: {
      badge: 'Get started today',
      title: 'Ready to list, discover, or connect?',
      description: 'Join the community and start posting classifieds or discovering local listings.',
      primaryCta: { label: 'Post a listing', href: '/create' },
      secondaryCta: { label: 'Contact us', href: '/contact' },
    },
    taskSection: {
      heading: 'Latest {label}',
      descriptionSuffix: 'Browse the newest posts in this section.',
    },
  },
  about: {
    badge: 'About us',
    title: 'A modern platform for discovery and connection.',
    description: `${slot4BrandConfig.siteName} brings together classifieds and local listings into one clean, connected experience.`,
    paragraphs: [
      'We believe finding what you need should be simple. No clutter, no confusion — just a clear path from search to discovery.',
      'Whether you are a buyer looking for deals or a seller sharing your offerings, the platform is designed to make every interaction smooth and trustworthy.',
    ],
    values: [
      {
        title: 'Built for trust',
        description: 'Every listing is designed to build confidence between buyers and sellers.',
      },
      {
        title: 'Fast and modern',
        description: 'A responsive platform that works beautifully on every device, with search that actually works.',
      },
      {
        title: 'Community first',
        description: 'Designed around real people connecting with each other, not algorithms.',
      },
    ],
  },
  contact: {
    eyebrow: `Contact ${slot4BrandConfig.siteName}`,
    title: 'Have a question or want to get in touch?',
    description: 'Whether you need help with a listing, want to report an issue, or just want to say hello — we are here to help.',
    formTitle: 'Send a message',
  },
  search: {
    metadata: {
      title: 'Search',
      description: 'Search classifieds and content across the platform.',
    },
    hero: {
      badge: 'Search the platform',
      title: 'Find classifieds and listings faster.',
      description: 'Use keywords, categories, and filters to discover what you are looking for.',
      placeholder: 'Search by keyword, category, or title',
    },
    resultsTitle: 'Search results',
  },
  create: {
    metadata: {
      title: 'Create',
      description: 'Create and submit new content for the platform.',
    },
    locked: {
      badge: 'Membership required',
      title: 'Login to create new listings.',
      description: 'Sign in to start posting classifieds on the platform.',
    },
    hero: {
      badge: 'Create a listing',
      title: 'Share something with the community.',
      description: 'Choose a type, add your details, and publish your listing.',
    },
    formTitle: 'Listing details',
    submitLabel: 'Submit listing',
    successTitle: 'Listing submitted successfully.',
  },
  auth: {
    login: {
      metadataDescription: 'Login to your account.',
      badge: 'Welcome back',
      title: 'Sign in to your account.',
      description: 'Access your listings and continue where you left off.',
      formTitle: 'Login',
      submitLabel: 'Continue',
      noAccount: 'No account found. Create one first, then sign in.',
      success: 'Login successful. Redirecting...',
      createCta: 'Create an account',
    },
    signup: {
      metadataDescription: 'Create your account.',
      badge: 'Join the platform',
      title: 'Create your account.',
      description: 'Sign up to post classifieds and connect with the community.',
      formTitle: 'Create account',
      submitLabel: 'Create account',
      passwordShort: 'Use at least 4 characters for the password.',
      success: 'Account created. Redirecting...',
      loginCta: 'Login',
    },
  },
  detailPages: {
    article: {
      relatedTitle: 'Related articles',
      fallbackTitle: 'Article details',
    },
    listing: {
      relatedTitle: 'Related listings',
      fallbackTitle: 'Listing details',
    },
    image: {
      relatedTitle: 'Related visuals',
      fallbackTitle: 'Image details',
    },
    profile: {
      relatedTitle: 'Similar profiles',
      fallbackDescription: 'Profile details will appear here once available.',
      visitButton: 'Visit website',
    },
  },
} as const
