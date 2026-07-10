'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Home, Briefcase, Crosshair, Trophy, Terminal as TerminalIcon, User, Mail, Medal, Play, Cpu, FileText, Book } from 'lucide-react';

export const Sidebar = () => {
  return (
    <motion.aside 
      initial={{ x: -300, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
      className="hidden lg:flex flex-col z-50 w-72 h-screen fixed top-2 left-0 bg-surface/30 backdrop-blur-md border-r border-border-main p-6 overflow-y-auto"
    >
      {/* Profile Section */}
      <div className="flex flex-col items-center mb-8 shrink-0">
        <div className="w-24 h-24 rounded-full border border-secondary/50 p-1 mb-4">
          <div className="w-full h-full rounded-full bg-surface overflow-hidden flex items-center justify-center relative shadow-[inset_0_0_20px_rgba(0,0,0,0.8)]">
            <User className="w-12 h-12 text-primary opacity-50" />
            <div className="absolute inset-0 bg-gradient-to-t from-secondary/20 to-transparent" />
          </div>
        </div>
        
        <h2 className="font-heading font-bold text-lg tracking-wide uppercase">
          <span className="text-text-main">PRIYAM</span> <span className="text-secondary">MAHARANA</span>
        </h2>
        <p className="text-sm text-muted">Software Engineer</p>
      </div>

      {/* Level & XP Section */}
      <div className="flex flex-col items-center mb-8 shrink-0 w-full px-4">
        <div className="flex items-center gap-2 mb-2">
          <Medal className="w-4 h-4 text-success" />
          <span className="text-text-main font-bold tracking-widest text-sm">LVL 1</span>
        </div>
        
        <div className="h-1.5 w-full bg-card rounded-full overflow-hidden border border-border-main mb-2">
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: '30%' }}
            transition={{ duration: 1.5, delay: 0.5, ease: "easeOut" }}
            className="h-full bg-gradient-to-r from-success/50 to-success shadow-[0_0_10px_rgba(34,197,94,0.8)]"
          />
        </div>
        <div className="text-[12px] text-text-main font-terminal w-full text-center mb-4">
          30 / <span className="text-muted">100 XP</span>
        </div>
        

      </div>

      <div className="w-full h-px bg-border-main/50 mb-6 shrink-0" />

      {/* Navigation Section */}
      <nav className="space-y-2 shrink-0">
        <NavItem icon={<Home />} label="LOBBY" active />

        <NavItem icon={<Briefcase />} label="PROJECTS" />
        <NavItem icon={<Cpu />} label="SKILLS" />
        <NavItem icon={<FileText />} label="RESUME VAULT" />

        <NavItem icon={<TerminalIcon />} label="TERMINAL" />
        <NavItem icon={<Mail />} label="CONTACT" />
      </nav>

      <div className="w-full h-px bg-border-main/50 mt-2 shrink-0" />

      {/* Social Links */}
      <div className="mt-auto mb-8 pt-8 flex items-center justify-center gap-6 shrink-0">
        <a href="https://github.com/PriyamMaharana" target="_blank" rel="noopener noreferrer" className="text-muted hover:text-text-main hover:scale-110 transition-all">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
            <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.02c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A4.8 4.8 0 0 0 8 18v4"></path>
          </svg>
        </a>
        <a href="https://www.linkedin.com/in/priyammaharana/" target="_blank" rel="noopener noreferrer" className="text-muted hover:text-secondary hover:scale-110 transition-all">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
            <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
            <rect width="4" height="12" x="2" y="9"></rect>
            <circle cx="4" cy="4" r="2"></circle>
          </svg>
        </a>
        <a href="mailto:contact@priyammaharana.com" className="text-muted hover:text-primary hover:scale-110 transition-all">
          <Mail className="w-5 h-5" />
        </a>
      </div>

    </motion.aside>
  );
};

const NavItem = ({ icon, label, active = false }: { icon: React.ReactNode, label: string, active?: boolean }) => {
  return (
    <button className={`w-full flex items-center gap-5 px-4 py-3 rounded-lg text-sm font-medium tracking-wider transition-all duration-200 ${
      active 
        ? 'bg-secondary/20 text-secondary border border-secondary/20 shadow-[inset_0_0_10px_rgba(59,130,246,0.1)]' 
        : 'text-text-main hover:bg-surface/50 border border-transparent'
    }`}>
      {React.isValidElement<{className?: string, strokeWidth?: number}>(icon) ? React.cloneElement(icon, { className: 'w-5 h-5', strokeWidth: 1.5 }) : icon}
      <span>{label}</span>
    </button>
  );
};
