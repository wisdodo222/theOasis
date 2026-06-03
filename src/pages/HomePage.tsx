import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Leaf, Sparkles, HeartPulse, Coins, Users, ShieldAlert, Heart, Gem, Compass } from 'lucide-react';
import { motion } from 'motion/react';
import { categories } from '../data/categories';
import { articles } from '../data/articles';
import CategoryCard from '../components/CategoryCard';
import ArticleCard from '../components/ArticleCard';

export default function HomePage() {
  // Grab 6 featured/outstanding articles to showcase
  const featuredArticles = articles
    .filter(a => a.isFeatured === true || a.id.endsWith('1') || a.id.endsWith('2'))
    .slice(0, 6);

  // Smooth scroll handler to categories section
  const handleScrollToCategories = () => {
    const el = document.getElementById('explore-pillars-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 100 } }
  };

  return (
    <div className="bg-[#FAFAF7]">
      
      {/* 1. Hero Section */}
      <section className="relative overflow-hidden py-16 sm:py-24 lg:py-32 border-b border-stone-200/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="lg:grid lg:grid-cols-12 lg:gap-12 lg:items-center">
            
            {/* Written Hero Content */}
            <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
              <div className="inline-flex items-center space-x-2 px-3 py-1.5 bg-teal-50 text-teal-800 rounded-full border border-teal-100/60 w-fit">
                <Sparkles className="w-3.5 h-3.5 text-teal-600 animate-pulse" />
                <span className="text-[10px] font-mono font-bold uppercase tracking-widest">
                  Welcome to Your Sanctuary
                </span>
              </div>
              
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#222222] leading-tight tracking-tight">
                Your Guide to <span className="text-teal-800">Living</span> Your Best Life.
              </h1>
              
              <p className="text-base sm:text-lg text-stone-600 font-sans leading-relaxed max-w-xl">
                The Oasis is a thoughtful collection of quiet stories, strategic habits, and evidence-supported insights to nurture your biology, master your capital, and elevate your home.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-3 sm:space-y-0 sm:space-x-4 pt-4">
                <button
                  id="hero-cta-explore-btn"
                  onClick={handleScrollToCategories}
                  className="px-8 py-4 bg-teal-700 hover:bg-teal-800 text-white font-medium text-xs font-mono uppercase tracking-widest rounded-xl shadow-md transition-all flex items-center justify-center space-x-2 focus:outline-none focus:ring-2 focus:ring-teal-500 active:scale-[0.98] cursor-pointer"
                >
                  <span>Explore the Pillars</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <Link
                  id="hero-cta-featured-link"
                  to="/category/health-wellness"
                  className="px-8 py-4 bg-white hover:bg-stone-50 text-stone-900 border border-stone-200/80 font-medium text-xs font-mono uppercase tracking-widest rounded-xl text-center transition-colors focus:outline-none focus:ring-2 focus:ring-teal-700"
                >
                  Featured Insights
                </Link>
              </div>
            </div>

            {/* Quiet Graphic Imagery Column */}
            <div className="mt-12 lg:mt-0 lg:col-span-6">
              <div className="relative mx-auto max-w-lg lg:max-w-none">
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.8 }}
                  className="aspect-video sm:aspect-square bg-gradient-to-tr from-stone-200 to-teal-50 rounded-[2rem] overflow-hidden shadow-lg border border-white/40 group relative"
                >
                  <img
                    src="https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&q=80&w=1200"
                    alt="A majestic landscape of distant foggy mountains representing peaceful, calm spaces"
                    className="w-full h-full object-cover mix-blend-multiply opacity-90 transition-transform duration-700 group-hover:scale-102"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent flex items-end p-8">
                    <p className="font-serif text-white text-lg italic font-medium leading-normal max-w-sm">
                      "Peace is not the absence of storm, but the internal anchor of clarity within it."
                    </p>
                  </div>
                </motion.div>
                {/* Floating decor badge */}
                <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-2xl shadow-md border border-stone-100 flex items-center space-x-3 max-w-xs hidden sm:flex">
                  <div className="p-2 py-2.5 bg-teal-50 text-teal-800 rounded-xl">
                    <Leaf className="w-5 h-5" />
                  </div>
                  <div>
                    <h5 className="text-xs font-mono font-bold uppercase text-stone-800">Daily Restoration</h5>
                    <p className="text-[10px] text-stone-500 font-sans mt-0.5">Quiet articles engineered for steady cellular healing.</p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 2. Featured Categories Section (3 cards) */}
      <section id="explore-pillars-section" className="py-20 sm:py-28 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-mono font-bold uppercase tracking-widest text-teal-700">
            Life Frameworks
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-stone-900 mt-2">
            The Three Pillars of the Oasis
          </h2>
          <p className="text-base text-stone-600 font-sans mt-3 max-w-2xl mx-auto">
            We divide our educational and inspirational journal into three vital sectors of human agency. Select a pillar to begin your restoration.
          </p>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {categories.map((category) => (
            <motion.div key={category.id} variants={itemVariants}>
              <CategoryCard category={category} />
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* 3. Wellness Banner Section (The Three Pillars explanation) */}
      <section className="bg-teal-900 text-white py-20 border-y border-teal-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-12 lg:gap-12 items-center">
            <div className="lg:col-span-5 mb-12 lg:mb-0">
              <span className="text-xs font-mono uppercase tracking-widest text-emerald-400 font-bold">
                Philosophy of Living
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold mt-2 leading-tight">
                Restoring Order in a Hectic World
              </h2>
              <p className="text-stone-300 font-sans text-sm sm:text-base leading-relaxed mt-4">
                We believe that health, money, and family are not isolated subjects, but interdependent currents. When one sector falters, the entire ocean is disturbed. By taking intentional steps in each domain, we build robust pathways for living a lifetime of joy and fulfillment.
              </p>
              <div className="mt-8 flex items-center space-x-3 text-emerald-400">
                <Compass className="w-5 h-5 animate-spin" style={{ animationDuration: '8s' }} />
                <span className="text-stone-300 text-xs font-mono uppercase tracking-wider">
                  Aligned Living Architecture
                </span>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-8 text-stone-200">
              <div className="bg-teal-950/40 p-6 rounded-2xl border border-teal-800/40 hover:border-teal-700/60 transition-colors">
                <Heart className="w-8 h-8 text-emerald-400 mb-4" />
                <h4 className="font-serif text-lg font-bold text-white mb-2">Biological Health</h4>
                <p className="text-xs text-stone-300 leading-relaxed font-sans">
                  Treating physical body mechanics through nutrition, circadian sleep wind-down, and steady aerobic movement models.
                </p>
              </div>
              <div className="bg-teal-950/40 p-6 rounded-2xl border border-teal-800/40 hover:border-teal-700/60 transition-colors">
                <Gem className="w-8 h-8 text-amber-400 mb-4" />
                <h4 className="font-serif text-lg font-bold text-white mb-2">Financial Mindset</h4>
                <p className="text-xs text-stone-300 leading-relaxed font-sans">
                  Constructing systematic asset flows, debt retirement avalanche paths, and liquid emergency shielding tools.
                </p>
              </div>
              <div className="bg-teal-950/40 p-6 rounded-2xl border border-teal-800/40 hover:border-teal-700/60 transition-colors">
                <Users className="w-8 h-8 text-rose-400 mb-4" />
                <h4 className="font-serif text-lg font-bold text-white mb-2">Family Nurture</h4>
                <p className="text-xs text-stone-300 leading-relaxed font-sans">
                  Validating emotional intelligence in siblings, and constructing predictable family traditions and listening habits.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Featured Articles Section (6 cards) */}
      <section className="py-20 sm:py-28 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12">
          <div>
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-teal-700">
              Selected Journals
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-stone-900 mt-2">
              Featured Insights
            </h2>
            <p className="text-sm text-stone-600 font-sans mt-2">
              Deep, transformative essays carefully selected by internal editors.
            </p>
          </div>
          <Link
            id="view-all-featured-articles-link"
            to="/category/health-wellness"
            className="group flex items-center space-x-1 text-xs font-mono font-bold uppercase tracking-wider text-teal-800 hover:text-teal-900 transition-colors mt-4 md:mt-0 py-2 border-b border-teal-800/30"
          >
            <span>View All Articles</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredArticles.map((article) => (
            <div key={article.id}>
              <ArticleCard article={article} />
            </div>
          ))}
        </div>
      </section>

      {/* 5. Purely Inspirational Newsletter Copy Section (CRITICAL CONSTRAINT CHECK: NO interactive input forms, NO submit actions!) */}
      <section className="py-16 bg-[#FAFAF7] border-t border-stone-200/60 pb-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex p-3 bg-stone-100 rounded-full mb-6">
            <Compass className="w-6 h-6 text-teal-700 animate-pulse" />
          </div>
          <span className="block text-xs font-mono uppercase tracking-widest text-teal-700 font-bold mb-3">
            An Invitation to Quietude
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-stone-900 leading-tight">
            Nurture Your Growth Offline
          </h2>
          <p className="text-stone-600 font-sans text-sm sm:text-base leading-relaxed mt-4 max-w-2xl mx-auto">
            Our journal is designed to be experienced as a static physical companion. We intentionally protect this retreat from tracking scripts, interactive feeds, and data capture models.
          </p>
          <p className="text-stone-500 font-serif italic text-sm mt-4 max-w-xl mx-auto">
            "Sip your beverage. Put down the screen. Let the lessons of budget, breath, and bonds integrate into your morning walks. The path to quiet strength begins in the real world."
          </p>
          <div className="mt-8 flex justify-center space-x-1.5 text-[10px] uppercase font-mono tracking-widest text-stone-400">
            <span>the_Oasis Editorial Team</span>
            <span>•</span>
            <span>EST. 2026</span>
          </div>
        </div>
      </section>

    </div>
  );
}
