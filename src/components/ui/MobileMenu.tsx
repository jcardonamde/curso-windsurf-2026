'use client';

import { useState } from 'react';
import Link from 'next/link';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  if (!isOpen) return null;

  return (
    <div className="md:hidden">
      <div className="fixed inset-0 z-50 bg-black bg-opacity-50" onClick={onClose}>
        <div className="fixed right-0 top-0 h-full w-64 bg-white shadow-lg" onClick={(e) => e.stopPropagation()}>
          <div className="p-4">
            <div className="flex justify-between items-center mb-8">
              <span className="text-xl font-bold text-gray-900">Menu</span>
              <button
                onClick={onClose}
                className="p-2 rounded-md text-gray-600 hover:text-gray-900 hover:bg-gray-100"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            
            <nav className="space-y-2">
              <Link
                href="/"
                className="block px-3 py-2 rounded-md text-gray-900 hover:bg-gray-100 font-medium"
                onClick={onClose}
              >
                Home
              </Link>
              <Link
                href="/about"
                className="block px-3 py-2 rounded-md text-gray-500 hover:bg-gray-100 hover:text-gray-700 font-medium"
                onClick={onClose}
              >
                About
              </Link>
              <Link
                href="/blog"
                className="block px-3 py-2 rounded-md text-gray-500 hover:bg-gray-100 hover:text-gray-700 font-medium"
                onClick={onClose}
              >
                Blog
              </Link>
            </nav>
          </div>
        </div>
      </div>
    </div>
  );
}
