'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { Database, Zap, Clock, Globe, Home, Menu, X } from 'lucide-react';

import { cn } from '@/shared/lib/cn';
import { DataSubmissionModal } from '@/features/data-submission-modal';

const navigationItems = [
  {
    title: 'Главная',
    href: '/',
    icon: Home,
  },
  {
    title: 'CSR',
    href: '/posts-csr',
    icon: Globe,
  },
  {
    title: 'SSR',
    href: '/posts-ssr',
    icon: Database,
  },
  {
    title: 'SSG',
    href: '/posts-ssg',
    icon: Zap,
  },
  {
    title: 'ISR',
    href: '/posts-isr',
    icon: Clock,
  },
];

export function Header() {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="bg-white/90 backdrop-blur-sm border-b border-slate-200/50 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <Link href="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-blue-800 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">N</span>
              </div>
              <span className="text-xl font-bold text-slate-800">Next.js Test</span>
            </Link>
          </div>

          <nav className="hidden md:flex items-center space-x-1">
            {navigationItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "flex items-center space-x-2 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200",
                    isActive
                      ? "bg-blue-100 text-blue-800"
                      : "text-slate-600 hover:text-slate-800 hover:bg-slate-100"
                  )}
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.title}</span>
                </Link>
              );
            })}
            
            <div className="ml-2">
              <DataSubmissionModal compact />
            </div>
          </nav>

          <div className="md:hidden flex items-center space-x-2">
            <DataSubmissionModal compact />
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 rounded-lg text-slate-600 hover:text-slate-800 hover:bg-slate-100"
            >
              {isMobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div className="md:hidden border-t border-slate-200/50 bg-white/95 backdrop-blur-sm">
          <div className="px-4 py-2 space-y-1">
            {navigationItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={cn(
                    "flex items-center space-x-3 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200",
                    isActive
                      ? "bg-blue-100 text-blue-800"
                      : "text-slate-600 hover:text-slate-800 hover:bg-slate-100"
                  )}
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.title}</span>
                </Link>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
}
