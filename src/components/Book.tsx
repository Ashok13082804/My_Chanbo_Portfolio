import React, { useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { CoverPage } from './pages/CoverPage';
import { AboutPage } from './pages/AboutPage';
import { SkillsPage } from './pages/SkillsPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { ExperiencePage } from './pages/ExperiencePage';
import { ContactPage } from './pages/ContactPage';

export const Book: React.FC = () => {
  const [spreadIndex, setSpreadIndex] = useState<number>(0);
  const totalSpreads = 5; // 0: Closed Cover, 1: TOC / About, 2: Skills / Projects, 3: Experience / Contact, 4: Back Cover / End

  const openBook = () => setSpreadIndex(1);
  const downloadResume = () => {
    window.open('/resume.pdf', '_blank');
  };

  const nextPage = () => {
    if (spreadIndex < totalSpreads - 1) {
      setSpreadIndex((prev) => prev + 1);
    }
  };

  const prevPage = () => {
    if (spreadIndex > 0) {
      setSpreadIndex((prev) => prev - 1);
    }
  };

  const goToSpread = (index: number) => {
    setSpreadIndex(index);
  };

  // Sheet configuration:
  // Sheet 0: Front = Cover Page, Back = Table of Contents
  // Sheet 1: Front = About Page, Back = Skills Page
  // Sheet 2: Front = Projects Page, Back = Experience Page
  // Sheet 3: Front = Contact Page, Back = Back Cover

  // Z-index calculation for sheets
  const getSheetStyle = (sheetIdx: number) => {
    const isFlipped = sheetIdx < spreadIndex;
    
    // Z-index layering:
    // Flipped sheets stack upwards (0, 1, 2) on the left
    // Unflipped sheets stack downwards (3, 2, 1) on the right
    let zIndex = isFlipped ? sheetIdx : totalSpreads - 1 - sheetIdx;

    return {
      transform: isFlipped ? 'rotateY(-180deg)' : 'rotateY(0deg)',
      zIndex: zIndex,
    };
  };

  return (
    <div className="w-full h-full flex flex-col items-center justify-center relative min-h-screen py-10 px-4 md:px-12 select-none">
      
      {/* Sidebar Bookmarks (Visible when book is open) */}
      {spreadIndex > 0 && spreadIndex < totalSpreads - 1 && (
        <div className="fixed left-4 top-1/2 -translate-y-1/2 flex flex-col gap-2 z-50">
          {[
            { label: 'Cover', idx: 0 },
            { label: 'About', idx: 1 },
            { label: 'Skills', idx: 2 },
            { label: 'Projects', idx: 2 },
            { label: 'Exp', idx: 3 },
            { label: 'Contact', idx: 3 },
          ].map((tab, i) => (
            <button
              key={i}
              onClick={() => goToSpread(tab.idx)}
              className={`interactive-hover text-[10px] font-mono tracking-widest uppercase py-2 px-3 rounded-r-lg border-y border-r border-purple-500/20 text-left bg-purple-950/40 backdrop-blur-md transition-all duration-300 w-24 hover:w-28 hover:text-cyan-400 ${
                spreadIndex === tab.idx ? 'text-cyan-400 border-r-cyan-400 bg-purple-900/40 w-28' : 'text-gray-400'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      )}

      <div className="w-full max-w-[1200px] h-[78vh] min-h-[580px] max-h-[820px] book-wrapper relative shadow-2xl">
        <div className="w-full h-full book-container duration-1000" style={{ transform: spreadIndex === 0 ? 'translateX(-25%)' : spreadIndex === totalSpreads - 1 ? 'translateX(25%)' : 'translateX(0)' }}>
          
          {/* SHEET 0 */}
          <div className="book-sheet" style={getSheetStyle(0)}>
            {/* Front: Cover */}
            <div className="book-page book-page-front">
              <CoverPage onOpenBook={openBook} onDownloadResume={downloadResume} />
            </div>
            
            {/* Back: Table of Contents */}
            <div className="book-page book-page-back text-left p-6 md:p-10 justify-between text-[#1D1135]">
              {/* Spine shadow left */}
              <div className="absolute right-0 top-0 bottom-0 w-8 spine-shadow-left pointer-events-none z-10" />
              
              <div className="space-y-6">
                <div>
                  <span className="text-[10px] uppercase font-mono tracking-widest text-purple-700 font-semibold">Directory</span>
                  <h3 className="text-3xl font-serif text-[#1D1135] font-semibold mt-1">Table of Contents</h3>
                </div>

                <div className="space-y-4 max-w-md">
                  {[
                    { label: '01. About & Background', detail: 'Academic journey and core efficiency metrics', idx: 1 },
                    { label: '02. Technology Stack', detail: 'Technical expertise categories & skill radar', idx: 2 },
                    { label: '03. Project Showroom', detail: 'Offline LLMs, blockchain, RAG, and IoT systems', idx: 2 },
                    { label: '04. Timeline & scorecard', detail: 'UI/UX internship and sports metrics scorecard', idx: 3 },
                    { label: '05. AI Assistant & Contact', detail: 'Availability check, local chatbot support', idx: 3 },
                  ].map((item, idx) => (
                    <button
                      key={idx}
                      onClick={() => goToSpread(item.idx)}
                      className="interactive-hover w-full text-left p-3 rounded-lg bg-purple-50 border border-purple-200 hover:border-purple-500/40 transition-all flex justify-between items-center group"
                    >
                      <div>
                        <h4 className="text-[#1D1135] text-sm font-semibold group-hover:text-purple-700 transition-colors">
                          {item.label}
                        </h4>
                        <p className="text-gray-600 text-[10px] mt-0.5">{item.detail}</p>
                      </div>
                      <ArrowRight size={14} className="text-purple-650 group-hover:text-purple-800 transition-colors group-hover:translate-x-1" />
                    </button>
                  ))}
                </div>
              </div>

              {/* Book footer */}
              <div className="flex justify-between items-center text-[10px] text-gray-655 font-mono border-t border-purple-500/15 pt-4">
                <span>Portfolio // Table of Contents</span>
                <span>TOC</span>
              </div>
            </div>
          </div>

          {/* SHEET 1 */}
          <div className="book-sheet" style={getSheetStyle(1)}>
            {/* Front: About Me */}
            <div className="book-page book-page-front">
              {/* Spine shadow right */}
              <div className="absolute left-0 top-0 bottom-0 w-8 spine-shadow-right pointer-events-none z-10" />
              <AboutPage />
            </div>
            {/* Back: Skills */}
            <div className="book-page book-page-back">
              {/* Spine shadow left */}
              <div className="absolute right-0 top-0 bottom-0 w-8 spine-shadow-left pointer-events-none z-10" />
              <SkillsPage />
            </div>
          </div>

          {/* SHEET 2 */}
          <div className="book-sheet" style={getSheetStyle(2)}>
            {/* Front: Projects */}
            <div className="book-page book-page-front">
              {/* Spine shadow right */}
              <div className="absolute left-0 top-0 bottom-0 w-8 spine-shadow-right pointer-events-none z-10" />
              <ProjectsPage />
            </div>
            {/* Back: Experience */}
            <div className="book-page book-page-back">
              {/* Spine shadow left */}
              <div className="absolute right-0 top-0 bottom-0 w-8 spine-shadow-left pointer-events-none z-10" />
              <ExperiencePage />
            </div>
          </div>

          {/* SHEET 3 */}
          <div className="book-sheet" style={getSheetStyle(3)}>
            {/* Front: Contact */}
            <div className="book-page book-page-front">
              {/* Spine shadow right */}
              <div className="absolute left-0 top-0 bottom-0 w-8 spine-shadow-right pointer-events-none z-10" />
              <ContactPage />
            </div>
            
            {/* Back: Back Cover */}
            <div className="book-page book-page-back justify-between p-8 text-center items-center text-[#1D1135]">
              {/* Spine shadow left */}
              <div className="absolute right-0 top-0 bottom-0 w-8 spine-shadow-left pointer-events-none z-10" />
              
              <div className="w-full border-b border-purple-900/10 pb-4 flex justify-between items-center text-[10px] tracking-[0.25em] text-purple-700/60 font-mono">
                <span>SYSTEM DISPATCHED</span>
                <span>VOL. 2026 // COMPLETED</span>
              </div>

              {/* Back cover gold symbol & details */}
              <div className="space-y-4 my-auto select-none flex flex-col items-center">
                <div className="w-20 h-20 rounded-full border border-purple-400 flex items-center justify-center overflow-hidden relative animate-float-slower mb-3">
                  <img src="/profile.jpg" alt="Chandhini S" className="w-full h-full object-cover" />
                </div>
                <h3 className="text-2xl font-serif text-[#1D1135] font-semibold tracking-wide">CHANDHINI S</h3>
                <p className="text-gray-700 text-xs tracking-widest uppercase">Computer Science Engineer</p>
                <div className="flex items-center gap-1.5 justify-center text-[10px] text-purple-700/60 font-mono pt-4 max-w-xs">
                  <span>Coimbatore // Tamil Nadu // India</span>
                </div>
                {/* Social links added to Back Cover */}
                <div className="flex items-center gap-3 mt-4">
                  <a
                    href="https://github.com/chandhinichandhu03"
                    target="_blank"
                    rel="noreferrer"
                    className="interactive-hover px-4 py-2 rounded-lg bg-purple-50 border border-purple-200 hover:border-purple-500 text-purple-700 hover:text-purple-900 text-[10px] font-mono flex items-center gap-2 transition-all hover:scale-105"
                    title="Visit GitHub"
                  >
                    <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                      <path d="M9 18c-4.51 2-5-2-7-2" />
                    </svg>
                    GitHub
                  </a>
                  <a
                    href="https://linkedin.com/in/chandhini-s-cse"
                    target="_blank"
                    rel="noreferrer"
                    className="interactive-hover px-4 py-2 rounded-lg bg-purple-50 border border-purple-200 hover:border-purple-500 text-purple-700 hover:text-purple-900 text-[10px] font-mono flex items-center gap-2 transition-all hover:scale-105"
                    title="Visit LinkedIn"
                  >
                    <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                      <rect x="2" y="9" width="4" height="12" />
                      <circle cx="4" cy="4" r="2" />
                    </svg>
                    LinkedIn
                  </a>
                </div>
              </div>

              <div className="w-full border-t border-purple-500/15 pt-4 flex flex-col md:flex-row justify-center text-[9px] text-gray-655 font-mono text-center">
                <span>© {new Date().getFullYear()} Chandhini S. All rights reserved.</span>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Book Controls & Navigation (Next/Prev Buttons) */}
      <div className="flex items-center gap-6 mt-8 z-30">
        <button
          onClick={prevPage}
          disabled={spreadIndex === 0}
          className={`interactive-hover p-3 rounded-full border text-white transition-all flex items-center justify-center ${
            spreadIndex === 0
              ? 'border-white/5 text-gray-600 cursor-not-allowed bg-white/1'
              : 'border-purple-500/20 hover:border-cyan-400/50 bg-purple-950/20 hover:bg-purple-900/40 active:scale-95'
          }`}
          title="Previous Page"
        >
          <ArrowLeft size={18} />
        </button>

        {/* Dynamic page dots */}
        <div className="flex items-center gap-2">
          {Array.from({ length: totalSpreads }).map((_, idx) => (
            <button
              key={idx}
              onClick={() => goToSpread(idx)}
              className={`interactive-hover w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                spreadIndex === idx
                  ? 'bg-cyan-400 w-6 shadow-[0_0_8px_#00FFFF]'
                  : 'bg-purple-900/60 hover:bg-purple-700'
              }`}
              title={`Go to page spread ${idx}`}
            />
          ))}
        </div>

        <button
          onClick={nextPage}
          disabled={spreadIndex === totalSpreads - 1}
          className={`interactive-hover p-3 rounded-full border text-white transition-all flex items-center justify-center ${
            spreadIndex === totalSpreads - 1
              ? 'border-white/5 text-gray-600 cursor-not-allowed bg-white/1'
              : 'border-purple-500/20 hover:border-cyan-400/50 bg-purple-950/20 hover:bg-purple-900/40 active:scale-95'
          }`}
          title="Next Page"
        >
          <ArrowRight size={18} />
        </button>
      </div>

    </div>
  );
};
