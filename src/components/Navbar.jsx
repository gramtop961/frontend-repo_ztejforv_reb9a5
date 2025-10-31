import React from 'react';
import { Gift, Search, User } from 'lucide-react';

const Navbar = () => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 backdrop-blur supports-[backdrop-filter]:bg-white/50 bg-white/70 border-b border-white/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-2">
            <Gift className="h-6 w-6 text-indigo-600" aria-hidden="true" />
            <span className="text-lg font-semibold tracking-tight text-gray-900">Éclat Gifts</span>
          </div>
          <nav className="hidden md:flex items-center gap-8 text-sm text-gray-700">
            <a href="#collections" className="hover:text-gray-900 transition-colors">Collections</a>
            <a href="#about" className="hover:text-gray-900 transition-colors">About</a>
            <a href="#care" className="hover:text-gray-900 transition-colors">Care</a>
          </nav>
          <div className="flex items-center gap-3">
            <button aria-label="Search" className="p-2 rounded-full hover:bg-gray-100 text-gray-700">
              <Search className="h-5 w-5" />
            </button>
            <button aria-label="Account" className="p-2 rounded-full hover:bg-gray-100 text-gray-700">
              <User className="h-5 w-5" />
            </button>
            <a href="#cta" className="hidden sm:inline-flex items-center rounded-full bg-gray-900 text-white px-4 py-2 text-sm font-medium hover:bg-black transition-colors">
              Book a Gifting Consult
            </a>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
