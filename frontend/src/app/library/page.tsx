import React from 'react';
import { Search, Book, Bookmark, FileText, ChevronRight, Scale } from 'lucide-react';

export default function LegalLibrary() {
  return (
    <div className="flex-1 h-screen overflow-y-auto bg-beige-50 p-8 lg:p-12 relative z-10 flex flex-col">
      
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-serif text-3xl lg:text-4xl text-stone-900 mb-2">Legal Knowledge Hub</h1>
          <p className="text-stone-500 text-base">Search across indexed constitutions, penal codes, and case laws.</p>
        </div>
      </div>

      {/* Global Search */}
      <div className="bg-white/80 backdrop-blur-md rounded-2xl p-2 border border-white shadow-sm flex items-center mb-10">
        <div className="pl-4 pr-2 text-stone-400">
          <Search size={20} />
        </div>
        <input 
          type="text" 
          placeholder="Search by section, act name, or legal concept..." 
          className="bg-transparent flex-1 outline-none text-base p-3 placeholder:text-stone-400"
        />
        <button className="bg-stone-900 hover:bg-stone-800 text-white rounded-xl px-6 py-3 font-medium transition-colors">
          Search
        </button>
      </div>

      <div className="flex gap-8">
        
        {/* Main Content Area */}
        <div className="flex-1 flex flex-col gap-8">
          
          {/* Categories */}
          <div>
            <h3 className="text-sm font-bold tracking-widest text-stone-400 uppercase mb-4">Browse Categories</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                { title: "Constitutional Law", count: "1,204 Documents", icon: Book },
                { title: "Corporate & M&A", count: "3,412 Documents", icon: BriefcasePlaceholder },
                { title: "Property & Real Estate", count: "892 Documents", icon: Scale },
                { title: "Criminal Law", count: "5,190 Documents", icon: GavelPlaceholder },
              ].map((cat, i) => {
                const Icon = cat.icon;
                return (
                  <div key={i} className="bg-white rounded-2xl p-5 border border-stone-100 hover:border-stone-300 transition-colors cursor-pointer group flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl bg-stone-50 text-stone-600 flex items-center justify-center group-hover:bg-brand-50 group-hover:text-brand-600 transition-colors">
                        <Icon size={20} />
                      </div>
                      <div>
                        <h4 className="font-semibold text-stone-900">{cat.title}</h4>
                        <p className="text-xs text-stone-500 mt-1">{cat.count}</p>
                      </div>
                    </div>
                    <ChevronRight size={18} className="text-stone-300 group-hover:text-stone-600 transition-colors" />
                  </div>
                )
              })}
            </div>
          </div>

          {/* Recent Additions */}
          <div>
            <h3 className="text-sm font-bold tracking-widest text-stone-400 uppercase mb-4">Recently Updated</h3>
            <div className="flex flex-col gap-3">
              {[
                { title: "Bhartiya Nyaya Sanhita (BNS), 2023", type: "Penal Code", updated: "2 days ago" },
                { title: "Digital Personal Data Protection Act", type: "Act", updated: "1 week ago" },
                { title: "Supreme Court Guidelines on Mediation", type: "Judgment", updated: "2 weeks ago" }
              ].map((item, i) => (
                <div key={i} className="bg-white rounded-xl p-4 border border-stone-100 flex items-center justify-between hover:shadow-sm transition-shadow cursor-pointer">
                  <div className="flex items-center gap-4">
                    <FileText size={18} className="text-brand-500" />
                    <div>
                      <h4 className="text-sm font-medium text-stone-900">{item.title}</h4>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-[10px] bg-stone-100 text-stone-600 px-2 py-0.5 rounded uppercase font-bold tracking-wider">{item.type}</span>
                        <span className="text-xs text-stone-400">{item.updated}</span>
                      </div>
                    </div>
                  </div>
                  <button className="text-stone-300 hover:text-brand-600 transition-colors p-2">
                    <Bookmark size={18} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Sidebar for Bookmarks */}
        <div className="w-80 flex flex-col gap-6">
          <div className="bg-white rounded-2xl p-6 border border-stone-200/50 shadow-sm">
            <h3 className="text-sm font-bold tracking-widest text-stone-400 uppercase mb-4 flex items-center gap-2">
              <Bookmark size={14} /> Saved Citations
            </h3>
            <div className="flex flex-col gap-4">
              {[
                { title: "Article 21, Constitution", desc: "Protection of Life and Personal Liberty" },
                { title: "Section 138, NI Act", desc: "Dishonour of cheque for insufficiency of funds" },
                { title: "Order 39 Rule 1 & 2", desc: "Temporary Injunctions" }
              ].map((cite, i) => (
                <div key={i} className="group cursor-pointer">
                  <p className="text-xs font-semibold text-stone-900 group-hover:text-brand-600 transition-colors">{cite.title}</p>
                  <p className="text-[10px] text-stone-500 mt-1 leading-relaxed">{cite.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

// Temporary placeholders for missing icons in this file scope
const BriefcasePlaceholder = ({size}: any) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="14" x="2" y="7" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>;
const GavelPlaceholder = ({size}: any) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m14.5 12.5-8 8a2.119 2.119 0 1 1-3-3l8-8"/><path d="m16 16 6-6"/><path d="m8 8 6-6"/><path d="m9 7 8 8"/><path d="m21 11-8-8"/></svg>;
