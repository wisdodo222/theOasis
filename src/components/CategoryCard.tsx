import { Link } from 'react-router-dom';
import * as Icons from 'lucide-react';
import { Category } from '../types';
import { motion } from 'motion/react';

interface CategoryCardProps {
  category: Category;
}

export default function CategoryCard({ category }: CategoryCardProps) {
  // Dynamically resolve icon from Lucide
  const IconComponent = (Icons as any)[category.icon] || Icons.HelpCircle;

  const colorClasses = {
    'health-wellness': {
      border: 'hover:border-emerald-200',
      badge: 'bg-emerald-50 text-emerald-700',
      iconBg: 'bg-emerald-50 text-emerald-700',
      highlight: 'group-hover:text-emerald-700'
    },
    'finance': {
      border: 'hover:border-amber-200',
      badge: 'bg-amber-50 text-amber-700',
      iconBg: 'bg-amber-50 text-amber-700',
      highlight: 'group-hover:text-amber-700'
    },
    'family': {
      border: 'hover:border-rose-200',
      badge: 'bg-rose-50 text-rose-700',
      iconBg: 'bg-rose-50 text-rose-700',
      highlight: 'group-hover:text-rose-700'
    }
  }[category.slug];

  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ duration: 0.25 }}
      className={`group bg-white rounded-2xl border border-stone-200/80 p-8 shadow-sm transition-all duration-300 flex flex-col justify-between ${colorClasses.border}`}
    >
      <div>
        {/* Dynamic Icon */}
        <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 transition-transform group-hover:scale-105 ${colorClasses.iconBg}`}>
          <IconComponent className="w-7 h-7" />
        </div>

        {/* Title & Description */}
        <h3 className={`font-serif text-2xl font-bold text-stone-900 mb-3 transition-colors ${colorClasses.highlight}`}>
          {category.name}
        </h3>
        <p className="text-sm text-stone-600 font-sans leading-relaxed mb-6">
          {category.description}
        </p>

        {/* Subject Tags */}
        <div className="flex flex-wrap gap-1.5 mb-8">
          {category.tags.slice(0, 4).map((tag) => (
            <span
              key={tag}
              className="text-[11px] font-mono tracking-wider font-semibold uppercase px-2.5 py-1 bg-stone-100/80 text-stone-600 rounded-full"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Navigation Button */}
      <Link
        id={`explore-category-btn-${category.slug}`}
        to={`/category/${category.slug}`}
        className="w-full text-center py-3 bg-stone-50 hover:bg-stone-100/80 text-stone-900 border border-stone-200/60 font-medium text-xs font-mono uppercase tracking-wider rounded-xl transition-colors focus:outline-none focus:ring-2 focus:ring-teal-700 active:scale-[0.98]"
        aria-label={`Explore all articles in ${category.name}`}
      >
        Explore Pillar
      </Link>
    </motion.div>
  );
}
