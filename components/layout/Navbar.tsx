'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, Phone, Mountain } from 'lucide-react';
import { cn } from '@/lib/utils';
import { contactInfo } from '@/lib/northernHimalayas';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Accommodation', path: '/accommodations' },
    { name: 'Activities', path: '/activities' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Contact', path: '/contact' },
  ];

  const underlineCls = (active: boolean) =>
    cn(
      'absolute inset-x-0 bottom-[-6px] h-0.5 bg-green-600 transition-transform duration-300 origin-left',
      active ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
    );

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-500',
        scrolled || !isHome
          ? 'glass py-3 shadow-sm backdrop-blur-md bg-white/85 text-gray-900'
          : 'bg-transparent py-5 text-white'
      )}
    >
      <div className="container mx-auto px-4 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="group flex items-center gap-2">
          <div className="relative">
            <Mountain
              size={32}
              className="text-green-600 transition-colors group-hover:text-green-700"
            />
            <div className="absolute inset-0 scale-0 rounded-full bg-green-500/20 blur-md transition-transform duration-500 group-hover:scale-150" />
          </div>
          <span
            className={cn(
              "text-xl md:text-2xl font-bold font-display tracking-tight transition-colors",
              scrolled || !isHome ? "text-gray-900" : "text-white"
            )}
          >
            The Offbeat Himalayas
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center space-x-6 xl:space-x-8">
          {navLinks.map(({ name, path }) => {
            const active = pathname === path || (path === '/accommodations' && pathname === '/accommodation');
            return (
              <Link
                key={path}
                href={path}
                className={cn(
                  "group relative text-xs xl:text-sm font-medium transition-colors",
                  active
                    ? "text-green-700 font-semibold"
                    : scrolled || !isHome
                      ? "text-gray-700 hover:text-green-700"
                      : "text-white/90 hover:text-white"
                )}
              >
                {name}
                <span className={underlineCls(active)} />
              </Link>
            );
          })}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden lg:flex items-center gap-3 xl:gap-4">
          <a
            href={`tel:${contactInfo.phone.replace(/\s/g, '')}`}
            className={cn(
              "hidden xl:flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full transition-colors",
              scrolled || !isHome
                ? "text-gray-700 hover:text-green-700 bg-gray-100"
                : "text-white/90 hover:text-white bg-white/10 backdrop-blur-xs"
            )}
          >
            <Phone size={14} className="text-green-600" />
            <span>{contactInfo.phone}</span>
          </a>

          <Link
            href="/booking"
            className="px-4 xl:px-5 py-2.5 bg-green-700 hover:bg-green-800 text-white rounded-md text-xs font-semibold shadow-md transition-all duration-300 hover:shadow-lg hover:scale-105"
          >
            Book Now
          </Link>
        </div>

        {/* Mobile Hamburger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className={cn(
            "lg:hidden p-2 rounded-lg transition min-w-[44px] min-h-[44px] flex items-center justify-center",
            scrolled || !isHome ? "text-gray-900" : "text-white"
          )}
          aria-label="Toggle Menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div className="lg:hidden bg-white text-gray-900 border-b border-gray-200 px-6 py-5 shadow-2xl space-y-3 animate-in slide-in-from-top-2 duration-200 max-h-[calc(100vh-5rem)] overflow-y-auto">
          {navLinks.map(({ name, path }) => (
            <Link
              key={path}
              href={path}
              onClick={() => setMenuOpen(false)}
              className="block text-sm font-semibold text-gray-800 hover:text-green-700 py-3 border-b border-gray-100 min-h-[44px] flex items-center"
            >
              {name}
            </Link>
          ))}
          <div className="pt-2 flex flex-col gap-2.5">
            <a
              href={`tel:${contactInfo.phone.replace(/\s/g, '')}`}
              className="flex items-center justify-center gap-2 py-3 text-xs font-semibold text-gray-700 bg-gray-100 rounded-md min-h-[44px]"
            >
              <Phone size={14} className="text-green-600" />
              <span>{contactInfo.phone}</span>
            </a>
            <Link
              href="/booking"
              onClick={() => setMenuOpen(false)}
              className="text-center py-3.5 bg-green-700 hover:bg-green-800 text-white font-bold rounded-md text-xs tracking-wider uppercase shadow-md min-h-[44px] flex items-center justify-center"
            >
              Book Now
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
