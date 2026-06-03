import React from 'react';
import { Article } from '../types';
import { articles } from '../data/articles';
import ArticleCard from './ArticleCard';

interface RelatedArticlesProps {
  currentArticle: Article;
}

export default function RelatedArticles({ currentArticle }: RelatedArticlesProps) {
  // Find up to 3 articles in the same category, excluding current
  const related = articles
    .filter(a => a.id !== currentArticle.id && a.categorySlug === currentArticle.categorySlug)
    // Extra scoring: rank by matching tags
    .map(a => {
      const matchCount = a.tags.filter(t => currentArticle.tags.includes(t)).length;
      return { article: a, score: matchCount };
    })
    .sort((a, b) => b.score - a.score)
    .map(item => item.article)
    .slice(0, 3);

  if (related.length === 0) return null;

  return (
    <div className="mt-16 border-t border-stone-200 pt-16">
      <div className="text-center mb-10">
        <span className="text-xs font-mono uppercase tracking-widest text-teal-700 font-bold">
          Continue Your Journey
        </span>
        <h3 className="font-serif text-3xl font-bold text-stone-900 mt-2">
          Recommended Reading
        </h3>
        <p className="text-sm text-stone-600 font-sans mt-2">
          Further deep dives to nurture your understanding.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {related.map(article => (
          <div key={article.id}>
            <ArticleCard article={article} />
          </div>
        ))}
      </div>
    </div>
  );
}
