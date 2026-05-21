import React from 'react';
import { Briefcase, MoreHorizontal, Search, Filter, Plus } from 'lucide-react';

export default function CasesDashboard() {
  return (
    <div className="flex-1 h-screen overflow-y-auto bg-beige-50 p-8 lg:p-12 relative z-10 flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between mb-10">
        <div>
          <h1 className="font-serif text-3xl lg:text-4xl text-stone-900 mb-2">Smart Case Dashboard</h1>
          <p className="text-stone-500 text-base">Manage, track, and analyze all your legal cases.</p>
        </div>
        <button className="bg-stone-900 hover:bg-stone-800 text-white rounded-xl px-5 py-2.5 flex items-center justify-center gap-2 transition-colors shadow-sm">
          <Plus size={18} />
          <span className="font-medium text-sm">New Case</span>
        </button>
      </div>

      {/* Analytics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        {[
          { label: "Active Cases", value: "24", trend: "+3 this month" },
          { label: "Pending Hearings", value: "12", trend: "Next in 2 days" },
          { label: "Documents Analyzed", value: "847", trend: "14 hours saved" }
        ].map((stat, i) => (
          <div key={i} className="bg-white/80 backdrop-blur-md rounded-2xl p-6 border border-white shadow-sm">
            <p className="text-sm font-bold tracking-widest text-stone-400 uppercase mb-2">{stat.label}</p>
            <div className="flex items-end gap-3">
              <h2 className="text-4xl font-serif text-stone-900 leading-none">{stat.value}</h2>
              <span className="text-xs font-medium text-brand-600 mb-1">{stat.trend}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Table Area */}
      <div className="flex-1 bg-white/80 backdrop-blur-md rounded-2xl border border-white shadow-sm p-6 flex flex-col">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2 bg-stone-50 border border-stone-100 rounded-xl px-4 py-2 w-72">
            <Search size={16} className="text-stone-400" />
            <input 
              type="text" 
              placeholder="Search cases..." 
              className="bg-transparent outline-none text-sm w-full placeholder:text-stone-400"
            />
          </div>
          <button className="flex items-center gap-2 text-sm font-medium text-stone-600 hover:bg-stone-50 px-4 py-2 rounded-xl transition-colors border border-stone-200">
            <Filter size={16} /> Filter
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-stone-100 text-[11px] font-bold tracking-widest text-stone-400 uppercase">
                <th className="pb-3 px-2 font-medium">Case Name</th>
                <th className="pb-3 px-2 font-medium">Case ID</th>
                <th className="pb-3 px-2 font-medium">Status</th>
                <th className="pb-3 px-2 font-medium">Next Action</th>
                <th className="pb-3 px-2 font-medium">Last Updated</th>
                <th className="pb-3 px-2 font-medium"></th>
              </tr>
            </thead>
            <tbody>
              {[
                { name: "Singh vs. Sharma Property Dispute", id: "C-2024-0897", status: "Active", action: "Draft Injunction", date: "Today, 10:42 AM" },
                { name: "TechCorp M&A Due Diligence", id: "C-2024-0812", status: "Review", action: "Analyze Contracts", date: "Yesterday" },
                { name: "Estate of R.K. Gupta", id: "C-2023-1104", status: "Pending", action: "Wait for Hearing", date: "Oct 12, 2024" },
                { name: "GlobalTrade Breach of Contract", id: "C-2024-0442", status: "Active", action: "File Reply", date: "Oct 10, 2024" },
              ].map((row, i) => (
                <tr key={i} className="border-b border-stone-50 hover:bg-stone-50/50 transition-colors group cursor-pointer">
                  <td className="py-4 px-2">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-brand-50 text-brand-600 flex items-center justify-center">
                        <Briefcase size={14} />
                      </div>
                      <span className="text-sm font-medium text-stone-900 group-hover:text-brand-600 transition-colors">{row.name}</span>
                    </div>
                  </td>
                  <td className="py-4 px-2 text-xs text-stone-500 font-mono">{row.id}</td>
                  <td className="py-4 px-2">
                    <span className={`text-[10px] px-2.5 py-1 rounded-md font-bold uppercase tracking-wider ${
                      row.status === 'Active' ? 'bg-green-50 text-green-600' :
                      row.status === 'Review' ? 'bg-amber-50 text-amber-600' :
                      'bg-stone-100 text-stone-500'
                    }`}>
                      {row.status}
                    </span>
                  </td>
                  <td className="py-4 px-2 text-xs font-medium text-stone-700">{row.action}</td>
                  <td className="py-4 px-2 text-xs text-stone-400">{row.date}</td>
                  <td className="py-4 px-2 text-right">
                    <button className="text-stone-300 hover:text-stone-900 transition-colors">
                      <MoreHorizontal size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
