"use client";

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  Scale, 
  MessageSquare, 
  Briefcase, 
  FileText, 
  BookOpen, 
  Gavel, 
  Bookmark, 
  Settings,
  ChevronRight,
  Plus
} from 'lucide-react';
import { cn } from '@/lib/utils';

const navItems = [
  { icon: MessageSquare, label: 'Chat', href: '/' },
  { icon: Briefcase, label: 'My Cases', href: '/cases' },
  { icon: FileText, label: 'Documents', href: '/documents' },
  { icon: BookOpen, label: 'Legal Library', href: '/library' },
  { icon: Gavel, label: 'Judgments', href: '/judgments' },
  { icon: Bookmark, label: 'Bookmarks', href: '/bookmarks' },
  { icon: Settings, label: 'Settings', href: '/settings' },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 lg:w-72 bg-beige-50 h-screen flex flex-col border-r border-stone-200/50 p-5 flex-shrink-0">
      {/* Logo */}
      <Link href="/" className="flex items-center gap-3 mb-8 hover:opacity-80 transition-opacity">
        <div className="text-brand-600">
          <Scale size={28} strokeWidth={1.5} />
        </div>
        <div className="flex flex-col">
          <span className="font-serif text-lg lg:text-xl font-medium tracking-wide text-stone-900 leading-none">LEXORA</span>
          <span className="text-[9px] lg:text-[10px] font-semibold text-stone-500 tracking-widest mt-1">AI LEGAL ASSISTANT</span>
        </div>
      </Link>

      {/* New Case Button */}
      <button className="w-full bg-[#B08968] hover:bg-[#9E7958] text-white rounded-xl py-3 flex items-center justify-center gap-2 transition-colors mb-6 shadow-sm">
        <Plus size={16} />
        <span className="font-medium text-sm">New Case</span>
      </button>

      {/* Navigation */}
      <nav className="flex-1 flex flex-col gap-1.5">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;
          return (
            <Link
              href={item.href}
              key={item.label}
              className={cn(
                "flex items-center gap-3.5 px-4 py-3 rounded-xl text-sm font-medium transition-all",
                isActive 
                  ? "bg-white text-stone-900 shadow-sm border border-stone-200/50" 
                  : "text-stone-500 hover:text-stone-900 hover:bg-stone-100/50"
              )}
            >
              <Icon size={18} strokeWidth={isActive ? 2 : 1.5} className={isActive ? "text-stone-900" : "text-stone-400"} />
              {item.label}
            </Link>
          );
        })}
      </nav>

      {/* Find a Lawyer Card */}
      <div className="bg-white rounded-2xl p-4 border border-stone-200/50 shadow-sm mb-4">
        <p className="text-sm font-medium text-stone-900 mb-1">Need a human expert?</p>
        <p className="text-xs text-stone-500 mb-3">Connect with verified lawyers</p>
        <button className="w-full bg-white border border-stone-200 hover:bg-stone-50 text-stone-900 text-xs font-medium rounded-lg py-2 flex items-center justify-between px-3 transition-colors">
          Find a Lawyer
          <ChevronRight size={14} className="text-stone-400" />
        </button>
      </div>

      {/* User Profile */}
      <div className="flex items-center gap-3 p-2 rounded-xl hover:bg-stone-100/50 transition-colors cursor-pointer border border-transparent">
        <div className="w-10 h-10 rounded-full bg-stone-200 flex items-center justify-center text-stone-600 font-medium text-sm">
          A
        </div>
        <div className="flex-1">
          <p className="text-sm font-medium text-stone-900 leading-tight">Arjun Singh</p>
          <p className="text-xs text-stone-500 mt-0.5">Free Plan</p>
        </div>
        <ChevronRight size={16} className="text-stone-400" />
      </div>
    </aside>
  );
}
