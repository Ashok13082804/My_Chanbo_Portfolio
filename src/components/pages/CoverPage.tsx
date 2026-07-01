import React, { useState, useEffect } from 'react';
import { Mail, ArrowRight, FileText } from 'lucide-react';

interface CoverPageProps {
  onOpenBook: () => void;
  onDownloadResume: () => void;
}

export const CoverPage: React.FC<CoverPageProps> = ({ onOpenBook, onDownloadResume }) => {
  const titles = [
    'AI/ML Engineer',
    'Full Stack Developer',
    'Cloud Engineer',
    'Cybersecurity Engineer',
    'Software Developer',
    'UI/UX Designer',
  ];

  const [titleIndex, setTitleIndex] = useState(0);
  const [typedText, setTypedText] = useState('');
  const fullIntro = 'Crafting intelligent, secure, and highly performant solutions at the intersection of AI, blockchain, and robust backend engineering.';

  // Rotating Title
  useEffect(() => {
    const titleInterval = setInterval(() => {
      setTitleIndex((prev) => (prev + 1) % titles.length);
    }, 2800);
    return () => clearInterval(titleInterval);
  }, []);

  // Intro Typing Effect
  useEffect(() => {
    let index = 0;
    const typingInterval = setInterval(() => {
      setTypedText(fullIntro.substring(0, index));
      index++;
      if (index > fullIntro.length) {
        clearInterval(typingInterval);
      }
    }, 30);
    return () => clearInterval(typingInterval);
  }, []);

  return (
    <div className="w-full h-full flex flex-col justify-between p-8 md:p-12 relative overflow-hidden select-none bg-gradient-to-br from-[#FCF9F2] via-[#FAF6EE] to-[#F5EFE0] text-[#1D1135]">
      {/* Background Decorative Floral and Sports Glows */}
      <div className="absolute top-[-20%] right-[-20%] w-[60%] h-[60%] rounded-full bg-purple-200/25 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-cyan-200/20 blur-[100px] pointer-events-none" />

      {/* Top Banner (Sports Grid Line + Floral Border Concept) */}
      <div className="w-full flex justify-between items-center z-10 border-b border-purple-900/10 pb-4">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-cyan-600 animate-pulse" />
          <span className="text-xs uppercase tracking-[0.25em] text-[#1D1135] font-semibold">System Ready</span>
        </div>
        <div className="text-[10px] tracking-[0.3em] uppercase text-purple-800/50">Portfolio // Vol. 2026</div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col justify-between my-4 z-10 gap-6">
        {/* Pinned Title Section at the top (Full Width) */}
        <div className="text-left w-full border-l-4 border-[#7851A9] pl-4 py-1">
          <span className="text-xs uppercase tracking-[0.3em] text-[#7851A9] font-bold mb-1 block">Computer Science Engineer</span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif text-[#1D1135] font-bold leading-none tracking-tight">
            CHANDHINI S
          </h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center flex-1">
          {/* Profile Details (Left) */}
          <div className="lg:col-span-7 flex flex-col justify-center text-left">
            
            {/* Rotating Title Element with Sports Neon Glow */}
            <div className="h-10 flex items-center mb-6">
              <span className="text-xl md:text-2xl font-sans text-[#7851A9] font-medium tracking-wide flex items-center gap-2">
                <span className="text-purple-600">&gt;</span>
                <span className="inline-block relative py-1 px-3 rounded bg-purple-100 border border-purple-300 shadow-[0_0_15px_rgba(120,81,169,0.08)]">
                  {titles[titleIndex]}
                </span>
              </span>
            </div>

            {/* Intro Text Block (Typing) */}
            <p className="text-[#3A3054] text-sm md:text-base leading-relaxed max-w-lg mb-8 font-light min-h-[4.5rem]">
              {typedText}
              <span className="w-1.5 h-4 bg-[#7851A9] inline-block ml-1 animate-pulse" />
            </p>

            {/* Buttons Row */}
            <div className="flex flex-wrap gap-4 mb-8">
              <button
                onClick={onOpenBook}
                className="interactive-hover px-6 py-3 rounded-full bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-medium text-sm flex items-center gap-2 shadow-lg shadow-purple-900/15 transition-all hover:scale-105"
              >
                Explore Portfolio <ArrowRight size={16} />
              </button>
              <button
                onClick={onDownloadResume}
                className="interactive-hover px-6 py-3 rounded-full bg-purple-50 hover:bg-purple-100/80 border border-purple-200 text-[#1D1135] font-medium text-sm flex items-center gap-2 transition-all hover:scale-105"
              >
                Download Resume <FileText size={16} />
              </button>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-5">
              <a
                href="https://github.com/chandhinichandhu03"
                target="_blank"
                rel="noreferrer"
                className="interactive-hover p-2.5 rounded-full bg-purple-100/50 border border-purple-300 text-purple-700 hover:text-indigo-650 hover:border-indigo-650/40 transition-all hover:scale-110"
                title="GitHub"
              >
                <svg className="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                  <path d="M9 18c-4.51 2-5-2-7-2" />
                </svg>
              </a>
              <a
                href="https://linkedin.com/in/chandhini-s-cse"
                target="_blank"
                rel="noreferrer"
                className="interactive-hover p-2.5 rounded-full bg-purple-100/50 border border-purple-300 text-purple-700 hover:text-indigo-650 hover:border-indigo-650/40 transition-all hover:scale-110"
                title="LinkedIn"
              >
                <svg className="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect x="2" y="9" width="4" height="12" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
              </a>
              <a
                href="mailto:chandhinichandhu03@gmail.com"
                className="interactive-hover p-2.5 rounded-full bg-purple-100/50 border border-purple-300 text-purple-700 hover:text-indigo-650 hover:border-indigo-650/40 transition-all hover:scale-110"
                title="Email"
              >
                <Mail size={18} />
              </a>
            </div>
          </div>

          {/* Profile Picture (Right) - Framed inside Nike-style bold lines + Floral ornament */}
          <div className="lg:col-span-5 flex justify-center items-center relative">
            <div className="w-[280px] h-[340px] md:w-[320px] md:h-[390px] relative select-none">
              {/* Outer Sports Track Neon Border */}
              <div className="absolute inset-[-8px] rounded-2xl border-2 border-cyan-400/30 animate-pulse pointer-events-none" />
              {/* Inner Decorative Floral Gold Corners */}
              <div className="absolute top-2 left-2 w-6 h-6 border-t-2 border-l-2 border-gold pointer-events-none" />
              <div className="absolute top-2 right-2 w-6 h-6 border-t-2 border-r-2 border-gold pointer-events-none" />
              <div className="absolute bottom-2 left-2 w-6 h-6 border-b-2 border-l-2 border-gold pointer-events-none" />
              <div className="absolute bottom-2 right-2 w-6 h-6 border-b-2 border-r-2 border-gold pointer-events-none" />

              {/* Main Image Container */}
              <div className="w-full h-full rounded-xl overflow-hidden border border-purple-500/20 bg-purple-950/20 shadow-2xl relative">
                <img
                  src="/profile.jpg"
                  alt="Chandhini S Portrait"
                  className="w-full h-full object-cover object-center filter saturate-[0.9] hover:saturate-[1.1] transition-all duration-700"
                  onError={(e) => {
                    // Fallback to decorative SVG illustration
                    e.currentTarget.style.display = 'none';
                    const fallback = document.getElementById('cover-fallback-svg');
                    if (fallback) fallback.style.display = 'block';
                  }}
                />
                
                {/* Fallback Graphic */}
                <div
                  id="cover-fallback-svg"
                  className="hidden w-full h-full bg-gradient-to-br from-deep-violet to-[#0A0612] p-8"
                >
                  <div className="w-full h-full flex flex-col justify-center items-center border border-purple-500/10 rounded-lg relative">
                    <svg className="w-24 h-24 text-purple-400 mb-4 animate-float-slower" viewBox="0 0 100 100" fill="none">
                      {/* Stylized Floral Core */}
                      <circle cx="50" cy="50" r="10" fill="rgba(120, 81, 169, 0.4)" stroke="#7851A9" strokeWidth="2" />
                      {/* Tech Circuits extending out */}
                      <path d="M50 10 V40 M50 60 V90 M10 50 H40 M60 50 H90" stroke="#00FFFF" strokeWidth="1" strokeDasharray="3 3" />
                      {/* Petals */}
                      <path d="M50 35 C42 40 42 50 50 50 C58 50 58 40 50 35 Z" fill="rgba(224, 176, 255, 0.3)" stroke="#E0B0FF" />
                      <path d="M50 65 C42 60 42 50 50 50 C58 50 58 60 50 65 Z" fill="rgba(224, 176, 255, 0.3)" stroke="#E0B0FF" />
                      <path d="M35 50 C40 42 50 42 50 50 C50 58 40 58 35 50 Z" fill="rgba(224, 176, 255, 0.3)" stroke="#E0B0FF" />
                      <path d="M65 50 C60 42 50 42 50 50 C50 58 60 58 65 50 Z" fill="rgba(224, 176, 255, 0.3)" stroke="#E0B0FF" />
                    </svg>
                    <span className="text-xs tracking-[0.2em] uppercase text-purple-300 font-medium">Chandhini S</span>
                    <span className="text-[10px] text-gray-500 mt-1">Computer Science Student</span>
                  </div>
                </div>

                {/* Status indicator on image */}
                <div className="absolute bottom-4 left-4 right-4 glass py-2 px-3 rounded-lg flex items-center justify-between border border-white/5">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    <span className="text-[10px] text-gray-300 uppercase tracking-widest font-semibold">Active Developer</span>
                  </div>
                  <div className="text-[10px] text-cyan-400 font-mono">Lvl. 2</div>
                </div>
              </div>

              {/* Float decor elements */}
              <div className="absolute -top-4 -right-4 w-12 h-12 bg-gradient-to-br from-gold to-orange-500 rounded-full blur-[2px] opacity-20 animate-float-faster" />
              <div className="absolute -bottom-6 -left-6 w-16 h-16 bg-cyan-500 rounded-full blur-[30px] opacity-25" />
            </div>
          </div>
        </div>
      </div>

      <div className="w-full border-t border-purple-500/5 pt-2" />
    </div>
  );
};
