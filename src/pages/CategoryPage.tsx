import React, { useState, useEffect, useMemo } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import { Compass, BookOpen, AlertCircle } from 'lucide-react';
import { categories } from '../data/categories';
import { articles } from '../data/articles';
import ArticleCard from '../components/ArticleCard';
import SearchBar from '../components/SearchBar';
import FilterChips from '../components/FilterChips';
import Breadcrumbs from '../components/Breadcrumbs';

export default function CategoryPage() {
  const { categorySlug } = useParams<{ categorySlug: 'health-wellness' | 'finance' | 'family' }>();
  const [searchParams] = useSearchParams();
  const focusSearch = searchParams.get('focusSearch') === 'true';

  // Find active category
  const activeCategory = useMemo(() => {
    return categories.find(c => c.slug === categorySlug) || categories[0];
  }, [categorySlug]);

  const categoryArticles = useMemo(() => {
    return articles.filter(a => a.categorySlug === activeCategory.slug);
  }, [activeCategory]);

  // Primary featured article
  const featuredArticle = useMemo(() => {
    return categoryArticles.find(a => a.id === activeCategory.featuredArticleId) || categoryArticles[0];
  }, [categoryArticles, activeCategory]);

  // State
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTag, setActiveTag] = useState('All');
  const [activeSort, setActiveSort] = useState('Newest');

  // Reset filter criteria on category change
  useEffect(() => {
    setSearchQuery('');
    setActiveTag('All');
    setActiveSort('Newest');
  }, [categorySlug]);

  // Filter & Sort Logic (Fully Functional Front-End Engine)
  const processedArticles = useMemo(() => {
    let result = [...categoryArticles];

    // 1. Text Search Filter
    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        a =>
          a.title.toLowerCase().includes(q) ||
          a.subtitle.toLowerCase().includes(q) ||
          a.summary.toLowerCase().includes(q) ||
          a.tags.some(t => t.toLowerCase().includes(q))
      );
    }

    // 2. Tag Filter
    if (activeTag !== 'All') {
      result = result.filter(a => a.tags.includes(activeTag));
    }

    // 3. Sorting (Newest, Popular, Editor's Picks)
    if (activeSort === 'Newest') {
      // Sort descending by date
      result.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    } else if (activeSort === 'Popular') {
      // Use reading duration or length as mock popularity weights
      result.sort((a, b) => b.readingTime.localeCompare(a.readingTime));
    } else if (activeSort === "Editor's Picks") {
      // Host featured keys higher
      result.sort((a, b) => (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0));
    }

    return result;
  }, [categoryArticles, searchQuery, activeTag, activeSort]);

  // Category specific accent layouts
  const colorAccents = {
    'health-wellness': {
      bg: 'bg-emerald-500/10 text-emerald-800 border-emerald-100',
      iconColor: 'text-emerald-700',
      pillBg: 'bg-emerald-700',
      textColor: 'text-emerald-950',
      gradient: 'from-emerald-50 via-teal-50/20 to-stone-50'
    },
    'finance': {
      bg: 'bg-amber-500/10 text-amber-800 border-amber-100',
      iconColor: 'text-amber-700',
      pillBg: 'bg-amber-700',
      textColor: 'text-amber-950',
      gradient: 'from-amber-50 via-orange-50/10 to-stone-50'
    },
    'family': {
      bg: 'bg-rose-500/10 text-rose-800 border-rose-100',
      iconColor: 'text-rose-700',
      pillBg: 'bg-rose-700',
      textColor: 'text-rose-950',
      gradient: 'from-rose-50 via-pink-50/10 to-stone-50'
    }
  }[activeCategory.slug];

  // Map tag configurations
  const tagFilterOptions = useMemo(() => {
    const defaultOption = { label: 'All Topics', value: 'All' };
    const otherOptions = activeCategory.tags.map(t => ({ label: t, value: t }));
    return [defaultOption, ...otherOptions];
  }, [activeCategory]);

  const sortFilterOptions = [
    { label: 'Newest', value: 'Newest' },
    { label: 'Complexity', value: 'Popular' }, // Custom human naming mapping
    { label: "Editor's Picks", value: "Editor's Picks" }
  ];

  return (
    <div className={`min-h-screen bg-stone-50 animate-fade-in`}>
      {/* Breadcrumb row */}
      <Breadcrumbs items={[{ label: activeCategory.name }]} />

      {/* Category Hero Block */}
      <section className={`relative overflow-hidden py-16 border-b border-stone-200/60 bg-gradient-to-b ${colorAccents.gradient}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl flex flex-col space-y-4">
            <span className={`text-xs font-mono font-bold uppercase tracking-widest px-3 py-1 bg-white border rounded-full w-fit shadow-xs ${colorAccents.bg}`}>
              Active Pillar
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl font-extrabold text-[#222222] leading-tight">
              {activeCategory.name}
            </h1>
            <p className="text-base sm:text-lg text-stone-600 font-sans leading-relaxed">
              {activeCategory.description}
            </p>
          </div>
        </div>
      </section>

      {/* Featured Primary Article Block */}
      {featuredArticle && searchQuery === '' && activeTag === 'All' && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="mb-6">
            <span className="text-xs font-mono uppercase tracking-widest text-teal-700 font-bold block mb-1">
              Primary Insight
            </span>
            <hr className="border-stone-200" />
          </div>
          <ArticleCard article={featuredArticle} isFeaturedRow={true} />
        </section>
      )}

      {/* Filters, Inputs, Search Bar */}
      <section className="bg-white border-y border-stone-200 py-10 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          
          {/* Searching */}
          <div className="w-full flex justify-center">
            <SearchBar
              onSearch={setSearchQuery}
              placeholder={`Search articles inside ${activeCategory.name}...`}
              focusOnMount={focusSearch}
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 pt-4 border-t border-stone-100">
            {/* Tag Selection Row */}
            <FilterChips
              label="Topics & Disciplines"
              options={tagFilterOptions}
              activeValue={activeTag}
              onSelect={setActiveTag}
            />

            {/* Sorting Selection Row */}
            <FilterChips
              label="Filter & Rank"
              options={sortFilterOptions}
              activeValue={activeSort}
              onSelect={setActiveSort}
            />
          </div>

        </div>
      </section>

      {/* Article Grid listing */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 pb-24">
        
        {/* Statistics count indicators */}
        <div className="flex items-center justify-between mb-8 text-xs font-mono text-stone-500 uppercase">
          <span>Displaying {processedArticles.length} of {categoryArticles.length} Journals</span>
          {searchQuery && <span>Matching Query: "{searchQuery}"</span>}
        </div>

        {processedArticles.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {processedArticles.map((article) => (
              <div key={article.id}>
                <ArticleCard article={article} />
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white border border-stone-200 rounded-2xl p-16 text-center max-w-lg mx-auto shadow-xs">
            <AlertCircle className="w-10 h-10 text-stone-400 mx-auto mb-4 animate-bounce" />
            <h3 className="font-serif text-lg font-bold text-stone-800 mb-2">
              No matching articles found
            </h3>
            <p className="text-sm text-stone-500 font-sans leading-relaxed mb-6">
              We couldn't locate any journals matching your search criteria. Try matching sub-topic tags or erasing search terms.
            </p>
            <button
              id="reset-page-filters-btn"
              onClick={() => {
                setSearchQuery('');
                setActiveTag('All');
                setActiveSort('Newest');
              }}
              className="px-6 py-2.5 bg-teal-700 hover:bg-teal-800 text-white font-mono text-xs uppercase tracking-wider rounded-xl font-bold transition-colors shadow-xs cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        )}

      </section>
    </div>
  );
}
