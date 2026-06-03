export interface Category {
  id: string;
  name: string;
  slug: 'health-wellness' | 'finance' | 'family';
  description: string;
  icon: string;
  tags: string[];
  featuredArticleId: string;
}

export const categories: Category[] = [
  {
    id: 'cat-health',
    name: 'Health & Wellness',
    slug: 'health-wellness',
    description: 'Practical, evidence-based guidance for nurturing your body, clarifying your mind, and sustaining lifelong energy and vitality.',
    icon: 'HeartPulse',
    tags: ['Nutrition', 'Sleep', 'Exercise', 'Mental Wellness', 'Stress Management', 'Healthy Habits', 'Productivity', 'Mindfulness'],
    featuredArticleId: 'art-health-1'
  },
  {
    id: 'cat-finance',
    name: 'Finance',
    slug: 'finance',
    description: 'Clear, modern strategies for budgeting, disciplined saving, thoughtful investing, and building multi-generational financial freedom.',
    icon: 'Coins',
    tags: ['Budgeting', 'Saving', 'Investing', 'Emergency Funds', 'Debt Management', 'Financial Literacy', 'Retirement Planning', 'Wealth Building'],
    featuredArticleId: 'art-finance-1'
  },
  {
    id: 'cat-family',
    name: 'Family',
    slug: 'family',
    description: 'Nurturing growth, resilience, and joy in your home through empathetic communication, shared traditions, and deep emotional intelligence.',
    icon: 'Users',
    tags: ['Parenting', 'Communication', 'Relationships', 'Work-Life Balance', 'Family Traditions', 'Conflict Resolution', 'Home Organization', 'Emotional Intelligence'],
    featuredArticleId: 'art-family-1'
  }
];
