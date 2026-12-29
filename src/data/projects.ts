export type Project = {
  title: string
  description: string
  tags: string[]
  image?: string
  links: { label: string; url: string }[]
}

export const projects: Project[] = [
  {
    title: 'Habit Tracker',
    description:
      'A Flutter app for creating, tracking and managing daily habits, with Firebase integration, progress visualisation and motivational quotes.',
    tags: ['Flutter', 'Firebase'],
    links: [
      { label: 'View code', url: 'https://github.com/eternityzeek/Habit-Tracker-Flutter-App' },
      { label: 'View on Behance', url: 'https://www.behance.net/gallery/234089903/Habit-Tracker-App-Flutter-Firebase' },
    ],
  },
  {
    title: 'SmartShop',
    description: 'An e-commerce application built with Flutter.',
    tags: ['Flutter', 'E-commerce'],
    links: [{ label: 'View code', url: 'https://github.com/eternityzeek/SmartShop' }],
  },
  {
    title: 'OmegaSpecs',
    description: 'A UI/UX design project.',
    tags: ['UI/UX design'],
    links: [
      { label: 'View on Behance', url: 'https://www.behance.net/gallery/234585563/OmegaSpecs-UIUX-Design' },
    ],
  },

]