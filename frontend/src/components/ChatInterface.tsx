"use client";

import React, { useState } from 'react';
import { Scale, ChevronRight, Paperclip, Search, Send, ThumbsUp, ThumbsDown, Bookmark, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';

export default function ChatInterface() {
  const [query, setQuery] = useState("");

  return (
    <div className="flex-1 flex flex-col h-screen bg-beige-50 overflow-hidden relative">
      
      {/* Decorative Background */}
      <div className="absolute top-0 right-0 left-0 h-64 pointer-events-none overflow-hidden opacity-30 mix-blend-multiply">
         {/* Using a subtle abstract shape to represent the courthouse graphic from the reference */}
         <div className="absolute top-[-50%] left-[20%] w-[80%] h-full bg-gradient-to-b from-stone-200 to-transparent rounded-full blur-3xl" />
      </div>

      <div className="flex-1 overflow-y-auto no-scrollbar pt-8 px-8 lg:px-12 pb-28 relative z-10 flex flex-col items-center">
        
        <div className="w-full max-w-3xl flex flex-col h-full">
          {/* Header */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-8 flex-shrink-0"
          >
            <h1 className="font-serif text-3xl lg:text-4xl text-stone-900 mb-2">How can I help you today?</h1>
            <p className="text-stone-500 text-base lg:text-lg">Get clear legal insights and find the best way forward.</p>
          </motion.div>

          {/* Chat Container */}
          <div className="bg-white/80 backdrop-blur-xl border border-white rounded-[2rem] shadow-sm p-5 lg:p-6 flex-1 flex flex-col gap-5 relative overflow-y-auto no-scrollbar">
            
            {/* User Message */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="self-end max-w-[80%]"
            >
              <div className="bg-stone-50 border border-stone-100 rounded-2xl rounded-tr-sm p-5 text-stone-900 shadow-sm">
                <p className="text-sm font-medium leading-relaxed">What are my legal options in this property dispute case?</p>
                <p className="text-[10px] text-stone-400 text-right mt-3">10:30 AM</p>
              </div>
            </motion.div>

            {/* AI Response */}
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="self-start max-w-[90%] flex gap-4"
            >
              <div className="w-8 h-8 rounded-full bg-brand-600 text-white flex items-center justify-center flex-shrink-0 mt-1 shadow-sm">
                <Scale size={16} />
              </div>
              
              <div className="flex-1 flex flex-col gap-4 pt-1">
                {/* Status Indicator */}
                <div className="flex items-center gap-2 text-stone-500 bg-stone-50 border border-stone-200/50 rounded-full px-3 py-1.5 w-fit">
                  <CheckCircle2 size={14} className="text-green-500" />
                  <span className="text-[10px] font-medium">Analyzing your documents...</span>
                </div>

                <p className="text-sm text-stone-800 font-medium">Based on your case documents, here are the legal options available to you:</p>

                {/* Option Cards */}
                <div className="flex flex-col gap-3">
                  {[
                    { title: "File a Suit for Declaration and Permanent Injunction", desc: "To establish your ownership and prevent interference from the opposite party.", tag: "Sec 34, Specific Relief Act" },
                    { title: "Seek Possession through Civil Suit", desc: "If the opposite party is in illegal possession of the property.", tag: "Sec 38, Specific Relief Act" },
                    { title: "Police Complaint (if threat or forcible dispossession)", desc: "If there is a threat or force involved in the illegal occupation.", tag: "Sec 145, CrPC" }
                  ].map((option, i) => (
                    <motion.div 
                      whileHover={{ y: -2 }}
                      key={i} 
                      className="bg-white border border-stone-200/60 rounded-2xl p-4 flex items-center gap-4 hover:shadow-md hover:border-brand-200 transition-all cursor-pointer group"
                    >
                      <div className="bg-stone-50 p-2.5 rounded-xl text-brand-600">
                        <Scale size={18} />
                      </div>
                      <div className="flex-1">
                        <h4 className="text-sm font-semibold text-stone-900 mb-1">{option.title}</h4>
                        <p className="text-xs text-stone-500 mb-2 leading-relaxed">{option.desc}</p>
                        <span className="bg-brand-50 text-brand-700 text-[10px] px-2 py-0.5 rounded font-medium">{option.tag}</span>
                      </div>
                      <ChevronRight size={18} className="text-stone-300 group-hover:text-brand-600 transition-colors" />
                    </motion.div>
                  ))}
                </div>

                <p className="text-sm text-stone-800 font-medium mt-2">Would you like me to explain any of these in detail?</p>
                
                {/* Feedback actions */}
                <div className="flex items-center gap-3 mt-1 text-stone-400">
                  <button className="hover:text-stone-600 transition-colors"><ThumbsUp size={16} /></button>
                  <button className="hover:text-stone-600 transition-colors"><ThumbsDown size={16} /></button>
                  <button className="hover:text-stone-600 transition-colors ml-2"><Bookmark size={16} /></button>
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </div>

      {/* Input Area */}
      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-beige-50 via-beige-50 to-transparent pb-8 pt-12 px-8 lg:px-16 flex flex-col items-center z-20">
        <div className="w-full max-w-3xl">
          <div className="bg-white border border-stone-200/80 rounded-2xl p-2 shadow-[0_8px_30px_rgb(0,0,0,0.04)] flex flex-col gap-2 relative">
            <textarea 
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Ask a legal question..."
              className="w-full bg-transparent resize-none outline-none text-stone-900 placeholder:text-stone-400 p-3 text-sm min-h-[60px]"
            />
            <div className="flex items-center justify-between px-1 pb-1">
              <div className="flex items-center gap-2">
                <button className="flex items-center gap-1.5 text-xs font-medium text-stone-600 hover:text-stone-900 hover:bg-stone-50 px-3 py-1.5 rounded-lg transition-colors">
                  <Paperclip size={14} /> Attach Files
                </button>
                <button className="flex items-center gap-1.5 text-xs font-medium text-stone-600 hover:text-stone-900 hover:bg-stone-50 px-3 py-1.5 rounded-lg transition-colors">
                  <Search size={14} /> Deep Research
                </button>
              </div>
              <button className="bg-brand-500 hover:bg-brand-600 text-white p-2.5 rounded-xl transition-colors">
                <Send size={16} className="ml-0.5" />
              </button>
            </div>
          </div>
          
          <div className="text-center mt-4">
            <p className="text-[10px] text-stone-400">
              Lexora AI provides general legal information, not legal advice.<br/>
              Always consult a qualified lawyer for your specific case.
            </p>
          </div>
        </div>
      </div>

    </div>
  );
}
