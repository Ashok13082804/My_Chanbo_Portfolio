import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, Download, Bot, User, CheckCircle } from 'lucide-react';

export const ContactPage: React.FC = () => {
  // Contact Form State
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSent, setIsSent] = useState(false);

  // Chatbot State
  const [chatMessages, setChatMessages] = useState<Array<{ sender: 'user' | 'bot'; text: string }>>([
    { sender: 'bot', text: "Hi! I am Chandhini's AI Assistant. Ask me about her skills, RAG project, blockchain, or internship!" },
  ]);
  const [userInput, setUserInput] = useState('');

  // Handle Form Submit
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    setIsSent(true);
    setTimeout(() => {
      setIsSent(false);
      setFormData({ name: '', email: '', message: '' });
    }, 3000);
  };

  // Handle Chatbot Reply
  const handleChatSend = () => {
    if (!userInput.trim()) return;

    const userText = userInput.trim();
    const newMessages: Array<{ sender: 'user' | 'bot'; text: string }> = [...chatMessages, { sender: 'user', text: userText }];
    setChatMessages(newMessages);
    setUserInput('');

    // Predefined replies mapping
    let botReply = '';
    const query = userText.toLowerCase();

    if (query.includes('skill') || query.includes('language') || query.includes('tech') || query.includes('code') || query.includes('know')) {
      botReply = "Chandhini S is proficient in Python, Java, C, and C++. In web dev, she builds with React, Tailwind CSS, Node.js, and Express. She also works with databases (SQL & NoSQL) and AI tools like OpenCV and Ollama.";
    } else if (query.includes('rag') || query.includes('interview') || query.includes('assistant') || query.includes('ollama') || query.includes('nlp')) {
      botReply = "Her signature projects include an Offline Interview Assistant using RAG (Retrieval-Augmented Generation) & local Llama models with Ollama, and an AI Language & Coding Learning Assistant using NLP.";
    } else if (query.includes('blockchain') || query.includes('secure') || query.includes('cyber') || query.includes('storage')) {
      botReply = "She developed a Secure Block Storage System using Blockchain and Cryptography, featuring file shredding, decentralized validation, and tamper-resistant block key verification.";
    } else if (query.includes('intern') || query.includes('work') || query.includes('experience') || query.includes('ui')) {
      botReply = "She completed a UI/UX Design Internship in March 2026, where she designed 15+ interactive wireframes/prototypes and established a cohesive style system.";
    } else if (query.includes('education') || query.includes('college') || query.includes('degree') || query.includes('sns')) {
      botReply = "Chandhini is pursuing her B.E. in Computer Science and Engineering at SNS College of Technology, Coimbatore (2025-2029). She is currently in her 2nd Year (II Year).";
    } else if (query.includes('download') || query.includes('resume') || query.includes('pdf') || query.includes('cv')) {
      botReply = "You can download her full ATS-optimized PDF resume using the 'Download PDF' button in the Resume Showcase on the right page!";
    } else if (query.includes('contact') || query.includes('email') || query.includes('phone') || query.includes('reach')) {
      botReply = "You can email her at chandhinichandhu03@gmail.com or call her at +91 9655736442. You can also send a message via the form on the left!";
    } else {
      botReply = "Interesting question! Chandhini is a 2nd year BE Computer Science student with expertise in local AI models, web frameworks, and UI/UX design. You can review her projects (RAG Assistant, Blockchain Storage) or download her resume.";
    }

    setTimeout(() => {
      setChatMessages((prev) => [...prev, { sender: 'bot' as const, text: botReply }]);
    }, 550);
  };

  return (
    <div className="w-full h-full flex flex-col justify-between p-6 md:p-10 relative overflow-hidden bg-gradient-to-br from-[#FCF9F2] via-[#FAF6EE] to-[#F5EFE0] select-none text-left text-[#1D1135]">
      {/* Background radial glow */}
      <div className="absolute top-[10%] right-[20%] w-[350px] h-[350px] bg-purple-950/5 rounded-full blur-[100px] pointer-events-none" />

      {/* Header */}
      <div className="flex justify-between items-end border-b border-purple-500/15 pb-4 mb-6">
        <div>
          <span className="text-xs uppercase tracking-[0.25em] text-purple-700 font-semibold font-mono">05 // Connection</span>
          <h2 className="text-3xl md:text-4xl font-serif text-[#1D1135] font-semibold mt-1">Get In Touch</h2>
        </div>
        <div className="flex items-center gap-1.5 text-xs text-emerald-700 font-mono font-semibold">
          <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse" />
          <span>Available for Summer Internships 2026</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start flex-1 mb-6 overflow-y-auto pr-1">
        {/* Left Side: Contact Form & Info */}
        <div className="lg:col-span-6 space-y-5">
          <div className="space-y-3.5">
            <div className="flex items-center gap-3.5 text-sm text-gray-800">
              <div className="p-2.5 rounded bg-purple-100 border border-purple-200 text-purple-700">
                <Mail size={15} />
              </div>
              <div>
                <p className="text-[10px] text-purple-700/60 uppercase tracking-widest font-semibold">Email Address</p>
                <a href="mailto:chandhinichandhu03@gmail.com" className="hover:text-purple-900 font-medium transition-colors">
                  chandhinichandhu03@gmail.com
                </a>
              </div>
            </div>

            <div className="flex items-center gap-3.5 text-sm text-gray-800">
              <div className="p-2.5 rounded bg-purple-100 border border-purple-200 text-purple-700">
                <Phone size={15} />
              </div>
              <div>
                <p className="text-[10px] text-purple-700/60 uppercase tracking-widest font-semibold">Phone Number</p>
                <a href="tel:+919655736442" className="hover:text-purple-900 font-medium transition-colors">
                  +91 9655736442
                </a>
              </div>
            </div>

            <div className="flex items-center gap-3.5 text-sm text-gray-800">
              <div className="p-2.5 rounded bg-purple-100 border border-purple-200 text-purple-700">
                <MapPin size={15} />
              </div>
              <div>
                <p className="text-[10px] text-purple-700/60 uppercase tracking-widest font-semibold">Location</p>
                <span className="font-medium">Coimbatore, Tamil Nadu, India</span>
              </div>
            </div>

            {/* Added GitHub Details */}
            <div className="flex items-center gap-3.5 text-sm text-gray-800">
              <div className="p-2.5 rounded bg-purple-100 border border-purple-200 text-purple-700">
                <svg className="w-[15px] h-[15px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                  <path d="M9 18c-4.51 2-5-2-7-2" />
                </svg>
              </div>
              <div>
                <p className="text-[10px] text-purple-700/60 uppercase tracking-widest font-semibold">GitHub</p>
                <a href="https://github.com/chandhinichandhu03" target="_blank" rel="noreferrer" className="hover:text-purple-900 font-medium transition-colors">
                  github.com/chandhinichandhu03
                </a>
              </div>
            </div>

            {/* Added LinkedIn Details */}
            <div className="flex items-center gap-3.5 text-sm text-gray-800">
              <div className="p-2.5 rounded bg-purple-100 border border-purple-200 text-purple-700">
                <svg className="w-[15px] h-[15px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect x="2" y="9" width="4" height="12" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
              </div>
              <div>
                <p className="text-[10px] text-purple-700/60 uppercase tracking-widest font-semibold">LinkedIn</p>
                <a href="https://linkedin.com/in/chandhini-s-cse" target="_blank" rel="noreferrer" className="hover:text-purple-900 font-medium transition-colors">
                  linkedin.com/in/chandhini-s-cse
                </a>
              </div>
            </div>
          </div>

          {/* Glassmorphism Form */}
          <form onSubmit={handleSubmit} className="glass p-4 rounded-xl border border-purple-200/40 space-y-3">
            <h4 className="text-xs uppercase tracking-[0.2em] text-purple-700 font-semibold mb-1">Send a Message</h4>
            
            <div className="grid grid-cols-2 gap-3">
              <input
                type="text"
                placeholder="Name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="bg-white/80 border border-purple-200 rounded-lg py-2 px-3 text-xs text-[#1D1135] placeholder-gray-500 focus:outline-none focus:border-purple-500/50"
              />
              <input
                type="email"
                placeholder="Email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="bg-white/80 border border-purple-200 rounded-lg py-2 px-3 text-xs text-[#1D1135] placeholder-gray-500 focus:outline-none focus:border-purple-500/50"
              />
            </div>
            
            <textarea
              rows={3}
              placeholder="Your message details..."
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              className="w-full bg-white/80 border border-purple-200 rounded-lg py-2 px-3 text-xs text-[#1D1135] placeholder-gray-500 focus:outline-none focus:border-purple-500/50 resize-none"
            />
            
            <button
              type="submit"
              className="interactive-hover w-full py-2 rounded-lg bg-gradient-to-r from-purple-700 to-indigo-700 hover:from-purple-600 hover:to-indigo-600 text-white font-medium text-xs flex items-center justify-center gap-2 transition-all shadow-[0_0_15px_rgba(120,81,169,0.08)]"
            >
              {isSent ? (
                <>
                  <CheckCircle size={14} className="text-emerald-400" /> Message Sent!
                </>
              ) : (
                <>
                  Send Message <Send size={12} />
                </>
              )}
            </button>
          </form>
        </div>

        {/* Right Side: Local AI Chatbot & Resume Showcase */}
        <div className="lg:col-span-6 flex flex-col gap-4">
          {/* AI Chatbot Assistant */}
          <div className="glass p-4 rounded-xl border border-purple-200/40 flex flex-col h-[200px] justify-between">
            <h4 className="text-xs uppercase tracking-[0.2em] text-purple-700 font-semibold mb-2 flex items-center gap-1.5">
              <Bot size={15} /> Chat with AI Assistant
            </h4>

            {/* Chat output */}
            <div className="flex-1 overflow-y-auto space-y-2.5 mb-2.5 pr-1 text-xs">
              {chatMessages.map((msg, i) => (
                <div key={i} className={`flex items-start gap-2 ${msg.sender === 'user' ? 'justify-end' : ''}`}>
                  {msg.sender === 'bot' && (
                    <div className="p-1 rounded bg-purple-100 text-purple-700 shrink-0">
                      <Bot size={12} />
                    </div>
                  )}
                  <div className={`p-2 rounded-lg max-w-[82%] leading-relaxed ${
                    msg.sender === 'user'
                      ? 'bg-purple-600 text-white'
                      : 'bg-purple-50 text-gray-700 border border-purple-200'
                  }`}>
                    {msg.text}
                  </div>
                  {msg.sender === 'user' && (
                    <div className="p-1 rounded bg-purple-100 text-purple-700 shrink-0">
                      <User size={12} />
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Chat Input */}
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Ask about project details..."
                value={userInput}
                onChange={(e) => setUserInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleChatSend()}
                className="flex-1 bg-white/80 border border-purple-200 rounded-lg py-1.5 px-3 text-xs text-[#1D1135] placeholder-gray-500 focus:outline-none focus:border-purple-500/50"
              />
              <button
                onClick={handleChatSend}
                className="interactive-hover px-3 py-1.5 bg-[#7851A9] hover:bg-purple-700 text-white font-semibold text-xs rounded-lg transition-all"
              >
                Ask
              </button>
            </div>
          </div>

          {/* ATS Resume Showcase Box */}
          <div className="glass-premium p-4 rounded-xl border border-purple-250 flex items-center justify-between gap-4">
            <div className="space-y-1">
              <span className="text-[9px] font-mono text-purple-700 uppercase tracking-widest font-semibold">Resume Status</span>
              <h4 className="text-[#1D1135] text-sm font-semibold font-serif">ATS Score: 94%</h4>
              <p className="text-[10px] text-gray-500 font-medium">Optimized for software engineer roles</p>
            </div>
            
            {/* Download Link */}
            <a
              href="/resume.pdf"
              download="Chandhini_S_Resume.pdf"
              className="interactive-hover py-2.5 px-4 rounded-xl bg-purple-100 hover:bg-purple-200 border border-purple-250 text-purple-700 hover:text-purple-900 text-xs font-semibold flex items-center gap-2 transition-all shadow-[0_0_15px_rgba(120,81,169,0.05)]"
            >
              <Download size={14} /> Download PDF
            </a>
          </div>
        </div>
      </div>

      {/* Book Footer */}
      <div className="flex justify-between items-center text-[10px] text-gray-655 font-mono border-t border-purple-500/15 pt-4">
        <span>Portfolio // Networking</span>
        <span>Page 05</span>
      </div>
    </div>
  );
};
