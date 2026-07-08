'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Terminal, Mail } from 'lucide-react';
import { GithubLogo, LinkedinLogo } from 'phosphor-react';

const navItems = [
  { name: 'Projects', href: '#projects' },
  { name: 'Journey', href: '#journey' },
  { name: 'Skills', href: '#skills' },
  { name: 'Resume', href: '#resume' },
  { name: 'GitHub', href: '#github' },
  { name: 'LinkedIn', href: '#linkedin' },
  { name: 'Email', href: '#email' },
];

export const Navbar = () => {
  return (
    <motion.header 
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 z-40 bg-background/50 backdrop-blur-md border-b border-border-main"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2 text-primary font-heading font-bold text-xl tracking-tight">
          <Terminal className="w-5 h-5" />
          <span>DATA_PIPELINE</span>
        </div>

        <nav className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <Link 
              key={item.name} 
              href={item.href}
              className="text-sm font-medium text-muted hover:text-primary transition-colors relative group"
            >
              {item.name}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full" />
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <Link href="https://github.com" target="_blank" className="text-muted hover:text-primary transition-colors">
            <GithubLogo weight="fill" className="w-5 h-5" />
          </Link>
          <Link href="https://linkedin.com" target="_blank" className="text-muted hover:text-primary transition-colors">
            <LinkedinLogo weight="fill" className="w-5 h-5" />
          </Link>
          <Link href="mailto:contact@example.com" className="text-muted hover:text-primary transition-colors">
            <Mail className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </motion.header>
  );
};
