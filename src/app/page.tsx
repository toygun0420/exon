"use client";

import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, 
  PlayCircle, 
  BarChart3, 
  Bell, 
  ArrowUpRight, 
  Zap,
  Cpu,
  History,
  TrendingUp,
  Activity,
  Layers,
  Search,
  ExternalLink
} from 'lucide-react';

/**
 * EXON Intelligence Control Tower v1.0
 * [Design Token: Ultra-Thin & Cinematic]
 * - Font: Exo 2 (Weight 100 for Logo, 400 for Content)
 * - Intro: 3.5s Cinematic Sequence
 * - Logo: 1.2em Letter Spacing (High-End Aesthetic)
 */

const App = () => {
  const [loading, setLoading] = useState(true);
  const [currentTime, setCurrentTime] = useState("");
  const [activeTab, setActiveTab] = useState('analytics');

  useEffect(() => {
    // 1. 인트로 시간 설정 (3.8초 후 대시보드 등장)
    const introTimer = setTimeout(() => setLoading(false), 3800);
    
    // 2. 실시간 시계 가동
    setCurrentTime(new Date().toLocaleTimeString());
    const clockTimer = setInterval(() => setCurrentTime(new Date().toLocaleTimeString()), 1000);
    
    return () => {
      clearTimeout(introTimer);
      clearInterval(clockTimer);
    };
  }, []);

  const stats = [
    { label: "Active Experiment", value: "WEEK_VAR_HOOK_05", icon: <Zap size={18} />, color: "text-cyan-400" },
    { label: "Median Watch Time", value: "24.8s", icon: <BarChart3 size={18} />, color: "text-blue-400" },
    { label: "Recycle Success Rate", value: "88.2%", icon: <TrendingUp size={18} />, color: "text-emerald-400" }
  ];

  // --- Cinematic Intro View ---
  if (loading) {
    return (
      <div className="fixed inset-0 bg-[#010204] flex flex-col items-center justify-center z-[999] overflow-hidden">
        <style>{`
          @import url('[https://fonts.googleapis.com/css2?family=Exo+2:wght@100;200;400;800&display=swap](https://fonts.googleapis.com/css2?family=Exo+2:wght@100;200;400;800&display=swap)');
          .intro-logo {
            font-family: 'Exo 2', sans-serif;
            font-weight: 100;
            letter-spacing: 1.5em;
            color: #00FFFF;
            text-shadow: 0 0 30px rgba(0, 255, 255, 0.7);
            padding-left: 1.5em;
            animation: cinematic-intro 3.5s cubic-bezier(0.4, 0, 0.2, 1) forwards;
          }
          @keyframes cinematic-intro {
            0% { opacity: 0; filter: blur(20px); transform: scale(0.85); }
            30% { opacity: 1; filter: blur(0px); transform: scale(1); }
            70% { opacity: 1; filter: blur(0px); transform: scale(1.05); text-shadow: 0 0 70px rgba(0, 255, 255, 1); }
            100% { opacity: 0; filter: blur(50px); transform: scale(1.4); }
          }
          .intel-tag {
            font-family: 'Exo 2', sans-serif;
            font-weight: 800;
            color: rgba(0, 255, 255, 0.2);
            letter-spacing: 1em;
            font-size: 7px;
            margin-top: 2.5rem;
            animation: fade-up 2s ease-out forwards;
            animation-delay: 1s;
            opacity: 0;
          }
          @keyframes fade-up {
            from { opacity: 0; transform: translateY(10px); }
            to { opacity: 1; transform: translateY(0); }
          }
        `}</style>
        <h1 className="intro-logo text-5xl md:text-8xl">EXON</h1>
        <p className="intel-tag uppercase">Evolutionary Intelligence Core</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#05070a] text-zinc-100 flex font-sans selection:bg-cyan-900 overflow-hidden animate-dashboard-in">
      <style>{`
        @import url('[https://fonts.googleapis.com/css2?family=Exo+2:wght@100;200;400;600;800&display=swap](https://fonts.googleapis.com/css2?family=Exo+2:wght@100;200;400;600;800&display=swap)');
        * { font-family: 'Exo 2', sans-serif !important; }
        .text-neon { text-shadow: 0 0 15px rgba(0, 255, 255, 0.6); }
        .neon-glow:hover { box-shadow: 0 0 25px rgba(0, 255, 255, 0.15); border-color: rgba(0, 255, 255, 0.3); }
        .scrollbar-hide::-webkit-scrollbar { display: none; }
        
        @keyframes dashboard-in {
          from { opacity: 0; transform: translateY(30px); filter: blur(15px); }
          to { opacity: 1; transform: translateY(0); filter: blur(0); }
        }
        .animate-dashboard-in { animation: dashboard-in 1.5s cubic-bezier(0.19, 1, 0.22, 1); }

        .logo-sidebar {
          font-weight: 200;
          letter-spacing: 0.8em;
          color: #00FFFF;
        }
      `}</style>

      {/* --- Sidebar (Navigation Hub) --- */}
      <aside className="w-72 bg-[#0a0e14] border-r border-white/5 flex flex-col p-8 space-y-12 shrink-0 h-screen">
        <div className="px-2">
          <h1 className="text-2xl logo-sidebar text-neon italic uppercase pl-1">EXON</h1>
          <p className="text-[7px] font-bold text-zinc-600 mt-3 tracking-[0.4em] uppercase">Intelligence Control Tower</p>
        </div>
        
        <nav className="flex-1 space-y-2">
          {[
            { id: 'analytics', icon: LayoutDashboard, label: 'Neural Analytics' },
            { id: 'warroom', icon: PlayCircle, label: 'Weekly War-Room' },
            { id: 'logs', icon: History, label: 'Production Logs' },
            { id: 'status', icon: Cpu, label: 'Automation Status' },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-4 px-5 py-4 rounded-2xl text-xs font-bold transition-all ${
                activeTab === item.id 
                ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 shadow-[0_0_20px_rgba(0,255,255,0.05)]' 
                : 'text-zinc-500 hover:text-zinc-300 hover:bg-white/5'
              }`}
            >
              <item.icon size={16} />
              <span className="tracking-[0.15em] uppercase">{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="pt-8 border-t border-white/5">
          <div className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/5 group hover:border-cyan-500/30 transition-all">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-black font-black text-xs shadow-[0_0_15px_rgba(0,255,255,0.3)]">CEO</div>
            <div>
              <p className="text-[10px] font-black text-white uppercase tracking-widest">Admin Node</p>
              <p className="text-[8px] text-zinc-500 font-mono uppercase tracking-tighter">{currentTime}</p>
            </div>
          </div>
        </div>
      </aside>

      {/* --- Main Cockpit --- */}
      <main className="flex-1 overflow-y-auto p-12 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-cyan-900/5 via-transparent to-transparent h-screen scrollbar-hide">
        <header className="flex justify-between items-start mb-16">
          <div>
            <h2 className="text-4xl font-extralight tracking-tight uppercase text-white">
              Operational <span className="font-black text-cyan-400 italic">Overview</span>
            </h2>
            <p className="text-[10px] text-zinc-500 mt-2 tracking-[0.2em] uppercase font-bold">Recursive intelligence loop is currently active</p>
          </div>
          <div className="flex gap-4">
            <div className="relative group">
              <input 
                type="text" 
                placeholder="SEARCH_CID..." 
                className="bg-[#0a0e14] border border-white/5 px-10 py-4 rounded-2xl text-[10px] tracking-widest focus:outline-none focus:border-cyan-500/50 transition-all w-64 text-cyan-400"
              />
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-600" size={14} />
            </div>
            <button className="px-8 py-4 bg-cyan-500 text-black rounded-2xl font-black text-[10px] tracking-[0.2em] uppercase hover:bg-white transition-all shadow-lg shadow-cyan-900/20">
              New Experiment +
            </button>
          </div>
        </header>

        {/* --- Metric Grid --- */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          {stats.map((stat, idx) => (
            <div key={idx} className="bg-[#0a0e14] p-8 rounded-[2.5rem] border border-white/5 neon-glow transition-all space-y-6 group cursor-pointer">
              <div className="flex justify-between items-start">
                <div className={`p-4 bg-white/5 rounded-2xl ${stat.color}`}>{stat.icon}</div>
                <div className="h-1 w-12 bg-zinc-800 rounded-full overflow-hidden">
                    <div className="h-full bg-cyan-500 w-2/3 animate-pulse"></div>
                </div>
              </div>
              <div>
                <p className="text-[9px] font-bold text-zinc-500 tracking-[0.2em] uppercase mb-1">{stat.label}</p>
                <h4 className="text-2xl font-black tracking-tighter text-white">{stat.value}</h4>
              </div>
            </div>
          ))}
        </div>

        {/* --- Intelligence Status Card --- */}
        <section className="bg-[#0a0e14] rounded-[3.5rem] border border-white/5 p-12 relative overflow-hidden group shadow-2xl">
          <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-500/5 blur-[120px] group-hover:bg-cyan-500/10 transition-all duration-1000"></div>
          
          <div className="relative z-10 grid grid-cols-1 xl:grid-cols-2 gap-16 items-center">
            <div className="space-y-10">
              <div className="inline-flex items-center gap-3 px-5 py-2 bg-emerald-500/10 rounded-full border border-emerald-500/20">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></div>
                <span className="text-[9px] font-black text-emerald-400 tracking-[0.2em] uppercase">Intelligence Loop Synchronized</span>
              </div>
              
              <h3 className="text-5xl font-extralight tracking-tighter leading-[1.1] text-white uppercase italic">
                Genetic Pattern <br /> <span className="font-black text-cyan-400 not-italic">Optimized.</span>
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <p className="text-[8px] font-black text-zinc-500 tracking-[0.3em] uppercase">Current Directive</p>
                  <p className="text-sm font-light leading-relaxed text-zinc-300">
                    Retain <span className="text-white font-bold underline decoration-cyan-500/30">HOOK_B</span> and increase visual tempo by 15%.
                  </p>
                </div>
                <div className="space-y-3 border-l border-white/10 pl-8">
                  <p className="text-[8px] font-black text-zinc-500 tracking-[0.3em] uppercase">Success Probability</p>
                  <p className="text-sm font-light leading-relaxed text-zinc-300">
                    Estimated 3s hold rate increase to <span className="text-cyan-400 font-bold">72%</span> based on recursive analysis.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <button className="flex items-center gap-4 px-10 py-6 bg-zinc-100 text-black rounded-full font-black text-[10px] tracking-[0.3em] uppercase hover:bg-cyan-400 transition-all group">
                  Synchronize to n8n <ArrowUpRight size={16} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </button>
              </div>
            </div>

            {/* Neural Visualizer */}
            <div className="relative aspect-square bg-[#010204] rounded-[3rem] border border-white/5 flex items-center justify-center overflow-hidden shadow-2xl">
                <div className="absolute inset-0 opacity-10">
                    <div className="w-full h-full border-[0.5px] border-cyan-500/20 grid grid-cols-8 grid-rows-8">
                        {Array(64).fill(0).map((_, i) => <div key={i} className="border-[0.5px] border-cyan-500/10"></div>)}
                    </div>
                </div>
                <Cpu size={120} className="text-cyan-500 opacity-20 animate-pulse" />
                <div className="absolute bottom-8 left-10 right-10 flex justify-between items-center font-mono text-[9px] text-cyan-500/60 uppercase">
                    <span>EXON_CORE_v1.0</span>
                    <span>ADMIN_SECURE_LINK</span>
                </div>
            </div>
          </div>
        </section>

        {/* Footer Meta */}
        <footer className="mt-16 flex justify-between items-center opacity-30 px-4 pb-12">
            <p className="text-[8px] font-black tracking-[0.5em] uppercase">Exon Intelligence Agency / Operation Control 2026</p>
            <div className="flex gap-6">
                <span className="text-[8px] font-mono tracking-widest flex items-center gap-2 text-cyan-400 font-bold uppercase"><Activity size={10} /> SYSTEM: NOMINAL</span>
                <span className="text-[8px] font-mono tracking-widest flex items-center gap-2 font-bold uppercase"><Layers size={10} /> DB: CONNECTED</span>
            </div>
        </footer>
      </main>
    </div>
  );
};

export default App;
