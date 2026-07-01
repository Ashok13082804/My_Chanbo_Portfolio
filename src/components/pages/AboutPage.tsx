import React from 'react';
import { Award, Compass, Heart, GraduationCap, MapPin } from 'lucide-react';

export const AboutPage: React.FC = () => {
  const education = [
    {
      degree: 'B.E. Computer Science and Engineering',
      school: 'SNS College of Technology, Coimbatore',
      period: '2025 – Present (II Year)',
      grade: 'Top Tier Performer',
    },
    {
      degree: 'Higher Secondary Education (HSE)',
      school: 'SVGV Matriculation Higher Secondary School, Coimbatore',
      period: '2024 – 2025',
      grade: 'Distinction Score',
    },
    {
      degree: 'Secondary School Leaving Certificate (SSLC)',
      school: 'Breeks All India Secondary School, Charing Cross, Ooty',
      period: '2022 – 2023',
      grade: 'Honors list',
    },
  ];

  const professionalSkills = [
    { name: 'Quick Learning', level: 95 },
    { name: 'English Communication', level: 100 },
    { name: 'Adaptability', level: 95 },
    { name: 'Time Management', level: 90 },
    { name: 'Critical Thinking', level: 92 },
  ];

  return (
    <div className="w-full h-full flex flex-col justify-between p-6 md:p-10 relative overflow-hidden bg-gradient-to-br from-[#FCF9F2] via-[#FAF6EE] to-[#F5EFE0] select-none text-left text-[#1D1135]">
      {/* Background radial glow */}
      <div className="absolute top-[10%] left-[20%] w-[40%] h-[40%] bg-purple-900/5 rounded-full blur-[80px] pointer-events-none" />

      {/* Page Header */}
      <div className="flex justify-between items-end border-b border-purple-500/15 pb-4 mb-6">
        <div>
          <span className="text-xs uppercase tracking-[0.25em] text-purple-700 font-semibold font-mono">01 // Profile</span>
          <h2 className="text-3xl md:text-4xl font-serif text-[#1D1135] font-semibold mt-1">About Me</h2>
        </div>
        <div className="flex items-center gap-1.5 text-xs text-purple-700 font-mono">
          <MapPin size={12} className="text-purple-600" />
          <span>Coimbatore, India</span>
        </div>
      </div>

      {/* Main Grid Content */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start flex-1 mb-6 overflow-y-auto pr-1">
        {/* Editorial Text Block & Timeline (Left) */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          {/* Magazine Columns Style Bio */}
          <div className="glass p-5 rounded-xl border border-purple-200/50 relative">
            <div className="absolute top-0 right-0 w-24 h-[1px] bg-gradient-to-r from-transparent to-purple-600" />
            <h3 className="text-xs uppercase tracking-[0.2em] text-purple-700 font-semibold mb-3 flex items-center gap-1.5">
              <Compass size={14} /> Mission Statement
            </h3>
            <p className="text-gray-700 text-sm leading-relaxed font-light first-letter:text-3xl first-letter:font-serif first-letter:float-left first-letter:mr-2 first-letter:text-purple-700 first-letter:font-bold">
              I am an energetic Computer Science student with a strong passion for developing secure, cutting-edge software applications. Blending a rigorous academic focus with a growth-oriented, athletic discipline, I strive to tackle complex technical challenges, quickly master new tools, and collaborate with teams to build digital products that make a real difference.
            </p>
          </div>

          {/* Education Timeline */}
          <div className="flex flex-col">
            <h3 className="text-xs uppercase tracking-[0.2em] text-purple-700 font-semibold mb-4 flex items-center gap-1.5">
              <GraduationCap size={15} /> Academic Roadmap
            </h3>
            <div className="space-y-4 border-l border-purple-500/20 pl-4 ml-2">
              {education.map((item, idx) => (
                <div key={idx} className="relative group">
                  {/* Timeline point with neon pulse */}
                  <span className="absolute -left-[21px] top-1.5 w-2.5 h-2.5 rounded-full bg-[#7851A9] border-2 border-[#FCF9F2] group-hover:bg-purple-800 group-hover:scale-125 transition-all duration-300 shadow-[0_0_8px_rgba(120,81,169,0.3)]" />
                  <div className="flex justify-between items-start gap-4">
                    <div>
                      <h4 className="text-[#1D1135] text-sm font-semibold group-hover:text-purple-700 transition-colors">
                        {item.degree}
                      </h4>
                      <p className="text-gray-655 text-xs mt-0.5">{item.school}</p>
                    </div>
                    <span className="text-[10px] bg-purple-100/80 border border-purple-250 text-purple-700 font-mono py-0.5 px-2.5 rounded-full whitespace-nowrap">
                      {item.period}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Dashboards and Stats (Right) */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          {/* Professional Skills Dashboard */}
          <div className="glass p-5 rounded-xl border border-purple-200/50">
            <h3 className="text-xs uppercase tracking-[0.2em] text-purple-700 font-semibold mb-4 flex items-center gap-1.5">
              <Award size={14} /> Efficiency Index
            </h3>
            
            <div className="space-y-4">
              {professionalSkills.map((skill, idx) => (
                <div key={idx} className="space-y-1.5">
                  <div className="flex justify-between text-xs font-semibold">
                    <span className="text-gray-700 uppercase tracking-wider">{skill.name}</span>
                    <span className="text-[#1D1135] font-mono">{skill.level}%</span>
                  </div>
                  {/* Sports Dashboard Performance Bar */}
                  <div className="w-full h-2 rounded bg-purple-100 overflow-hidden border border-purple-200 relative">
                    <div
                      className="h-full bg-gradient-to-r from-purple-500 via-purple-600 to-indigo-600 rounded-r"
                      style={{ width: `${skill.level}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Stats Grid */}
          <div className="grid grid-cols-2 gap-4">
            <div className="glass p-4 rounded-xl border border-purple-200/50 flex flex-col justify-center items-center text-center">
              <span className="text-3xl font-serif text-purple-750 font-bold mb-1">2nd Yr</span>
              <span className="text-[10px] uppercase tracking-wider text-purple-800">B.E. Student</span>
            </div>
            <div className="glass p-4 rounded-xl border border-purple-200/50 flex flex-col justify-center items-center text-center">
              <span className="text-3xl font-serif text-gold font-bold mb-1">6+</span>
              <span className="text-[10px] uppercase tracking-wider text-purple-800">Core Projects</span>
            </div>
          </div>

          {/* Interests & Languages */}
          <div className="glass p-4 rounded-xl border border-purple-200/50">
            <h3 className="text-xs uppercase tracking-[0.2em] text-purple-700 font-semibold mb-3 flex items-center gap-1.5">
              <Heart size={14} /> Spoken Languages
            </h3>
            <div className="flex flex-wrap gap-2">
              {['Tamil (Native)', 'English (Fluent - Speak & Write)', 'Hindi (Conversational)'].map((lang, idx) => (
                <span
                  key={idx}
                  className="text-xs bg-purple-100/80 border border-purple-250 text-purple-700 px-3 py-1.5 rounded-full"
                >
                  {lang}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Book Footer */}
      <div className="flex justify-between items-center text-[10px] text-gray-655 font-mono border-t border-purple-500/15 pt-4">
        <span>Portfolio // Biography</span>
        <span>Page 01</span>
      </div>
    </div>
  );
};
