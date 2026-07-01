import React from 'react';
import { Calendar, Briefcase, Award, Trophy, Star } from 'lucide-react';
import confetti from 'canvas-confetti';

export const ExperiencePage: React.FC = () => {
  const experiences = [
    {
      role: 'UI/UX Design Internship',
      company: 'Remote Project Work',
      period: 'March 2026',
      icon: <Briefcase size={15} className="text-purple-700" />,
      details: [
        'Designed 15+ interactive wireframes and high-fidelity mockups for web & mobile views.',
        'Established cohesive design systems, UI components, typography scales, and user flows.',
        'Refined user journeys and accessibility structures, improving navigation consistency.',
      ],
    },
    {
      role: 'Generative AI Mastermind Workshop',
      company: 'Intopz, Bangalore',
      period: 'June 2026',
      icon: <Award size={15} className="text-purple-700" />,
      details: [
        'Explored foundational LLM prompt engineering, fine-tuning structures, and weights concepts.',
        'Acquired hands-on experience building custom context retrievers (RAG) and offline models.',
        'Designed autonomous developer logic assistants running on local system structures.',
      ],
    },
  ];

  const scorecardMetrics = [
    { label: 'Wireframes Created', value: '15+', icon: <Star size={16} className="text-purple-700" /> },
    { label: 'Offline AI Systems', value: '100%', icon: <Trophy size={16} className="text-gold" /> },
    { label: 'ATS Resume Score', value: '94%', icon: <Award size={16} className="text-purple-700" /> },
    { label: 'Academic Standing', value: 'Rank A', icon: <Star size={16} className="text-rose-700" /> },
  ];

  const handleConfetti = () => {
    // Elegant fireworks burst
    const duration = 1.5 * 1000;
    const end = Date.now() + duration;

    const frame = () => {
      confetti({
        particleCount: 3,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ['#00FFFF', '#E0B0FF', '#7851A9'],
      });
      confetti({
        particleCount: 3,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ['#00FFFF', '#E0B0FF', '#7851A9'],
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    };
    frame();
  };

  return (
    <div className="w-full h-full flex flex-col justify-between p-6 md:p-10 relative overflow-hidden bg-gradient-to-br from-[#FCF9F2] via-[#FAF6EE] to-[#F5EFE0] select-none text-left text-[#1D1135]">
      {/* Background decoration */}
      <div className="absolute bottom-[10%] right-[20%] w-[250px] h-[250px] bg-purple-900/5 rounded-full blur-[80px] pointer-events-none" />

      {/* Header */}
      <div className="flex justify-between items-end border-b border-purple-500/15 pb-4 mb-6">
        <div>
          <span className="text-xs uppercase tracking-[0.25em] text-purple-700 font-semibold font-mono">04 // Achievements</span>
          <h2 className="text-3xl md:text-4xl font-serif text-[#1D1135] font-semibold mt-1">Timeline & Scorecard</h2>
        </div>
        <div className="text-[10px] tracking-widest uppercase bg-purple-100/80 border border-purple-250 text-purple-700 font-mono py-1 px-3 rounded-full">
          Track Record
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start flex-1 mb-6 overflow-y-auto pr-1">
        {/* Experience Timeline (Left) */}
        <div className="lg:col-span-7 space-y-5">
          <h3 className="text-xs uppercase tracking-[0.2em] text-purple-700 font-semibold mb-3 flex items-center gap-1.5">
            <Calendar size={14} /> Milestones & Internships
          </h3>

          <div className="space-y-6 border-l border-purple-200 pl-4 ml-2">
            {experiences.map((exp, idx) => (
              <div key={idx} className="relative group">
                {/* Custom dot icon */}
                <span className="absolute -left-[24px] top-1 w-4 h-4 rounded-full bg-[#FAF6EE] border border-purple-300 flex items-center justify-center group-hover:border-purple-650 group-hover:scale-110 transition-all duration-300">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#7851A9]" />
                </span>

                <div className="space-y-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h4 className="text-[#1D1135] text-sm font-semibold group-hover:text-purple-700 transition-colors">
                      {exp.role}
                    </h4>
                    <span className="text-[9px] font-mono bg-purple-100 border border-purple-250 text-purple-700 py-0.5 px-2 rounded-full font-semibold">
                      {exp.period}
                    </span>
                  </div>
                  <p className="text-gray-600 text-xs">{exp.company}</p>
                  
                  <ul className="list-disc list-inside text-gray-700 text-xs mt-2.5 space-y-1.5 pl-1 font-light leading-relaxed">
                    {exp.details.map((detail, dIdx) => (
                      <li key={dIdx} className="marker:text-purple-500">
                        {detail}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Gamified Sports Scorecard Dashboard (Right) */}
        <div className="lg:col-span-5 flex flex-col gap-5 justify-center">
          <div className="glass-premium p-5 rounded-2xl border border-purple-200/50 flex flex-col text-center relative overflow-hidden">
            {/* Pulsing indicator */}
            <div className="absolute top-2 right-2 flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-purple-650 animate-pulse" />
              <span className="text-[8px] font-mono text-purple-700 uppercase tracking-widest font-semibold">Live Stats</span>
            </div>

            <h3 className="text-xs uppercase tracking-[0.2em] text-purple-700 font-semibold mb-4 text-left flex items-center gap-1.5">
              <Trophy size={14} /> Sports Scorecard
            </h3>

            {/* Scorecard grid */}
            <div className="grid grid-cols-2 gap-3 mb-4">
              {scorecardMetrics.map((metric, idx) => (
                <div
                  key={idx}
                  className="glass rounded-xl border border-purple-200/50 p-3 flex flex-col items-center justify-center hover:border-purple-500/40 transition-all duration-300"
                >
                  <div className="p-1.5 rounded bg-purple-100/50 mb-1.5">
                    {metric.icon}
                  </div>
                  <span className="text-xl font-serif text-[#1D1135] font-bold">{metric.value}</span>
                  <span className="text-[8px] uppercase tracking-wider text-gray-500 mt-0.5">
                    {metric.label}
                  </span>
                </div>
              ))}
            </div>

            {/* Interactive Celebration Button */}
            <button
              onClick={handleConfetti}
              className="interactive-hover px-4 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-semibold text-xs flex items-center justify-center gap-2 transition-all hover:scale-[1.02] shadow-[0_0_15px_rgba(120,81,169,0.08)]"
            >
              Celebrate Achievements! 🎉
            </button>
          </div>

          {/* Quick statement details */}
          <div className="glass p-4 rounded-xl border border-purple-200/50 text-xs text-gray-600 leading-relaxed font-light">
            <strong>Discipline & Determination:</strong> I apply athletic focus to software development. Consistent sprints, milestone checks, and time-boxing enable fast prototyping and bug resolution.
          </div>
        </div>
      </div>

      {/* Book Footer */}
      <div className="flex justify-between items-center text-[10px] text-gray-655 font-mono border-t border-purple-500/15 pt-4">
        <span>Portfolio // Experiences</span>
        <span>Page 04</span>
      </div>
    </div>
  );
};
