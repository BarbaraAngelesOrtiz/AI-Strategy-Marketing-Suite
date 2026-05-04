import {
  Users,
  Code2,
  Cpu,
  Layers,
  Sparkles,
  ArrowRight,
  MonitorPlay,
  LineChart,
  Building2,
  Server,
  LayoutTemplate,
  Database,
  GitBranch,
  SplitSquareHorizontal,
  Globe,
  TrendingUp,
  Send,
  HeartPulse, 
  BrainCircuit, 
  Search,
  LayoutDashboard
} from 'lucide-react';
import mermaid from 'mermaid';
import { useEffect, useRef, useState } from 'react';

const MermaidDiagram = ({ chart, isDark }: { chart: string, isDark: boolean }) => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    mermaid.initialize({
      startOnLoad: false,
      theme: isDark ? 'dark' : 'default',
      themeVariables: isDark ? {
        fontFamily: 'inherit',
        primaryColor: '#0f172a',
        primaryBorderColor: '#3b82f6',
        primaryTextColor: '#f8fafc',
        lineColor: '#64748b',
      } : {
        fontFamily: 'inherit',
        primaryColor: '#ffffff',
        primaryBorderColor: '#3b82f6',
        primaryTextColor: '#0f172a',
        lineColor: '#94a3b8',
      }
    });

    if (ref.current) {
      // Use a randomized ID so Vite's Hot Module Reloading (HMR) doesn't crash the renderer
      const id = `mermaid-arch-diagram-${Math.round(Math.random() * 100000)}`;
      mermaid.render(id, chart).then((result) => {
        if (ref.current) {
          ref.current.innerHTML = result.svg;
        }
      }).catch(e => console.error("Mermaid rendering error:", e));
    }
  }, [chart, isDark]);

  return <div ref={ref} className="w-full flex justify-center mt-10 overflow-x-auto" />;
};

const getArchChart = (isDark: boolean) => `
flowchart TD
    classDef user fill:${isDark ? '#0f172a' : '#ffffff'},stroke:#3b82f6,stroke-width:2px,color:${isDark ? '#f8fafc' : '#0f172a'}
    classDef core fill:${isDark ? '#0f172a' : '#ffffff'},stroke:#22c55e,stroke-width:2px,color:${isDark ? '#f8fafc' : '#0f172a'}
    classDef ai fill:${isDark ? '#0f172a' : '#ffffff'},stroke:#a855f7,stroke-width:2px,color:${isDark ? '#f8fafc' : '#0f172a'}
    classDef ds fill:${isDark ? '#0f172a' : '#ffffff'},stroke:#f59e0b,stroke-width:2px,color:${isDark ? '#f8fafc' : '#0f172a'}
    classDef render fill:${isDark ? '#0f172a' : '#ffffff'},stroke:#f97316,stroke-width:2px,color:${isDark ? '#f8fafc' : '#0f172a'}
    classDef final fill:${isDark ? '#0f172a' : '#ffffff'},stroke:#ec4899,stroke-width:3px,color:${isDark ? '#f8fafc' : '#0f172a'}

    %% Define geometry & subgraphs first
    User[User Input: Manual OR CSV Upload]:::user

    subgraph HF [Hugging Face Space - FastAPI Core]
        Backend[AI Router & K-Means Clustering]:::core
        LogReg[Logistic Regression Wellbeing Model]:::ds
    end

    Groq[Groq Llama 4 Scout]:::ai
    Gemini[Gemini 2.5 Flash]:::ai
    FLUX[Hugging Face: FLUX]:::ai

    subgraph Vercel [Vercel Edge - React UI]
        Compositor[Dynamic UI Composer]:::render
        H2C[html2canvas DOM Mapper]:::render
    end
    
    Final[Final Campaign Export]:::final
    Telegram[Telegram Bot Alerts]:::final

    %% Define routing paths
    User -->|JSON Payload| HF

    Backend -->|Training Data| LogReg
    Backend -->|Strategy Prompt| Groq
    Backend -->|Copy Prompt| Gemini
    Backend -->|Visual Prompt| FLUX
    
    Groq -->|Angles| Vercel
    Gemini -->|Copy| Vercel
    FLUX -->|Backgrounds| Vercel
    LogReg -->|Wellbeing Metrics| Vercel

    Compositor -.-> H2C
    
    H2C -->|Artifact-Free PNG Download| Final
    Final -.->|Live Notification| Telegram
`;

