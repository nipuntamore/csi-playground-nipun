'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Image from "next/image";
import { ThemeToggle } from './ThemeToggle';

const navLinks = [
  { name: 'Dashboard', href: '/dashboard' },
  { name: 'Prepare', href: '/prepare' },
  { name: 'compete', href:'/compete'},
  { name: 'About', href: '/about' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header style={{
      backgroundColor: "var(--nav-footer-bg)",
      borderColor: "var(--border-subtle)",
    }}
    className="sticky top-0 z-50 w-full bg-[#0B192C] shadow-lg shadow-black/40">
      <nav className="mx-auto flex max-w-7xl items-center gap-16 px-4 py-1 sm:px-6 lg:px-8">
        {/* Brand / Logo */}
        <Link href="/" className="text-xl font-bold tracking-tight text-gray-900">
            <Image
                src="/csi-pce-logo.svg"
                alt="App Logo"
                width={140}
                height={72}
                priority
            />
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex md:items-center md:gap-8">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm transition-colors ${
                  isActive
                    ? 'text-[#48BAA7] font-bold underline underline-offset-15  decoration-[2px] '
                    : 'text-gray-600 hover:text-[#CCD6F6]'
                }`}
              >
                {link.name}
              </Link>
            );
          })}
          
        </div>
        <div className='ml-auto flex items-center gap-6'>
            <ThemeToggle/>
            <button className="text-white-600 hover:text-[#CCD6F6]">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="8" r="4" />
                    <path d="M6 20a6 6 0 0 1 12 0" />
                </svg>
            </button>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="inline-flex items-center justify-center rounded-md p-2 text-gray-700 hover:bg-gray-100 md:hidden"
          aria-expanded={isOpen}
          aria-label="Toggle navigation"
        >
          <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            {isOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </nav>

      {/* Mobile Dropdown Menu */}
      {isOpen && (
        <div className="border-t border-gray-200 bg-white px-4 pb-4 pt-2 md:hidden">
          <div className="flex flex-col space-y-2">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className={`rounded-md px-3 py-2 text-base font-medium ${
                    isActive
                      ? 'bg-blue-50 text-blue-600'
                      : 'text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
}
