import { Link } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';

interface BreadcrumbItem {
  label: string;
  to?: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
}

export default function Breadcrumbs({ items }: BreadcrumbsProps) {
  return (
    <nav aria-label="Breadcrumb" className="py-3 px-4 sm:px-6 lg:px-8 border-b border-stone-200/60 bg-stone-50/50">
      <div className="max-w-7xl mx-auto flex items-center space-x-2 text-xs font-mono text-stone-500 uppercase tracking-wider">
        <Link
          id="breadcrumb-home-link"
          to="/"
          className="flex items-center hover:text-teal-700 transition-colors focus:outline-none focus:ring-1 focus:ring-teal-700 rounded-sm"
        >
          <Home className="w-3.5 h-3.5 mr-1" />
          <span>Home</span>
        </Link>
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <div key={index} className="flex items-center space-x-2">
              <ChevronRight className="w-3.5 h-3.5 text-stone-400" />
              {isLast || !item.to ? (
                <span className="text-stone-800 font-medium truncate max-w-[200px] sm:max-w-[400px]" aria-current="page">
                  {item.label}
                </span>
              ) : (
                <Link
                  id={`breadcrumb-link-${index}`}
                  to={item.to}
                  className="hover:text-teal-700 transition-colors focus:outline-none focus:ring-1 focus:ring-teal-700 rounded-sm"
                >
                  {item.label}
                </Link>
              )}
            </div>
          );
        })}
      </div>
    </nav>
  );
}
