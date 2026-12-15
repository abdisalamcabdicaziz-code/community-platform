export interface Community {
  id: string;
  name: string;
  category: string;
  description: string;
  memberCount: number;
}

export const MOCK_COMMUNITIES: Community[] = [
  {
    id: 'react-developers',
    name: 'React & TypeScript Builders',
    category: 'Technology',
    description: 'A community for frontend engineers building scalable web apps with React and TS.',
    memberCount: 1420,
  },
  {
    id: 'somali-tech-hub',
    name: 'Somali Tech & Startups',
    category: 'Entrepreneurship',
    description: 'Connecting founders, developers, and designers across the Horn of Africa and diaspora.',
    memberCount: 980,
  },
  {
    id: 'open-source-design',
    name: 'Open Source Design Systems',
    category: 'Design',
    description: 'Discussing UI architecture, accessibility, and multi-module design patterns.',
    memberCount: 645,
  },
];