export default function Showcase({ onLaunchApp }: { onLaunchApp: () => void }) {
  const [isDark, setIsDark] = useState(
    typeof window !== 'undefined' ? window.matchMedia('(prefers-color-scheme: dark)').matches : true
  );

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleChange = (e: MediaQueryListEvent) => setIsDark(e.matches);
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  const scrollToNext = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="w-full bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 font-sans selection:bg-blue-500/30 overflow-y-auto h-screen snap-y snap-mandatory scroll-smooth relative transition-colors duration-500">

      {/* 1. Hero Section */}
      <section id="hero" className="snap-start min-h-screen flex flex-col justify-center items-center relative px-6 text-center z-10 w-full bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-100 via-slate-50 to-white dark:from-blue-900/20 dark:via-slate-900 dark:to-slate-950 transition-colors duration-500">
        <div className="absolute inset-0 opacity-5 dark:opacity-10 bg-[url('https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center mix-blend-overlay"></div>
        <div className="z-10 max-w-5xl max-h-full">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-600 dark:text-blue-400 text-sm mb-8 animate-pulse shadow-[0_0_15px_rgba(59,130,246,0.2)]">
            <Sparkles size={16} />
            <span>Demo Day Presentation</span>
          </div>
          <h1 className="text-6xl md:text-8xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-cyan-500 to-slate-800 dark:from-blue-400 dark:via-cyan-300 dark:to-white tracking-tight mb-6 drop-shadow-lg">
            Campaign Copilot
          </h1>
          <p className="text-xl md:text-3xl text-slate-600 dark:text-slate-300 font-light mb-12 tracking-wide">
            Where <span className="text-slate-900 dark:text-white font-semibold">Audience Intelligence</span> meets <span className="text-slate-900 dark:text-white font-semibold">Creative Execution</span>.
          </p>

          <div className="flex flex-col items-center gap-6 mb-16">
            <button
              onClick={onLaunchApp}
              className="group relative inline-flex items-center gap-2 px-8 py-4 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-full text-lg transition-all hover:scale-105 hover:shadow-[0_0_40px_-10px_rgba(59,130,246,0.8)]"
            >
              Launch App
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          <div className="pt-10 border-t border-slate-200 dark:border-slate-800/80 mt-8 w-full max-w-3xl mx-auto">
            <p className="text-base text-slate-500 dark:text-slate-400 flex flex-wrap items-center justify-center gap-2 leading-relaxed">
              <Users size={18} className="text-blue-500 dark:text-blue-400" />
              Built with <span className="text-red-500">❤️</span> by{' '}
              <strong className="text-slate-800 dark:text-slate-200">Sheetal Padmanabhan</strong>,{' '}
              <strong className="text-slate-800 dark:text-slate-200">Fatima</strong>, &{' '}
              <strong className="text-slate-800 dark:text-slate-200">Barbara</strong>{' '}
              <span className="mx-2 opacity-50">•</span>
              Mentor: <strong className="text-slate-800 dark:text-slate-200">Meghana</strong>
            </p>
          </div>
        </div>

        <div
          onClick={() => scrollToNext('problem')}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce cursor-pointer opacity-70 hover:opacity-100 transition-opacity"
        >
          <ArrowRight size={24} className="transform rotate-90 text-blue-500 dark:text-blue-400" />
        </div>
      </section>

      {/* 2. The Problem & Solution */}
      <section id="problem" className="snap-start min-h-screen flex items-center justify-center px-6 relative bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 transition-colors duration-500">
        <div className="max-w-6xl w-full grid lg:grid-cols-2 gap-16 items-center z-10">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-500/10 border border-red-500/20 text-red-600 dark:text-red-400 text-sm mb-6">
              <span>The Disconnect</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-slate-900 dark:text-white leading-tight">
              Marketing strategy is broken without Wellbeing.
            </h2>
            <div className="space-y-6 text-lg text-slate-600 dark:text-slate-300">
              <p>
                Marketing strategy and creative execution are fundamentally disconnected. Teams juggle massive spreadsheets for analysis while manually prompting creative AI in isolated silos.
              </p>
              <p>
                We originally built this as two separate tools—<strong>Persona Pilot</strong> (data) and <strong>Spark Studio</strong> (creative). It created friction. So we tore them down and consolidated them into a unified, highly adaptable single-screen experience.
              </p>
              <p>
                We consolidated them into a unified experience that now includes a <strong>Strategic Wellbeing Dashboard</strong> to monitor the human cost of every campaign.
              </p>
            </div>
          </div>
          <div className="bg-slate-50 dark:bg-slate-900/80 border border-slate-200 dark:border-blue-500/20 rounded-3xl p-10 shadow-2xl relative overflow-hidden backdrop-blur-md">
            <div className="absolute -top-20 -right-20 w-64 h-64 bg-blue-500/20 rounded-full blur-3xl"></div>
            <h3 className="text-3xl font-semibold text-slate-900 dark:text-white mb-6 flex items-center gap-3 relative z-10">
              <Layers className="text-blue-500 dark:text-blue-400" size={32} />
              The Unified Workflow
            </h3>
            <p className="text-slate-600 dark:text-slate-300 relative z-10 text-lg leading-relaxed">
              Campaign Copilot solves this. We seamlessly combine granular audience data, cognitive psychological profiling, and multimodal AI orchestration to auto-generate personalized, ready-to-publish assets dynamically in one window.
            </p>
          </div>
        </div>
      </section>

      {/* 2.5 Dual Modes (NEW) */}
      <section id="modes" className="snap-start min-h-screen flex items-center justify-center px-6 relative bg-slate-50 dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800 transition-colors duration-500">
        <div className="max-w-6xl w-full grid lg:grid-cols-2 gap-16 items-center z-10">
          <div className="order-2 lg:order-1 bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-indigo-500/20 rounded-3xl p-10 shadow-2xl relative overflow-hidden backdrop-blur-md">
            <div className="absolute -top-20 -left-20 w-64 h-64 bg-indigo-500/20 rounded-full blur-3xl"></div>
            <h3 className="text-3xl font-semibold text-slate-900 dark:text-white mb-6 flex items-center gap-3 relative z-10">
              <Database className="text-indigo-500 dark:text-indigo-400" size={32} />
              Data-Driven K-Means
            </h3>
            <p className="text-slate-600 dark:text-slate-300 relative z-10 text-lg leading-relaxed mb-4">
              Upload your customer CSV and hit analyze. Our backend spins up a highly optimized <strong className="text-slate-900 dark:text-white">k-means clustering model</strong>, automatically calculating the perfect 'k' via an elbow curve to discover true persona clusters native to your actual dataset.
            </p>
          </div>
          <div className="order-1 lg:order-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-sm mb-6">
              <SplitSquareHorizontal size={16} />
              <span>Dynamic Architecture</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-slate-900 dark:text-white leading-tight">
              Two Paths. One Engine.
            </h2>
            <div className="space-y-6 text-lg text-slate-600 dark:text-slate-300">
              <p>
                A great tool shouldn't force you into a linear workflow. Our system dynamically morphs based on what you have.
              </p>
              <p>
                <strong className="text-slate-900 dark:text-white">Manual Mode:</strong> Building from intuition? Just select your exact demographic fields, psychological traits, and target aesthetics on our dynamic form to generate assets on the fly.
              </p>
              <p>
                <strong className="text-slate-900 dark:text-white">Data-Driven Mode:</strong> Let the math do the talking via automated clustering, turning raw rows into beautiful marketing assets in seconds.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2.6 NEW SECTION: Wellbeing Model */}
      <section id="wellbeing" className="snap-start min-h-screen flex items-center justify-center px-6 relative bg-slate-50 dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800">
        <div className="max-w-6xl w-full grid lg:grid-cols-2 gap-16 items-center">
          <div className="order-2 lg:order-1 bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-indigo-500/20 rounded-3xl p-10 shadow-2xl">
            <h3 className="text-3xl font-semibold text-slate-900 dark:text-white mb-6 flex items-center gap-3">
              <BrainCircuit className="text-indigo-500" size={32} />
              Logistic Regression Insights
            </h3>
            <p className="text-slate-600 dark:text-slate-300 text-lg mb-4">
              Our <strong>Strategic Dashboard</strong> uses a statistical model to predict psychological comfort. By analyzing weights like stigma, support index, and fear of consequences, we provide managers with a "What-If" simulator for team health.
            </p>
          </div>
          <div className="order-1 lg:order-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-sm mb-6">
              <LineChart size={16} />
              <span>Predictive Analytics</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-slate-900 dark:text-white leading-tight">
              Human Capital as a Strategic Asset.
            </h2>
            <p className="text-lg text-slate-600 dark:text-slate-300">
              Go beyond marketing metrics. Use our synthetic profiles to simulate how company culture changes impact different employee personas in real-time.
            </p>
          </div>
        </div>
      </section>

      {/* 2.7 DATA SCIENCE VALUE CHAIN - THE CORE ENGINE */}
      <section id="ds-pipeline" className="snap-start min-h-screen flex flex-col items-center justify-center px-6 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 transition-colors duration-500">
        <div className="max-w-6xl w-full text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-600 dark:text-indigo-400 text-sm mb-4">
            <BrainCircuit size={16} />
            <span>Technical Strategy</span>
          </div>
          <h2 className="text-4xl font-black text-slate-900 dark:text-white tracking-tight italic">The Data Science Value Chain</h2>
        </div>

        <div className="max-w-6xl w-full grid grid-cols-1 md:grid-cols-4 gap-6 relative">
          
          {/* STEP 1: ETL */}
          <div className="bg-slate-50 dark:bg-slate-950/50 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 hover:border-orange-500/50 transition-all shadow-sm">
            <div className="w-12 h-12 rounded-2xl bg-orange-500/10 flex items-center justify-center mb-4 text-orange-500 border border-orange-500/20">
              <Database size={24} />
            </div>
            <h3 className="text-xl font-black mb-1 text-slate-900 dark:text-white">ETL Pipeline</h3>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3 italic">Data Integrity</p>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              Automated data engineering to transform raw sources into reliable assets through systematic cleaning and statistical imputation.
            </p>
          </div>

          {/* STEP 2: EDA */}
          <div className="bg-slate-50 dark:bg-slate-950/50 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 hover:border-blue-500/50 transition-all shadow-sm">
            <div className="w-12 h-12 rounded-2xl bg-blue-500/10 flex items-center justify-center mb-4 text-blue-500 border border-blue-500/20">
              <Search size={24} />
            </div>
            <h3 className="text-xl font-black mb-1 text-slate-900 dark:text-white">EDA Discovery</h3>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3 italic">Risk Drivers</p>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              Multivariate analysis to isolate key predictors that directly impact workforce wellbeing and creative productivity.
            </p>
          </div>

          {/* STEP 3: MODELING */}
          <div className="bg-slate-50 dark:bg-slate-950/50 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 hover:border-purple-500/50 transition-all shadow-sm">
            <div className="w-12 h-12 rounded-2xl bg-purple-500/10 flex items-center justify-center mb-4 text-purple-500 border border-purple-500/20">
              <Cpu size={24} />
            </div>
            <h3 className="text-xl font-black mb-1 text-slate-900 dark:text-white">Predictive ML</h3>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3 italic">Interpretable AI (XAI)</p>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              Logistic Regression and K-Means models providing full transparency into the root causes of psychological risk.
            </p>
          </div>

          {/* STEP 4: ACTION */}
          <div className="bg-slate-50 dark:bg-slate-950/50 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 hover:border-emerald-500/50 transition-all shadow-sm">
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 flex items-center justify-center mb-4 text-emerald-500 border border-emerald-500/20">
              <LayoutDashboard size={24} />
            </div>
            <h3 className="text-xl font-black mb-1 text-slate-900 dark:text-white">Strategic ROI</h3>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3 italic">Decision Support</p>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              Integrated "What-If" simulations that translate complex science into high-impact human and commercial decisions.
            </p>
          </div>

        </div>
      </section>

      {/* 3. Product Demo */}
      <section id="demo" className="snap-start min-h-screen flex flex-col items-center justify-center px-6 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 transition-colors duration-500">
        <div className="max-w-6xl w-full text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-slate-900 dark:text-white">See It In Action</h2>
          <p className="text-xl text-slate-500 dark:text-slate-400">Our 5-minute showcase of Campaign Copilot capabilities.</p>
        </div>

        <div className="w-full max-w-5xl aspect-video rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-950 shadow-2xl relative group transition-transform hover:scale-[1.02] duration-500 ease-out">
          <div className="h-10 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 flex items-center px-4 gap-2">
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
              <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
            </div>
            <div className="ml-4 flex-1 flex justify-center">
              <div className="bg-slate-200 dark:bg-slate-900 text-xs text-slate-600 dark:text-slate-500 px-4 py-1.5 rounded-md w-1/2 text-center truncate font-mono">
                app.campaigncopilot.ai/demo
              </div>
            </div>
          </div>
          <div className="absolute inset-0 top-10 flex flex-col items-center justify-center bg-gradient-to-b from-white dark:from-slate-900 to-slate-100 dark:to-slate-950">
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>

            <div className="z-10 w-24 h-24 bg-blue-600/90 hover:bg-blue-500 rounded-full flex items-center justify-center mb-6 shadow-[0_0_50px_rgba(37,99,235,0.5)] group-hover:scale-110 transition-all cursor-pointer">
              <MonitorPlay size={48} className="text-white ml-2" />
            </div>
            <h3 className="z-10 text-3xl font-semibold text-slate-900 dark:text-white mb-2 tracking-tight">Watch Demo Video</h3>
            <p className="z-10 text-slate-500 dark:text-slate-400 font-medium">(Embed 5-8 minute presentation here)</p>
          </div>
        </div>
      </section>

      {/* 3.5 The Business Impact */}
      <section id="impact" className="snap-start min-h-screen flex flex-col items-center justify-center px-6 bg-slate-50 dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 py-20 transition-colors duration-500">
        <div className="max-w-6xl w-full text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-600 dark:text-blue-400 text-sm mb-6">
            <TrendingUp size={16} />
            <span>The Value Proposition</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-slate-900 dark:text-white">Why It Matters</h2>
          <p className="text-xl text-slate-500 dark:text-slate-400">The real-world advantage of implementing Campaign Copilot.</p>
        </div>

        <div className="max-w-6xl w-full grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10">
          <div className="bg-white dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800 rounded-3xl p-10 flex flex-col items-start hover:-translate-y-2 transition-transform duration-300 shadow-xl hover:shadow-cyan-900/20 hover:border-cyan-500/30">
            <div className="w-16 h-16 rounded-2xl bg-cyan-500/10 flex items-center justify-center mb-6 text-cyan-600 dark:text-cyan-400 border border-cyan-500/20">
              <Globe size={32} />
            </div>
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">Democratized Access</h3>
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-lg">Designed for pure scale. Whether you are a solo home-business owner who doesn't know Photoshop, or an enterprise marketing team testing 50 variants a day, the platform automatically adapts to your exact skill level.</p>
          </div>

          <div className="bg-white dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800 rounded-3xl p-10 flex flex-col items-start hover:-translate-y-2 transition-transform duration-300 shadow-xl hover:shadow-emerald-900/20 hover:border-emerald-500/30">
            <div className="w-16 h-16 rounded-2xl bg-emerald-500/10 flex items-center justify-center mb-6 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
              <TrendingUp size={32} />
            </div>
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">Immediate ROI</h3>
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-lg">Traditional campaigns require graphic designers, data analysts, and copywriters—taking weeks and thousands of dollars. We condense that exact pipeline into <strong>45 seconds</strong> for pennies in computational costs.</p>
          </div>

          <div className="bg-white dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800 rounded-3xl p-10 flex flex-col items-start hover:-translate-y-2 transition-transform duration-300 shadow-xl hover:shadow-blue-900/20 hover:border-blue-500/30">
            <div className="w-16 h-16 rounded-2xl bg-blue-500/10 flex items-center justify-center mb-6 text-blue-600 dark:text-blue-400 border border-blue-500/20">
              <Send size={32} />
            </div>
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">Workflow Portability</h3>
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-lg">We integrated a dedicated <strong>Telegram Bot</strong> into the core pipeline. Managers can push generated copy and visual assets directly to their mobile devices for rapid remote approval and immediate social forwarding.</p>
          </div>
        </div>
      </section>

      {/* 4. Tech Stack */}
      <section id="stack" className="snap-start min-h-screen flex flex-col items-center justify-center px-6 bg-white dark:bg-slate-950 border-t border-slate-200 dark:border-slate-900 py-20 transition-colors duration-500">
        <div className="max-w-6xl w-full mb-16 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-slate-900 dark:text-white">Modern Tech Stack</h2>
          <p className="text-xl text-slate-500 dark:text-slate-400">Deployed seamlessly via CI/CD for rapid iteration.</p>
        </div>

        <div className="max-w-6xl w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* 1. Frontend */}
          <div className="bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-8 hover:border-blue-500/50 transition-colors shadow-lg hover:shadow-blue-500/10">
            <div className="w-14 h-14 bg-blue-500/10 rounded-2xl flex items-center justify-center mb-6 text-blue-600 dark:text-blue-400 border border-blue-500/20">
              <LayoutTemplate size={28} />
            </div>
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">Frontend</h3>
            <ul className="space-y-4 text-slate-600 dark:text-slate-300 font-medium">
              <li className="flex items-center gap-3"><span className="w-2 h-2 rounded-full bg-blue-500"></span> React Component Auth</li>
              <li className="flex items-center gap-3"><span className="w-2 h-2 rounded-full bg-blue-500"></span> Tailwind CSS</li>
              <li className="flex items-center gap-3"><span className="w-2 h-2 rounded-full bg-blue-500"></span> Vercel Hosting</li>
            </ul>
          </div>

          {/* 2. Backend */}
          <div className="bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-8 hover:border-green-500/50 transition-colors shadow-lg hover:shadow-green-500/10">
            <div className="w-14 h-14 bg-green-500/10 rounded-2xl flex items-center justify-center mb-6 text-green-600 dark:text-green-400 border border-green-500/20">
              <Server size={28} />
            </div>
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">Backend</h3>
            <ul className="space-y-4 text-slate-600 dark:text-slate-300 font-medium">
              <li className="flex items-center gap-3"><span className="w-2 h-2 rounded-full bg-green-500"></span> Python FastAPI</li>
              <li className="flex items-center gap-3"><span className="w-2 h-2 rounded-full bg-green-500"></span> RESTful API Core</li>
              <li className="flex items-center gap-3"><span className="w-2 h-2 rounded-full bg-green-500"></span> Hugging Face Space</li>
            </ul>
          </div>

          {/* 3. AI Core */}
          <div className="bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-8 hover:border-purple-500/50 transition-colors shadow-lg hover:shadow-purple-500/10">
            <div className="w-14 h-14 bg-purple-500/10 rounded-2xl flex items-center justify-center mb-6 text-purple-600 dark:text-purple-400 border border-purple-500/20">
              <Cpu size={28} />
            </div>
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">Triple-AI Core</h3>
            <ul className="space-y-4 text-slate-600 dark:text-slate-300 font-medium">
              <li className="flex items-center gap-3"><span className="w-2 h-2 rounded-full bg-purple-500"></span> Gemini 2.5 Flash (Copy)</li>
              <li className="flex items-center gap-3"><span className="w-2 h-2 rounded-full bg-purple-500"></span> Llama 4 Scout (Strategy)</li>
              <li className="flex items-center gap-3"><span className="w-2 h-2 rounded-full bg-purple-500"></span> FLUX.1-schnell (Imagery)</li>
            </ul>
          </div>

          {/* 4. Data Science & Bot */}
          <div className="bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-8 hover:border-orange-500/50 transition-colors shadow-lg hover:shadow-orange-500/10">
            <div className="w-14 h-14 bg-orange-500/10 rounded-2xl flex items-center justify-center mb-6 text-orange-600 dark:text-orange-400 border border-orange-500/20">
              <GitBranch size={28} />
            </div>
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">Data Science & Bot</h3>
            <ul className="space-y-4 text-slate-600 dark:text-slate-300 font-medium">
              <li className="flex items-center gap-3"><span className="w-2 h-2 rounded-full bg-orange-500"></span> Logistic Regression</li>
              <li className="flex items-center gap-3"><span className="w-2 h-2 rounded-full bg-orange-500"></span> K-Means Clustering</li>
              <li className="flex items-center gap-3"><span className="w-2 h-2 rounded-full bg-orange-500"></span> Telegram Bot API</li>
            </ul>
          </div>
        </div>
      </section>

      {/* 5. The Build Process (The Story) */}
      <section id="build" className="snap-start min-h-screen flex items-center justify-center px-6 relative bg-slate-50 dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 overflow-hidden transition-colors duration-500">
        <div className="absolute top-1/2 right-0 w-[600px] h-[600px] bg-blue-900/5 dark:bg-blue-900/10 rounded-full blur-[150px] -translate-y-1/2 pointer-events-none"></div>
        <div className="absolute top-1/4 left-10 w-[400px] h-[400px] bg-purple-900/5 dark:bg-purple-900/10 rounded-full blur-[120px] pointer-events-none"></div>

        <div className="max-w-4xl w-full relative z-10 py-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-200 dark:bg-slate-800/80 border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 text-sm mb-6 shadow-sm">
            <Code2 size={16} className="text-blue-500 dark:text-blue-400" />
            <span>The Engineering Hurdles</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-12 text-slate-900 dark:text-white">How We Built It</h2>

          <div className="space-y-12 text-lg text-slate-600 dark:text-slate-300 border-l-2 border-slate-300 dark:border-slate-800 pl-8 relative ml-4">
            <div className="relative group">
              <div className="absolute -left-[43px] top-1.5 w-6 h-6 rounded-full bg-slate-100 dark:bg-slate-900 border-[3px] border-blue-500 group-hover:scale-125 transition-transform shadow-[0_0_15px_rgba(59,130,246,0.5)]"></div>
              <h3 className="text-2xl font-semibold text-slate-900 dark:text-white mb-3">1. Dynamic AI Routing</h3>
              <p className="leading-relaxed">Rather than relying on a single generic LLM, we architected a router that delegates tasks to specialized models: <strong className="text-slate-900 dark:text-white">Groq Llama 4 Scout</strong> for sub-second dataset clustering, <strong className="text-slate-900 dark:text-white">Gemini</strong> for nuanced linguistic copywriting, and <strong className="text-slate-900 dark:text-white">FLUX</strong> for visual background generation. By splitting backend operations (Hugging Face) from our scalable frontend edge (Vercel), we eliminated compute bottlenecks.</p>
            </div>

            <div className="relative group">
              <div className="absolute -left-[43px] top-1.5 w-6 h-6 rounded-full bg-slate-100 dark:bg-slate-900 border-[3px] border-orange-500 group-hover:scale-125 transition-transform shadow-[0_0_15px_rgba(249,115,22,0.5)]"></div>
              <h3 className="text-2xl font-semibold text-slate-900 dark:text-white mb-3">2. Asynchronous UI Compositing</h3>
              <p className="leading-relaxed">A major hurdle with image generation models (like FLUX) is their notorious inability to render legible, professional typography. Rather than relying on the AI to hardcode text onto images, we engineered an asynchronous compositing pipeline. We prompt the AI strictly for visuals, whilst using a custom <strong className="text-slate-900 dark:text-white">html2canvas</strong> engine to mathematically flatten crisp, pixel-perfect React DOM text over the image before final export.</p>
            </div>

            <div className="relative group">
              <div className="absolute -left-[43px] top-1.5 w-6 h-6 rounded-full bg-slate-100 dark:bg-slate-900 border-[3px] border-emerald-500 group-hover:scale-125 transition-transform shadow-[0_0_15px_rgba(16,185,129,0.5)]"></div>
              <h3 className="text-2xl font-semibold text-slate-900 dark:text-white mb-3">3. Bespoke Data Engineering</h3>
              <p className="leading-relaxed">A live K-Means algorithm is only as good as its pipeline. We didn't just upload pristine variables; we built dedicated Python architectures offline to handle aggressive <strong className="text-slate-900 dark:text-white">data cleaning, missing value imputation, and Exploratory Data Analysis (EDA)</strong>. By structuring pure RFM (Recency, Frequency, Monetary) features offline, we guarantee our live clustering engine executes flawlessly against complex enterprise datasets.</p>
            </div>
          </div>
        </div>
      </section>

