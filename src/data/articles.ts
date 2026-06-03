import { Article } from '../types';
import { healthArticles } from './articles_health';
import { financeArticles } from './articles_finance';
import { familyArticles as importedFamilyArticles } from './articles_family';

export const articles: Article[] = [
  ...healthArticles,
  ...financeArticles,
  ...importedFamilyArticles
];

export function getArticlesByCategory(categorySlug: 'health-wellness' | 'finance' | 'family'): Article[] {
  return articles.filter(a => a.categorySlug === categorySlug);
}

export function getArticleById(id: string): Article | undefined {
  return articles.find(a => a.id === id);
}

export function getFeaturedArticles(): Article[] {
  return articles.filter(a => a.isFeatured);
}
