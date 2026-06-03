import { useParams, Link, useNavigate } from 'react-router-dom';
import { BookOpen, Calendar, Clock, ArrowLeft, Heart, ChevronRight, CheckSquare, Compass, Share2 } from 'lucide-react';
import React, { useMemo, useState } from 'react';
import { articles } from '../data/articles';
import { categories } from '../data/categories';
import RelatedArticles from '../components/RelatedArticles';
import Breadcrumbs from '../components/Breadcrumbs';
import ReadingProgress from '../components/ReadingProgress';

export default function ArticlePage() {
  const { articleId } = useParams<{ articleId: string }>();
  const navigate = useNavigate();
  const [copied, setCopied] = useState(false);

  // Retrieve active article
  const article = useMemo(() => {
    return articles.find(a => a.id === articleId) || articles[0];
  }, [articleId]);

  // Find related category
  const activeCategory = useMemo(() => {
    return categories.find(c => c.slug === article.categorySlug) || categories[0];
  }, [article]);

  const categoryProperties = {
    'health-wellness': {
      text: 'Health & Wellness',
      color: 'bg-emerald-50 text-emerald-800 border-emerald-200/60',
      iconBg: 'bg-emerald-500/10 text-emerald-700'
    },
    'finance': {
      text: 'Finance',
      color: 'bg-amber-50 text-amber-800 border-amber-200/60',
      iconBg: 'bg-amber-500/10 text-amber-700'
    },
    'family': {
      text: 'Family',
      color: 'bg-rose-50 text-rose-800 border-rose-200/60',
      iconBg: 'bg-rose-500/10 text-rose-700'
    }
  }[article.categorySlug];

  // Table of contents smooth scroll handler
  const handleScrollToSection = (id: string, e: React.MouseEvent) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      // Offset for the sticky header
      const headerOffset = 100;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  // Safe mock sharing function
  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-[#FAFAF7] pb-24 animate-fade-in relative">
      
      {/* 1. Scroll-linked reading progress indicator top bar */}
      <ReadingProgress />

      {/* 2. Breadcrumbs Navigation */}
      <Breadcrumbs
        items={[
          { label: activeCategory.name, to: `/category/${activeCategory.slug}` },
          { label: article.title }
        ]}
      />

      {/* 3. Hero Header Banner */}
      <header className="py-12 sm:py-16 bg-white border-b border-stone-200/60 shadow-xs">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col space-y-6">
            
            {/* Category badge & Actions */}
            <div className="flex items-center justify-between">
              <Link
                id="article-back-category-badge"
                to={`/category/${activeCategory.slug}`}
                className={`text-[10px] sm:text-xs font-mono font-bold uppercase tracking-widest px-3.5 py-1.5 border rounded-full transition-transform hover:scale-102 focus:outline-none focus:ring-2 focus:ring-teal-700 ${categoryProperties.color}`}
              >
                {categoryProperties.text}
              </Link>
              
              <button
                id="article-share-btn"
                onClick={handleShare}
                className="inline-flex items-center space-x-1.5 text-xs font-mono text-stone-500 hover:text-stone-850 py-1.5 px-3 bg-stone-100 hover:bg-stone-200/60 border border-stone-200/30 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-teal-700 cursor-pointer"
                aria-label="Copy document URL link"
              >
                <Share2 className="w-3.5 h-3.5" />
                <span>{copied ? 'Copied!' : 'Share'}</span>
              </button>
            </div>

            {/* Title & Subtitle */}
            <div className="space-y-4">
              <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-extrabold text-stone-900 leading-tight tracking-tight">
                {article.title}
              </h1>
              <p className="text-base sm:text-lg lg:text-xl text-stone-600 font-sans font-light leading-relaxed">
                {article.subtitle}
              </p>
            </div>

            {/* Publication metadata line */}
            <div className="pt-6 border-t border-stone-100 flex flex-wrap items-center justify-between gap-4 text-xs font-mono text-stone-500 uppercase tracking-widest">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 rounded-full bg-stone-100 flex items-center justify-center font-serif text-stone-800 font-bold border border-stone-200">
                  O
                </div>
                <div className="flex flex-col">
                  <span className="font-semibold text-stone-800">{article.author}</span>
                  <span className="text-[10px] text-stone-400 mt-0.5">Staff Journalist</span>
                </div>
              </div>

              <div className="flex items-center space-x-6">
                <span className="flex items-center">
                  <Calendar className="w-4 h-4 mr-2 text-stone-400" />
                  {article.date}
                </span>
                <span className="flex items-center">
                  <Clock className="w-4 h-4 mr-2 text-stone-400" />
                  {article.readingTime}
                </span>
              </div>
            </div>

          </div>

        </div>
      </header>

      {/* 4. Large Core Hero Image */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        <div className="aspect-[21/9] rounded-2xl sm:rounded-[2rem] overflow-hidden shadow-md border border-stone-200/60 w-full bg-stone-200">
          <img
            src={article.imageUrl}
            alt={`Hero wallpaper for: ${article.title}`}
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
      </div>

      {/* 5. Main Body Grid containing Table of Contents sidebar + Main reading layout */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* LEFT/RIGHT SIDEBAR: Dynamic Table of Contents */}
          <aside className="lg:col-span-3 lg:sticky lg:top-28 space-y-8 bg-white/50 border border-stone-200/60 p-6 rounded-2xl shadow-sm">
            
            <div className="space-y-4">
              <span className="text-xs font-mono uppercase tracking-widest text-[#222222] font-bold block pb-2 border-b border-stone-200">
                In This Article
              </span>
              <nav aria-label="Table of contents" className="flex flex-col space-y-2 text-sm font-sans font-medium text-stone-600">
                {article.sections.map((section) => (
                  <a
                    id={`toc-link-${section.id}`}
                    key={section.id}
                    href={`#${section.id}`}
                    onClick={(e) => handleScrollToSection(section.id, e)}
                    className="hover:text-teal-800 hover:translate-x-1 hover:underline transition-all py-1 border-l-2 border-transparent hover:border-teal-700 pl-3 inline-block truncate max-w-full text-xs font-mono uppercase tracking-wide"
                  >
                    {section.heading.replace(/^\d+\.\s+/, '')}
                  </a>
                ))}
              </nav>
            </div>

            {/* Quiet values statement */}
            <div className="pt-6 border-t border-stone-200 bg-teal-50/20 p-4 rounded-xl border border-teal-100/30">
              <Compass className="w-5 h-5 text-teal-700 mb-2 animate-pulse" />
              <h5 className="font-serif text-sm font-bold text-teal-950">A Trusted Anchor</h5>
              <p className="text-[11px] text-stone-600 font-sans leading-relaxed mt-1">
                Every the_Oasis journal piece is structurally analyzed and fact checked to secure genuine utility inside your home.
              </p>
            </div>
          </aside>

          {/* CENTRE COLUMN: Article Content & Structured Blocks */}
          <main className="lg:col-span-9 bg-white border border-stone-200/60 rounded-2xl p-6 sm:p-10 md:p-12 shadow-sm">
            
            {/* 1. KEY TAKEAWAYS PANEL */}
            <div className="bg-[#FAFAF7] border-l-4 border-amber-600 p-6 sm:p-8 rounded-r-2xl mb-12 shadow-xs">
              <h4 className="font-serif text-xl font-bold text-stone-900 flex items-center mb-4">
                <CheckSquare className="w-5 h-5 text-amber-600 mr-2.5" />
                Key Takeaways
              </h4>
              <ul className="space-y-3.5 text-sm sm:text-base text-stone-700 font-sans leading-relaxed">
                {article.keyTakeaways.map((takeaway, idx) => (
                  <li key={idx} className="flex items-start">
                    <span className="text-amber-600 mr-2.5 font-bold">•</span>
                    <span>{takeaway}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* 2. MAIN READING SECTIONS */}
            <div className="space-y-12">
              {article.sections.map((section, sectionIdx) => (
                <article
                  id={section.id}
                  key={section.id}
                  className="space-y-6 pt-6 border-t border-stone-100 first:border-0 first:pt-0"
                >
                  <h3 className="font-serif text-2xl font-bold text-stone-900 leading-snug tracking-tight">
                    {section.heading}
                  </h3>
                  
                  <div className="space-y-6 text-sm sm:text-base text-stone-700 font-sans leading-relaxed">
                    {section.text.map((paragraph, paragraphIdx) => {
                      // Apply beautiful editorial Dropcap on ONLY the very first character of the very first paragraph of the introductory section
                      if (sectionIdx === 0 && paragraphIdx === 0) {
                        const firstChar = paragraph.charAt(0);
                        const remainingText = paragraph.slice(1);
                        return (
                          <p key={paragraphIdx} className="first-letter:float-left first-letter:text-5xl first-letter:font-serif first-letter:font-bold first-letter:text-teal-800 first-letter:mr-3 first-letter:mt-1">
                            {paragraph}
                          </p>
                        );
                      }
                      
                      return (
                        <p key={paragraphIdx}>
                          {paragraph}
                        </p>
                      );
                    })}
                  </div>
                </article>
              ))}
            </div>

            {/* Beautiful Pull Quote / Callout section */}
            <div className="my-12 py-8 px-6 sm:px-10 bg-teal-50/30 border-y border-teal-100 rounded-lg text-center font-serif italic text-lg sm:text-xl text-teal-950 leading-relaxed">
              "True growth is a quiet process, built upon steady daily intentions rather than immediate transformation."
              <span className="block font-mono text-[10px] uppercase font-bold tracking-widest text-[#222222] italic mt-2 not-italic">
                — the_Oasis philosophy
              </span>
            </div>

            {/* Returning & Bottom CTAs */}
            <div className="mt-16 pt-8 border-t border-stone-200 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
              <Link
                id="article-bottom-back-pillar-btn"
                to={`/category/${activeCategory.slug}`}
                className="px-6 py-3.5 bg-stone-100 hover:bg-stone-200/70 text-stone-900 border border-stone-200 font-mono text-xs font-bold uppercase tracking-wider rounded-xl transition-colors text-center focus:outline-none focus:ring-2 focus:ring-teal-750 flex items-center justify-center space-x-2"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Return to {activeCategory.name}</span>
              </Link>

              <Link
                id="article-bottom-back-home-btn"
                to="/"
                className="px-6 py-3.5 bg-teal-700 hover:bg-teal-800 text-white font-mono text-xs font-bold uppercase tracking-wider rounded-xl transition-all shadow-sm text-center focus:outline-none focus:ring-2 focus:ring-teal-500 hover:translate-x-[-2px]"
              >
                Return to Core Home
              </Link>
            </div>

          </main>
        </div>
      </section>

      {/* 6. RECOMMENDED RELATED SIBLINGS SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <RelatedArticles currentArticle={article} />
      </section>

    </div>
  );
}
