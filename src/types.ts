export interface ArticleSection {
  id: string;
  heading: string;
  text: string[]; // multi-paragraph structured content inside this section
}

export interface Article {
  id: string;
  categorySlug: 'health-wellness' | 'finance' | 'family';
  title: string;
  subtitle: string;
  date: string;
  author: string;
  readingTime: string;
  summary: string;
  imageUrl: string;
  keyTakeaways: string[];
  sections: ArticleSection[];
  tags: string[];
  isFeatured?: boolean;
}

export interface Category {
  id: string;
  name: string;
  slug: 'health-wellness' | 'finance' | 'family';
  description: string;
  icon: string;
  tags: string[];
  featuredArticleId: string;
}
