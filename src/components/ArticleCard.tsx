import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Clock, ArrowRight } from 'lucide-react';
import { Article } from '../types';
import { motion } from 'motion/react';

interface ArticleCardProps {
  article: Article;
  isFeaturedRow?: boolean;
}

export default function ArticleCard({ article, isFeaturedRow = false }: ArticleCardProps) {
  const categoryProperties = {
    'health-wellness': {
      text: 'Health & Wellness',
      color: 'bg-emerald-50 text-emerald-800 border-emerald-100',
      hoverAccent: 'group-hover:text-emerald-700'
    },
    'finance': {
      text: 'Finance',
      color: 'bg-amber-50 text-amber-800 border-amber-100',
      hoverAccent: 'group-hover:text-amber-700'
    },
    'family': {
      text: 'Family',
      color: 'bg-rose-50 text-rose-800 border-rose-100',
      hoverAccent: 'group-hover:text-rose-700'
    }
  }[article.categorySlug];

  return (
    <motion.article
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
      className={`group bg-white rounded-2xl border border-stone-200/60 shadow-sm overflow-hidden flex flex-col transition-all duration-300 ${
        isFeaturedRow ? 'md:grid md:grid-cols-12 md:gap-0' : ''
      }`}
    >
      {/* Article Cover Image */}
      <div className={`relative overflow-hidden ${isFeaturedRow ? 'md:col-span-5 h-64 md:h-full' : 'h-52'}`}>
        <img
          src={article.imageUrl}
          alt={`Illustration accompanying article: ${article.title}`}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500"
          referrerPolicy="no-referrer"
        />
        {/* Absolute category badge */}
        <div className="absolute top-4 left-4">
          <span className={`text-[10px] font-mono font-bold tracking-widest uppercase px-3 py-1.5 rounded-full border shadow-sm ${categoryProperties.color}`}>
            {categoryProperties.text}
          </span>
        </div>
      </div>

      {/* Article Core Body */}
      <div className={`p-6 sm:p-8 flex flex-col justify-between flex-grow ${isFeaturedRow ? 'md:col-span-7' : ''}`}>
        <div>
          {/* Metadata Row */}
          <div className="flex items-center space-x-4 text-[11px] font-mono text-stone-500 uppercase tracking-widest mb-3.5">
            <span className="flex items-center">
              <Calendar className="w-3.5 h-3.5 mr-1.5 text-stone-400" />
              {article.date}
            </span>
            <span className="flex items-center">
              <Clock className="w-3.5 h-3.5 mr-1.5 text-stone-400" />
              {article.readingTime}
            </span>
          </div>

          {/* Title */}
          <h4 className={`font-serif text-xl sm:text-2xl font-bold text-stone-900 leading-tight mb-3 group-hover:text-teal-800 transition-colors ${categoryProperties.hoverAccent}`}>
            <Link
              id={`article-card-link-${article.id}`}
              to={`/article/${article.id}`}
              className="focus:outline-none focus:underline"
            >
              {article.title}
            </Link>
          </h4>

          {/* Excerpt */}
          <p className="text-sm text-stone-600 line-clamp-3 leading-relaxed mb-6 font-sans">
            {article.summary}
          </p>
        </div>

        {/* Read more triggers */}
        <div className="flex items-center justify-between border-t border-stone-100 pt-5">
          <div className="flex flex-wrap gap-1">
            {article.tags.slice(0, 2).map(tag => (
              <span key={tag} className="text-[10px] font-mono text-stone-500 px-2 py-0.5 rounded-md bg-stone-50 border border-stone-100">
                #{tag.toLowerCase()}
              </span>
            ))}
          </div>
          
          <Link
            id={`article-card-btn-${article.id}`}
            to={`/article/${article.id}`}
            className="flex items-center text-xs font-mono font-bold uppercase tracking-widest text-teal-800 hover:text-teal-900 group-hover:translate-x-1 transition-all focus:outline-none focus:ring-1 focus:ring-teal-700 rounded-sm py-1 px-1.5"
            aria-label={`Read full article: ${article.title}`}
          >
            <span>Read More</span>
            <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
          </Link>
        </div>
      </div>
    </motion.article>
  );
}
