import React, { useState, useEffect, useRef } from 'react';
import { Zap, Code, Shield, Brain, Layers } from 'lucide-react';

interface SkillCategory {
  id: string;
  name: string;
  icon: React.ReactNode;
  level: number; // 0-100 for radar
  skills: string[];
  description: string;
}

export const SkillsPage: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('prog');
  const radarCanvasRef = useRef<HTMLCanvasElement>(null);

  const categories: SkillCategory[] = [
    {
      id: 'prog',
      name: 'Programming & Logic',
      icon: <Code size={16} className="text-purple-700" />,
      level: 90,
      skills: ['Python', 'Java', 'C', 'C++', 'DSA', 'OOPS'],
      description: 'Strong foundation in object-oriented programming, data structures, and algorithmic complexity.',
    },
    {
      id: 'web',
      name: 'Full Stack Web',
      icon: <Layers size={16} className="text-purple-700" />,
      level: 85,
      skills: ['HTML', 'CSS', 'JavaScript', 'React', 'Tailwind CSS', 'Node.js', 'Express.js', 'REST API'],
      description: 'Developing responsive UI wireframes, client interfaces, and robust server-side APIs.',
    },
    {
      id: 'db',
      name: 'Databases & Platforms',
      icon: <Zap size={16} className="text-purple-750" />,
      level: 80,
      skills: ['SQL (MySQL)', 'NoSQL (MongoDB, Firebase)', 'Git & GitHub', 'Postman', 'Excel'],
      description: 'Managing structured/unstructured query systems, data structures, and developer workflows.',
    },
    {
      id: 'ai',
      name: 'AI/ML & NLP',
      icon: <Brain size={16} className="text-purple-700" />,
      level: 85,
      skills: ['Python ML Libraries', 'OpenCV', 'NLP & Text Processing', 'Ollama (Local LLMs)', 'RAG Architecture'],
      description: 'Building offline intelligent assistants, retrieval-augmented generation, and computer vision.',
    },
    {
      id: 'cyber',
      name: 'Cybersecurity & Blockchain',
      icon: <Shield size={16} className="text-purple-700" />,
      level: 75,
      skills: ['Blockchain Systems', 'Cryptography', 'Data Confidentiality', 'Network Integrity', 'Secure Storage'],
      description: 'Integrating tamper-resistant storage networks, hash verifications, and cryptographic principles.',
    },
  ];

  // Draw interactive Skill Radar Chart on canvas
  useEffect(() => {
    const canvas = radarCanvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = (canvas.width = 240);
    const height = (canvas.height = 240);
    const centerX = width / 2;
    const centerY = height / 2;
    const radius = 80;
    const totalAxes = categories.length;

    ctx.clearRect(0, 0, width, height);

    // Draw concentric radar grids (dark purple/lavender grids)
    ctx.lineWidth = 1;
    for (let r = 1; r <= 4; r++) {
      const currentRadius = (radius / 4) * r;
      ctx.beginPath();
      ctx.strokeStyle = `rgba(120, 81, 169, ${0.08 * r})`;
      for (let i = 0; i < totalAxes; i++) {
        const angle = (i * 2 * Math.PI) / totalAxes - Math.PI / 2;
        const x = centerX + currentRadius * Math.cos(angle);
        const y = centerY + currentRadius * Math.sin(angle);
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.closePath();
      ctx.stroke();
    }

    // Draw axes lines
    ctx.strokeStyle = 'rgba(120, 81, 169, 0.12)';
    categories.forEach((_, idx) => {
      const angle = (idx * 2 * Math.PI) / totalAxes - Math.PI / 2;
      ctx.beginPath();
      ctx.moveTo(centerX, centerY);
      ctx.lineTo(centerX + radius * Math.cos(angle), centerY + radius * Math.sin(angle));
      ctx.stroke();
    });

    // Draw active category highlight polygon
    ctx.beginPath();
    categories.forEach((cat, idx) => {
      const angle = (idx * 2 * Math.PI) / totalAxes - Math.PI / 2;
      const multiplier = cat.id === activeCategory ? 1.05 : 1.0;
      const currentLevel = (cat.level / 100) * radius * multiplier;
      const x = centerX + currentLevel * Math.cos(angle);
      const y = centerY + currentLevel * Math.sin(angle);
      if (idx === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.closePath();
    ctx.fillStyle = 'rgba(120, 81, 169, 0.15)';
    ctx.fill();
    ctx.strokeStyle = '#7851A9';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Draw axis nodes (points)
    categories.forEach((cat, idx) => {
      const angle = (idx * 2 * Math.PI) / totalAxes - Math.PI / 2;
      const currentLevel = (cat.level / 100) * radius;
      const x = centerX + currentLevel * Math.cos(angle);
      const y = centerY + currentLevel * Math.sin(angle);

      ctx.beginPath();
      ctx.arc(x, y, 4, 0, 2 * Math.PI);
      ctx.fillStyle = cat.id === activeCategory ? '#D4AF37' : '#7851A9';
      ctx.fill();
      ctx.strokeStyle = '#FAF6EE';
      ctx.lineWidth = 1;
      ctx.stroke();

      // Add label abbreviations
      const labelRadius = radius + 22;
      const labelX = centerX + labelRadius * Math.cos(angle) - 15;
      const labelY = centerY + labelRadius * Math.sin(angle) + 4;
      ctx.fillStyle = cat.id === activeCategory ? '#7851A9' : '#5A5075';
      ctx.font = 'bold 9px Space Grotesk';
      const labelText = cat.name.split(' ')[0];
      ctx.fillText(labelText, labelX, labelY);
    });
  }, [activeCategory, activeCategory]);

  const activeData = categories.find((c) => c.id === activeCategory) || categories[0];

  return (
    <div className="w-full h-full flex flex-col justify-between p-6 md:p-10 relative overflow-hidden bg-gradient-to-br from-[#FCF9F2] via-[#FAF6EE] to-[#F5EFE0] select-none text-left text-[#1D1135]">
      {/* Background decoration */}
      <div className="absolute top-[20%] right-[10%] w-[350px] h-[350px] bg-purple-900/5 rounded-full blur-[90px] pointer-events-none" />

      {/* Page Header */}
      <div className="flex justify-between items-end border-b border-purple-500/15 pb-4 mb-6">
        <div>
          <span className="text-xs uppercase tracking-[0.25em] text-purple-700 font-semibold font-mono">02 // Capabilities</span>
          <h2 className="text-3xl md:text-4xl font-serif text-[#1D1135] font-semibold mt-1">Core Skills</h2>
        </div>
        <div className="text-[10px] tracking-widest uppercase bg-purple-100/80 border border-purple-250 text-purple-700 font-mono py-1 px-3 rounded-full">
          Tech Stack Index
        </div>
      </div>

      {/* Main Skill Content Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start flex-1 mb-6 overflow-y-auto pr-1">
        {/* Left Side: Skill Category Selection cards */}
        <div className="lg:col-span-7 flex flex-col gap-3.5 w-full">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`interactive-hover w-full text-left p-4 rounded-xl transition-all duration-300 flex items-center justify-between border ${
                activeCategory === cat.id
                  ? 'glass-premium border-purple-500/30 shadow-[0_0_15px_rgba(120,81,169,0.05)] scale-[1.01]'
                  : 'glass border-purple-200/30 hover:border-purple-500/20'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className={`p-2.5 rounded-lg ${activeCategory === cat.id ? 'bg-purple-100' : 'bg-purple-50/50'}`}>
                  {cat.icon}
                </div>
                <div>
                  <h4 className={`text-sm font-semibold transition-colors ${activeCategory === cat.id ? 'text-purple-750' : 'text-[#1D1135]'}`}>
                    {cat.name}
                  </h4>
                  <p className="text-gray-600 text-xs mt-0.5 line-clamp-1 max-w-[280px]">
                    {cat.description}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                {/* Level Tag */}
                <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-full ${
                  activeCategory === cat.id ? 'bg-purple-200/80 text-purple-800' : 'bg-purple-100/50 text-purple-700'
                }`}>
                  {cat.level}%
                </span>
              </div>
            </button>
          ))}
        </div>

        {/* Right Side: Skill Radar + SVG Blooming Flower representation */}
        <div className="lg:col-span-5 flex flex-col items-center gap-6 h-full justify-center w-full">
          {/* Radar Chart Visualizer */}
          <div className="glass p-4 rounded-2xl border border-purple-200/40 w-full flex flex-col items-center shadow-lg relative">
            <span className="text-[10px] uppercase font-mono tracking-widest text-gray-500 mb-2">Metrics Dashboard</span>
            <canvas ref={radarCanvasRef} className="w-[200px] h-[200px]" />
          </div>

          {/* Interactive Skill Growth Blooming Flower Card */}
          <div className="glass-premium p-5 rounded-2xl border border-purple-500/20 w-full relative overflow-hidden flex items-center gap-4">
            {/* Background petal floating glow */}
            <div className="absolute -top-10 -right-10 w-24 h-24 bg-purple-900/5 rounded-full blur-2xl" />
            
            {/* Blooming Flower SVG */}
            <div className="w-16 h-16 shrink-0 relative flex items-center justify-center">
              <svg className="w-14 h-14 animate-float-slower" viewBox="0 0 100 100">
                <defs>
                  <linearGradient id="pinkGrad" x1="0%" y1="100%" x2="0%" y2="0%">
                    <stop offset="0%" stopColor="#7851A9" stopOpacity="0.8" />
                    <stop offset="100%" stopColor="#E0B0FF" stopOpacity="0.9" />
                  </linearGradient>
                </defs>
                {/* Stem */}
                <path d="M50,95 Q50,60 50,45" stroke="#10B981" strokeWidth="3" fill="none" className="animate-bloom" />
                {/* Leaves */}
                <path d="M50,75 Q38,70 38,62" stroke="#10B981" strokeWidth="2.5" fill="none" className="animate-bloom" />
                <path d="M50,60 Q62,55 62,48" stroke="#10B981" strokeWidth="2.5" fill="none" className="animate-bloom" />
                
                {/* Flower Petals */}
                <path d="M50,45 C42,32 42,15 50,15 C58,15 58,32 50,45 Z" className="petal-path" style={{ opacity: 0.9, transform: 'scale(1)', transformOrigin: '50px 45px' }} />
                <path d="M50,45 C42,58 42,75 50,75 C58,75 58,58 50,45 Z" className="petal-path" style={{ opacity: 0.9, transform: 'scale(1)', transformOrigin: '50px 45px' }} />
                <path d="M50,45 C20,37 20,53 50,45 Z" className="petal-path" style={{ opacity: 0.9, transform: 'scale(1)', transformOrigin: '50px 45px' }} />
                <path d="M50,45 C80,37 80,53 50,45 Z" className="petal-path" style={{ opacity: 0.9, transform: 'scale(1)', transformOrigin: '50px 45px' }} />
                {/* Core */}
                <circle cx="50" cy="45" r="7" className="petal-center" fill="#FFD700" stroke="#7851A9" strokeWidth="1" />
              </svg>
            </div>

            {/* Selected Category Skill Details */}
            <div className="flex-1">
              <h5 className="text-purple-750 font-serif text-base font-semibold">{activeData.name}</h5>
              <div className="flex flex-wrap gap-1.5 mt-2">
                {activeData.skills.map((skill, idx) => (
                  <span
                    key={idx}
                    className="text-[10px] font-semibold bg-purple-100/85 border border-purple-250 text-purple-700 py-1 px-2.5 rounded-full"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Book Footer */}
      <div className="flex justify-between items-center text-[10px] text-gray-655 font-mono border-t border-purple-500/15 pt-4">
        <span>Portfolio // Skills Matrix</span>
        <span>Page 02</span>
      </div>
    </div>
  );
};