{/* 6. New Architecture Diagram */}
      <section id="architecture" className="snap-start min-h-screen flex flex-col items-center justify-center px-6 bg-white dark:bg-slate-950 border-t border-slate-200 dark:border-slate-900 py-20 transition-colors duration-500">
        <div className="max-w-6xl w-full text-center mb-10">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-slate-900 dark:text-white">Architecture Flow</h2>
          {/* Updated description to include Data Science */}
          <p className="text-xl text-slate-500 dark:text-slate-400">
            A visual guide to parallel AI orchestration & Predictive Data Science.
          </p>
        </div>

        <div className="w-full max-w-5xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 rounded-3xl p-8 backdrop-blur-sm shadow-2xl overflow-hidden shadow-blue-500/5">
          <MermaidDiagram chart={getArchChart(isDark)} isDark={isDark} />
        </div>

        {/* New: Technical Legend to explain the two engines */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl w-full">
          <div className="flex gap-4 items-start">
            <div className="p-2 rounded-lg bg-blue-500/10 text-blue-500">
              <Cpu size={20} />
            </div>
            <div>
              <h4 className="font-bold text-slate-900 dark:text-white">Multimodal AI Orchestration</h4>
              <p className="text-sm text-slate-500">Parallel routing across Groq, Gemini, and FLUX to generate high-fidelity strategy, copy, and visual assets.</p>
            </div>
          </div>
          
          <div className="flex gap-4 items-start">
            <div className="p-2 rounded-lg bg-orange-500/10 text-orange-500">
              <LineChart size={20} />
            </div>
            <div>
              <h4 className="font-bold text-slate-900 dark:text-white">Predictive Wellbeing Engine</h4>
              <p className="text-sm text-slate-500">Logistic Regression model processing workforce drivers to simulate and predict psychological safety risks.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 7. The Roadmap */}
      <section id="roadmap" className="snap-start min-h-screen flex flex-col items-center justify-center px-6 relative bg-slate-50 dark:bg-slate-950 border-t border-slate-200 dark:border-slate-900 overflow-hidden transition-colors duration-500">
        <div className="absolute bottom-0 left-1/2 w-full max-w-4xl h-[400px] bg-indigo-900/5 dark:bg-indigo-900/10 rounded-full blur-[150px] -translate-x-1/2 pointer-events-none"></div>
        <div className="max-w-6xl w-full text-center mb-16 relative z-10">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-slate-900 dark:text-white">What's Next?</h2>
          <p className="text-xl text-slate-500 dark:text-slate-400">The roadmap for Campaign Copilot v2.0.</p>
        </div>

        <div className="max-w-5xl w-full grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10">
          <div className="bg-white dark:bg-slate-900/80 backdrop-blur-sm border border-slate-200 dark:border-slate-800 rounded-3xl p-10 flex flex-col items-center text-center hover:-translate-y-2 transition-transform duration-300 shadow-xl dark:hover:shadow-2xl hover:shadow-blue-900/20">
            <div className="w-20 h-20 rounded-full bg-blue-500/10 flex items-center justify-center mb-8 text-blue-600 dark:text-blue-400 border border-blue-500/20">
              <Code2 size={40} />
            </div>
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">1. A/B Testing Studio</h3>
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed">A native engine to auto-generate multiple variants (A/B matrices) of the same campaign target directly within the platform for immediate multi-variant downloads.</p>
          </div>

          <div className="bg-white dark:bg-slate-900/80 backdrop-blur-sm border border-slate-200 dark:border-slate-800 rounded-3xl p-10 flex flex-col items-center text-center hover:-translate-y-2 transition-transform duration-300 shadow-xl dark:hover:shadow-2xl hover:shadow-purple-900/20">
            <div className="w-20 h-20 rounded-full bg-purple-500/10 flex items-center justify-center mb-8 text-purple-600 dark:text-purple-400 border border-purple-500/20">
              <LineChart size={40} />
            </div>
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">2. Data Lab</h3>
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed">A dedicated exploration tab allowing advanced operators to run bespoke exploratory queries and regression tests against their proprietary CSV sources.</p>
          </div>

          <div className="bg-white dark:bg-slate-900/80 backdrop-blur-sm border border-slate-200 dark:border-slate-800 rounded-3xl p-10 flex flex-col items-center text-center hover:-translate-y-2 transition-transform duration-300 shadow-xl dark:hover:shadow-2xl hover:shadow-emerald-900/20">
            <div className="w-20 h-20 rounded-full bg-emerald-500/10 flex items-center justify-center mb-8 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
              <Building2 size={40} />
            </div>
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">3. Enterprise Ops</h3>
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed">Scaling up with collaborative multi-seat workspaces, permission layers, and comprehensive historical campaign analytics rollups.</p>
          </div>
        </div>

        <div className="mt-24 text-center relative z-10 w-full pt-10 border-t border-slate-200 dark:border-slate-800/50">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">Ready to execute?</h2>
          <button
            onClick={onLaunchApp}
            className="px-8 py-3 bg-blue-600 dark:bg-white text-white dark:text-slate-950 font-bold rounded-full hover:bg-blue-500 dark:hover:bg-slate-200 transition-colors shadow-lg"
          >
            Open Campaign Copilot
          </button>
        </div>
      </section>

    </div>
  );
}
