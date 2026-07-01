import React, { useState } from 'react';
import { BookOpen } from 'lucide-react';

interface Project {
  title: string;
  date: string;
  category: string; // 'ai' | 'cyber' | 'web' | 'hardware'
  problem: string;
  solution: string;
  features: string[];
  techStack: string[];
  github: string;
  live: string;
  accent: string;
}

export const ProjectsPage: React.FC = () => {
  const [filter, setFilter] = useState<string>('all');
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  const projects: Project[] = [
    {
      title: 'Offline Interview Assistant (RAG)',
      date: 'May 2026',
      category: 'ai',
      problem: 'Recruiters and students struggle with mock interviewing without expensive external API calls, resulting in lack of privacy and high operation costs.',
      solution: 'Architected a local Retrieval-Augmented Generation (RAG) system running offline. It parses mock questions, analyzes responses, and gives coding feedback with zero internet latency.',
      features: ['Contextual RAG index', 'No API costs', 'Offline LLM inference', 'Automatic question generator'],
      techStack: ['Python', 'Ollama', 'LangChain', 'ChromaDB', 'NLP'],
      github: 'https://github.com/chandhinichandhu03/offline-interview-assistant',
      live: '#',
      accent: 'text-[#7851A9]',
    },
    {
      title: 'Offline Dictionary using Ollama',
      date: 'March 2026',
      category: 'ai',
      problem: 'Generic dictionary tools lack deep contextual grammar hints or synonyms offline, leading to gaps in writing or language learning.',
      solution: 'Created an offline dictionary powered by a quantized local model running on Ollama, delivering detailed grammatical feedback and examples instantly without data connections.',
      features: ['Local LLM integration', 'Sub-second response time', 'Contextual semantic search', 'Synonym clusters'],
      techStack: ['Ollama', 'Python', 'React', 'Node.js', 'Tailwind CSS'],
      github: 'https://github.com/chandhinichandhu03/offline-dictionary-ollama',
      live: '#',
      accent: 'text-indigo-650',
    },
    {
      title: 'AI Language & Coding Assistant',
      date: 'Jan 2026',
      category: 'ai',
      problem: 'New coding learners lack real-time instruction and correction, leading to delays and frustration during self-guided tutorials.',
      solution: 'Built an interactive coding helper utilizing local NLP libraries to inspect syntax, provide logic explanations, and suggest corrections for code inputs.',
      features: ['Real-time syntax checking', 'Interactive coding prompt', 'Concept explanations', 'Multi-language grammar helpers'],
      techStack: ['Python', 'NLP', 'NLTK', 'RegEx', 'SQLite'],
      github: 'https://github.com/chandhinichandhu03/coding-nlp-assistant',
      live: '#',
      accent: 'text-purple-700',
    },
    {
      title: 'Secure Block Storage Network',
      date: 'Dec 2025',
      category: 'cyber',
      problem: 'Centralized servers are vulnerable to file leaks, host failures, and data manipulation by administrative users.',
      solution: 'Developed a decentralized cloud storage prototype using cryptographic hash functions and blockchain ledger contracts to ensure absolute file verification and data protection.',
      features: ['Tamper-evident verification', 'File shredding & encoding', 'Cryptographic block keys', 'Peer-to-peer distribution'],
      techStack: ['React', 'Node.js', 'Blockchain Ledger', 'Cryptography', 'Express.js'],
      github: 'https://github.com/chandhinichandhu03/secure-blockchain-storage',
      live: '#',
      accent: 'text-emerald-700',
    },
    {
      title: 'Space Mark (Satellite Object Detection)',
      date: 'Oct 2025',
      category: 'ai',
      problem: 'Locating specific buildings, tracks, or coordinates in large satellite datasets manually requires hundreds of man-hours.',
      solution: 'Implemented an object detection system using OpenCV and ML libraries to scan satellite feed imagery and highlight geographic zones with high confidence thresholds.',
      features: ['OpenCV image processing', 'Confidence threshold controls', 'Coordinates mapping', 'Batch dataset processor'],
      techStack: ['Python', 'OpenCV', 'Scikit-Learn', 'NumPy', 'Matplotlib'],
      github: 'https://github.com/chandhinichandhu03/space-mark-ai',
      live: '#',
      accent: 'text-amber-700',
    },
    {
      title: 'Smart Plant Watering System',
      date: 'Aug 2025',
      category: 'hardware',
      problem: 'Home gardening and crop irrigation are often inefficient, either leading to dry, dead plants or excessive water waste.',
      solution: 'Designed an IoT automated watering system reading moisture signals from soil sensors, sending power triggers to pumps to drip water only when below safety thresholds.',
      features: ['Hardware sensor feeds', 'Low-power standby loops', 'Live moisture calibration', 'Automated valve controls'],
      techStack: ['Arduino', 'Soil Sensors', 'Python Control Script', 'Serial communication'],
      github: 'https://github.com/chandhinichandhu03/smart-plant-watering',
      live: '#',
      accent: 'text-cyan-700',
    },
  ];

  const filteredProjects = filter === 'all'
    ? projects
    : projects.filter((p) => p.category === filter);

  return (
    <div className="w-full h-full flex flex-col justify-between p-6 md:p-10 relative overflow-hidden bg-gradient-to-br from-[#FCF9F2] via-[#FAF6EE] to-[#F5EFE0] select-none text-left text-[#1D1135]">
      {/* Background decor */}
      <div className="absolute top-[20%] left-[20%] w-[300px] h-[300px] bg-purple-900/5 rounded-full blur-[80px] pointer-events-none" />

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-purple-500/15 pb-4 mb-6 gap-4">
        <div>
          <span className="text-xs uppercase tracking-[0.25em] text-purple-700 font-semibold font-mono">03 // Showcase</span>
          <h2 className="text-3xl md:text-4xl font-serif text-[#1D1135] font-semibold mt-1">Key Projects</h2>
        </div>
        
        {/* Filters */}
        <div className="flex flex-wrap gap-1.5 bg-purple-100/50 p-1 rounded-lg border border-purple-250 text-xs">
          {[
            { id: 'all', label: 'All' },
            { id: 'ai', label: 'AI/ML' },
            { id: 'cyber', label: 'Cyber/Block' },
            { id: 'web', label: 'Web/Dev' },
            { id: 'hardware', label: 'IoT' },
          ].map((btn) => (
            <button
              key={btn.id}
              onClick={() => {
                setFilter(btn.id);
                setExpandedIndex(null);
              }}
              className={`interactive-hover px-3 py-1 rounded-md transition-all font-semibold ${
                filter === btn.id
                  ? 'bg-[#7851A9] text-white'
                  : 'text-[#3A3054] hover:text-[#7851A9]'
              }`}
            >
              {btn.label}
            </button>
          ))}
        </div>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 flex-1 mb-6 overflow-y-auto pr-1">
        {filteredProjects.map((proj, idx) => (
          <div
            key={idx}
            className="glass rounded-xl border border-purple-200/40 p-4 flex flex-col justify-between transition-all duration-300 hover:border-purple-500/30 hover:-translate-y-1 relative"
          >
            {/* Project Title Block */}
            <div className="space-y-1">
              <div className="flex justify-between items-center">
                <span className="text-[10px] font-mono text-purple-700 uppercase bg-purple-100/80 border border-purple-250 px-2 py-0.5 rounded-full">
                  {proj.date}
                </span>
                <span className="text-[10px] font-mono text-purple-650 uppercase tracking-widest font-semibold">
                  {proj.category.toUpperCase()}
                </span>
              </div>
              <h4 className="text-[#1D1135] text-base font-semibold font-serif mt-2 line-clamp-1">{proj.title}</h4>
            </div>

            {/* Content Display (Short description or Problem-Solution Toggle) */}
            <div className="my-3 text-xs leading-relaxed">
              {expandedIndex === idx ? (
                <div className="space-y-2 p-2.5 rounded bg-purple-50 border border-purple-200 text-gray-700">
                  <div>
                    <strong className="text-purple-750 font-medium">Problem:</strong> {proj.problem}
                  </div>
                  <div>
                    <strong className="text-indigo-650 font-medium">Solution:</strong> {proj.solution}
                  </div>
                </div>
              ) : (
                <p className="text-gray-600 line-clamp-2">{proj.solution}</p>
              )}
            </div>

            {/* Tech Badges & Actions */}
            <div className="space-y-3">
              <div className="flex flex-wrap gap-1">
                {proj.techStack.slice(0, 4).map((tech, i) => (
                  <span
                    key={i}
                    className="text-[9px] font-mono bg-purple-50 text-purple-750 px-2 py-0.5 rounded border border-purple-200"
                  >
                    {tech}
                  </span>
                ))}
                {proj.techStack.length > 4 && (
                  <span className="text-[9px] font-mono bg-purple-50 text-gray-500 px-2 py-0.5 rounded border border-purple-200">
                    +{proj.techStack.length - 4} more
                  </span>
                )}
              </div>

              <div className="flex items-center justify-between border-t border-purple-500/5 pt-3 mt-1">
                <button
                  onClick={() => setExpandedIndex(expandedIndex === idx ? null : idx)}
                  className="interactive-hover text-xs text-purple-700 hover:text-purple-900 flex items-center gap-1 font-semibold font-sans"
                >
                  <BookOpen size={13} />
                  {expandedIndex === idx ? 'Show Less' : 'Problem-Solution'}
                </button>

                <div className="flex items-center gap-3">
                  <a
                    href={proj.github}
                    target="_blank"
                    rel="noreferrer"
                    className="interactive-hover p-1.5 rounded-full bg-purple-50 border border-purple-200 text-purple-700 hover:text-indigo-650 hover:border-indigo-650/40 transition-all"
                    title="Source Code"
                  >
                    <svg className="w-[13px] h-[13px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                      <path d="M9 18c-4.51 2-5-2-7-2" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Book Footer */}
      <div className="flex justify-between items-center text-[10px] text-gray-655 font-mono border-t border-purple-500/15 pt-4">
        <span>Portfolio // Project Showroom</span>
        <span>Page 03</span>
      </div>
    </div>
  );
};
