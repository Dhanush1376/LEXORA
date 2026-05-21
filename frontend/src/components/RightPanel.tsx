import React from 'react';
import { ShieldCheck, FileText, CheckCircle2, ChevronRight, Bookmark, BookOpen, Plus } from 'lucide-react';

export default function RightPanel() {
  return (
    <aside className="w-[320px] lg:w-[340px] h-screen overflow-y-auto bg-beige-50 border-l border-stone-200/50 p-5 flex flex-col gap-5 no-scrollbar flex-shrink-0">
      
      {/* Top Header */}
      <div className="flex items-center justify-end gap-1.5 text-stone-600 mb-1">
        <ShieldCheck size={14} className="text-brand-600" />
        <span className="text-[10px] lg:text-xs font-medium">Your data is secure</span>
        <span className="text-[10px] text-stone-400 ml-1">End-to-end encrypted</span>
      </div>

      {/* Case Overview */}
      <div className="bg-white rounded-2xl p-5 shadow-sm border border-stone-200/50">
        <p className="text-[10px] font-bold tracking-widest text-stone-500 uppercase mb-3">Case Overview</p>
        <div className="flex items-start justify-between mb-2">
          <h3 className="font-serif text-lg text-stone-900 font-medium">Property Dispute Case</h3>
          <span className="bg-stone-100 text-stone-600 text-[10px] px-2 py-1 rounded-md font-medium">Active</span>
        </div>
        <p className="text-xs text-stone-500 mb-4">Case ID: C-2024-0897</p>
        <button className="text-xs font-medium text-stone-900 flex items-center justify-end w-full gap-1 hover:text-brand-600 transition-colors">
          View Details <ChevronRight size={14} />
        </button>
      </div>

      {/* Documents */}
      <div>
        <div className="flex items-center justify-between mb-3 px-1">
          <p className="text-[10px] font-bold tracking-widest text-stone-500 uppercase">Documents (5)</p>
          <button className="text-[10px] font-medium text-stone-900 hover:text-brand-600">View All</button>
        </div>
        <div className="flex flex-col gap-2">
          {[
            { name: "Sale Deed.pdf", size: "2.4 MB" },
            { name: "Mutation Record.pdf", size: "1.1 MB" },
            { name: "Notice from Opposite Party.pdf", size: "1.8 MB" }
          ].map((doc, i) => (
            <div key={i} className="bg-white rounded-xl p-3 flex items-center gap-3 border border-stone-200/50 shadow-sm group hover:border-stone-300 transition-colors">
              <div className="bg-stone-50 p-2 rounded-lg text-brand-600 group-hover:bg-brand-50 transition-colors">
                <FileText size={16} />
              </div>
              <div className="flex-1 overflow-hidden">
                <p className="text-sm font-medium text-stone-900 truncate">{doc.name}</p>
                <p className="text-[10px] text-stone-500">{doc.size} • Uploaded</p>
              </div>
              <CheckCircle2 size={16} className="text-green-500 flex-shrink-0" />
            </div>
          ))}
          
          <button className="w-full bg-transparent border border-dashed border-stone-300 hover:border-brand-500 hover:bg-white text-stone-600 hover:text-brand-600 rounded-xl py-3 flex items-center justify-center gap-2 text-xs font-medium transition-all mt-1">
            <Plus size={14} /> Upload More
          </button>
        </div>
      </div>

      {/* Relevant Laws */}
      <div className="mt-2">
        <div className="flex items-center justify-between mb-3 px-1">
          <p className="text-[10px] font-bold tracking-widest text-stone-500 uppercase">Relevant Laws</p>
          <button className="text-[10px] font-medium text-stone-900 hover:text-brand-600">View All</button>
        </div>
        <div className="flex flex-col gap-4 px-1">
          {[
            { title: "Article 300A", desc: "Right to Property" },
            { title: "Section 34, Specific Relief Act", desc: "Declaration" },
            { title: "Section 38, Specific Relief Act", desc: "Permanent Injunction" },
            { title: "Section 145, CrPC", desc: "Dispute Likely to Cause Breach of Peace" }
          ].map((law, i) => (
            <div key={i} className="flex items-start justify-between group">
              <div>
                <p className="text-xs font-medium text-stone-900 mb-0.5">{law.title}</p>
                <p className="text-[10px] text-stone-500">{law.desc}</p>
              </div>
              <button className="text-stone-300 hover:text-brand-600 transition-colors">
                <Bookmark size={14} />
              </button>
            </div>
          ))}
        </div>
        
        <button className="w-full bg-stone-200/50 hover:bg-stone-200 text-stone-900 rounded-xl py-3 flex items-center justify-center gap-2 text-xs font-medium transition-colors mt-6">
          <BookOpen size={14} /> Explore Legal Library
        </button>
      </div>
      
    </aside>
  );
}
