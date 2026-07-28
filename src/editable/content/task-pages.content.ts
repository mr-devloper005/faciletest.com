import type { TaskKey } from '@/lib/site-config'

export type TaskPageVoice = {
  eyebrow: string
  headline: string
  description: string
  filterLabel: string
  secondaryNote: string
  chips: string[]
}

export const taskPageVoices = {
  article: {
    eyebrow: 'Articles',
    headline: 'Stories, guides, and insights.',
    description: 'Browse articles, guides, and long-form content from the community.',
    filterLabel: 'Filter by topic',
    secondaryNote: 'Reading surfaces with space and focus.',
    chips: ['Guides', 'Stories', 'Insights'],
  },
  classified: {
    eyebrow: 'Classifieds',
    headline: 'Browse the marketplace.',
    description: 'Discover fresh classifieds, offers, and listings from sellers and buyers in the community.',
    filterLabel: 'Filter by category',
    secondaryNote: 'Quick to scan, easy to act on.',
    chips: ['For sale', 'Wanted', 'Services', 'Deals'],
  },
  sbm: {
    eyebrow: 'Bookmarks',
    headline: 'Curated resources and links.',
    description: 'Browse bookmarked resources, tools, and collections saved by the community.',
    filterLabel: 'Filter collection',
    secondaryNote: 'Organized by topic and relevance.',
    chips: ['Tools', 'Resources', 'Collections'],
  },
  profile: {
    eyebrow: 'Profiles',
    headline: 'Discover people and businesses.',
    description: 'Find profiles of creators, businesses, and community members you can trust and connect with.',
    filterLabel: 'Filter by type',
    secondaryNote: 'Identity and credibility first.',
    chips: ['Businesses', 'Creators', 'Services', 'Individuals'],
  },
  pdf: {
    eyebrow: 'Documents',
    headline: 'Downloadable files and resources.',
    description: 'Access documents, reports, guides, and downloadable content shared by the community.',
    filterLabel: 'Filter by type',
    secondaryNote: 'Files organized for easy access.',
    chips: ['Reports', 'Guides', 'Downloads'],
  },
  listing: {
    eyebrow: 'Directory',
    headline: 'Local business directory.',
    description: 'Find and compare businesses, services, and local providers in one place.',
    filterLabel: 'Filter by category',
    secondaryNote: 'Compare, discover, connect.',
    chips: ['Local', 'Services', 'Businesses'],
  },
  image: {
    eyebrow: 'Gallery',
    headline: 'Visual stories and galleries.',
    description: 'Browse image-led posts and visual content from the community.',
    filterLabel: 'Filter by category',
    secondaryNote: 'Images tell the story.',
    chips: ['Photos', 'Visual', 'Gallery'],
  },
} satisfies Record<TaskKey, TaskPageVoice>
