import { useState } from 'react';
import {
  Code2,
  Cpu,
  Sparkles,
  ArrowRight,
  MonitorPlay,
  LineChart,
  Server,
  LayoutTemplate,
  Database,
  SplitSquareHorizontal,
  Globe,
  TrendingUp,
  Send,
  BrainCircuit,
  Search,
  LayoutDashboard,
  BellRing,
  Bot,
  GitBranch
} from 'lucide-react';

const TEAM_IMAGES = {
  sheetal: "https://media.licdn.com/dms/image/v2/D5603AQHHGtvFv5TD6Q/profile-displayphoto-scale_400_400/B56ZeZvPzpHQAg-/0/1750630989450?e=1779926400&v=beta&t=ajzwLWA8LSY9bwG9MSqaVgzNWAHSt8sypa4cyX6HiyA",
  fatima: "https://media.licdn.com/dms/image/v2/D4E03AQEuJbQop863qQ/profile-displayphoto-shrink_400_400/profile-displayphoto-shrink_400_400/0/1709975875523?e=1779926400&v=beta&t=ZRuuQVdjR-OAkOOoy0c4nxeSMdjOxDvYVO4PaL0yqEM",
  barbara: "https://media.licdn.com/dms/image/v2/D4E03AQFJXLUq67K3-A/profile-displayphoto-shrink_400_400/B4EZRN0l9XGcAg-/0/1736472420943?e=1779926400&v=beta&t=Y8uIDA8j5wazS2fAFIp1Lf6OnlDVoQmcWD9fS1FiPOo",
  mentor: "https://media.licdn.com/dms/image/v2/D4E03AQEmC41eFhdy8g/profile-displayphoto-shrink_400_400/profile-displayphoto-shrink_400_400/0/1692388328592?e=1779926400&v=beta&t=CXx-FPn1mKztlAQqphZZ9ldtS0fJl7GnmBi8qLRVGgQ"
};

export default function Showcase({ onLaunchApp }: { onLaunchApp: () => void }) {

  const [isPlaying, setIsPlaying] = useState(false);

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

          <div className="flex flex-col items-center justify-center gap-6 pb-4 mb-2">
            <img src="/favicon.png" alt="Campaign Copilot Logo" className="w-40 h-40 md:w-48 md:h-48 object-contain drop-shadow-2xl -mb-6 md:-mb-8" />
            <h1 className="text-6xl md:text-8xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-cyan-500 to-slate-800 dark:from-blue-400 dark:via-cyan-300 dark:to-white tracking-tight drop-shadow-lg pb-4">
              Campaign Copilot
            </h1>
          </div>
          <p className="text-xl md:text-3xl text-slate-600 dark:text-slate-300 font-light mb-12 tracking-wide">
            Where <span className="text-slate-900 dark:text-white font-semibold">Brand Vision</span> meets <span className="text-slate-900 dark:text-white font-semibold">Creative Execution</span>.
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


        </div>

        <div
          onClick={() => scrollToNext('team')}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce cursor-pointer opacity-70 hover:opacity-100 transition-opacity"
        >
          <ArrowRight size={24} className="transform rotate-90 text-blue-500 dark:text-blue-400" />
        </div>
      </section>



      {/* 2. Meet the Team */}
      <section id="team" className="snap-start min-h-screen flex flex-col items-center justify-center px-6 relative bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 py-20 transition-colors duration-500">
        <div className="max-w-6xl w-full text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-slate-900 dark:text-white">Meet the Team</h2>
          <p className="text-xl text-slate-500 dark:text-slate-400">The minds behind Campaign Copilot.</p>
        </div>

        <div className="max-w-5xl w-full flex flex-col gap-10">
          {/* Mentor */}
          <div className="flex justify-center">
            <div className="bg-slate-50 dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800 rounded-3xl p-8 flex flex-col items-center text-center shadow-lg hover:-translate-y-2 transition-transform duration-300 w-full max-w-sm">
              <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-orange-500 to-amber-400 flex items-center justify-center text-white text-3xl font-black mb-6 shadow-xl ring-4 ring-white dark:ring-slate-800 overflow-hidden relative">
                {TEAM_IMAGES.mentor && <img src={TEAM_IMAGES.mentor} alt="Meghana Rathi" className="w-full h-full object-cover z-10" onError={(e) => (e.currentTarget.style.display = 'none')} />}
                <span className="absolute">M</span>
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Meghana Rathi</h3>
              <p className="text-orange-600 dark:text-orange-400 text-sm font-semibold uppercase tracking-widest mb-4">Mentor</p>
            </div>
          </div>

          {/* Team Members */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-slate-50 dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800 rounded-3xl p-8 flex flex-col items-center text-center shadow-lg hover:-translate-y-2 transition-transform duration-300">
              <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-blue-500 to-cyan-400 flex items-center justify-center text-white text-3xl font-black mb-6 shadow-xl ring-4 ring-white dark:ring-slate-800 overflow-hidden relative">
                {TEAM_IMAGES.sheetal && <img src={TEAM_IMAGES.sheetal} alt="Sheetal Padmanabhan" className="w-full h-full object-cover z-10" onError={(e) => (e.currentTarget.style.display = 'none')} />}
                <span className="absolute">SP</span>
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Sheetal Padmanabhan</h3>
              <p className="text-blue-600 dark:text-blue-400 text-sm font-semibold uppercase tracking-widest mb-4">Gen AI & Full Stack</p>
            </div>
            <div className="bg-slate-50 dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800 rounded-3xl p-8 flex flex-col items-center text-center shadow-lg hover:-translate-y-2 transition-transform duration-300">
              <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-purple-500 to-pink-400 flex items-center justify-center text-white text-3xl font-black mb-6 shadow-xl ring-4 ring-white dark:ring-slate-800 overflow-hidden relative">
                {TEAM_IMAGES.fatima && <img src={TEAM_IMAGES.fatima} alt="Fatima Ujunwa" className="w-full h-full object-cover z-10" onError={(e) => (e.currentTarget.style.display = 'none')} />}
                <span className="absolute">F</span>
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Fatima Ujunwa</h3>
              <p className="text-purple-600 dark:text-purple-400 text-sm font-semibold uppercase tracking-widest mb-4">Telegram Bot & Integration</p>
            </div>
            <div className="bg-slate-50 dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800 rounded-3xl p-8 flex flex-col items-center text-center shadow-lg hover:-translate-y-2 transition-transform duration-300">
              <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-emerald-500 to-teal-400 flex items-center justify-center text-white text-3xl font-black mb-6 shadow-xl ring-4 ring-white dark:ring-slate-800 overflow-hidden relative">
                {TEAM_IMAGES.barbara && <img src={TEAM_IMAGES.barbara} alt="Barbara Ortiz" className="w-full h-full object-cover z-10" onError={(e) => (e.currentTarget.style.display = 'none')} />}
                <span className="absolute">B</span>
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Barbara Ortiz</h3>
              <p className="text-emerald-600 dark:text-emerald-400 text-sm font-semibold uppercase tracking-widest mb-4">Data Science & ML</p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. The Problem & Solution */}
      <section id="problem" className="snap-start min-h-screen flex items-center justify-center px-6 relative bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 transition-colors duration-500">
        <div className="max-w-6xl w-full grid lg:grid-cols-2 gap-16 items-center z-10">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-500/10 border border-red-500/20 text-red-600 dark:text-red-400 text-sm mb-6">
              <span>The Disconnect</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-slate-900 dark:text-white leading-tight">
              Transforming brand vision into creative execution.
            </h2>
            <div className="space-y-6 text-lg text-slate-600 dark:text-slate-300">
              <p>
                Marketing teams often struggle to maintain brand consistency across fragmented tools. Translating a brand's unique voice, aesthetic, and strategic objectives into high-converting assets usually requires juggling multiple prompts, designers, and platforms.
              </p>
              <p>
                <strong>Campaign Copilot</strong> is the solution. It is a unified creative engine designed to ingest your brand guidelines, from voice references to visual palettes, and instantly orchestrate production-ready campaigns.
              </p>
              <p>
                Whether you are manually defining a quick social promo or leveraging our added data-driven layer to discover audience segments from a CSV, our engine ensures that every word and every pixel is strategically aligned with your brand identity.
              </p>
            </div>
          </div>
          <div className="bg-slate-50 dark:bg-slate-900/80 border border-slate-200 dark:border-blue-500/20 rounded-3xl p-10 shadow-2xl relative overflow-hidden backdrop-blur-md">
            <div className="absolute -top-20 -right-20 w-64 h-64 bg-blue-500/20 rounded-full blur-3xl"></div>
            <h3 className="text-3xl font-semibold text-slate-900 dark:text-white mb-6 flex items-center gap-3 relative z-10">
              <Sparkles className="text-blue-500 dark:text-blue-400" size={32} />
              The Creative Orchestrator
            </h3>
            <p className="text-slate-600 dark:text-slate-300 relative z-10 text-lg leading-relaxed">
              Campaign Copilot solves this disconnect. By intuitively capturing your campaign objectives, audience details, and creative parameters, our multimodal AI orchestration dynamically generates personalised assets in a single, unified window.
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
              Enterprise Data Mode
            </h3>
            <p className="text-slate-600 dark:text-slate-300 relative z-10 text-lg leading-relaxed mb-4">
              For organisations with existing datasets, upload your customer CSV and hit analyse. As an added feature, our backend spins up a highly optimised <strong className="text-slate-900 dark:text-white">unsupervised learning model</strong> to discover <strong className="text-slate-900 dark:text-white">Audience Segments</strong> native to your actual dataset, bypassing manual input.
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
                <strong className="text-slate-900 dark:text-white">Manual Generation:</strong> The core of our platform. Simply define your Campaign Subject, strategic objectives, and audience. You can even upload full brand guidelines or aesthetic references to trigger our Native Multimodal analysis, ensuring hyper-personalised assets that adhere to your specific brand voice.
              </p>
              <p>
                <strong className="text-slate-900 dark:text-white">Data-Driven Mode:</strong> An added layer of intelligence. Let the math do the talking via automated segmentation, turning raw customer rows into <strong className="text-slate-900 dark:text-white">Audience Segments</strong> in seconds.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2.6 THE ENTERPRISE DATA PIPELINE */}
      <section id="ds-pipeline" className="snap-start min-h-screen flex flex-col items-center justify-center px-6 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 transition-colors duration-500">
        <div className="max-w-6xl w-full text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-600 dark:text-indigo-400 text-sm mb-4">
            <Database size={16} />
            <span>Advanced Capabilities</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white tracking-tight">The Enterprise Data Pipeline</h2>
          <p className="text-lg text-slate-500 dark:text-slate-400 mt-4 max-w-3xl mx-auto">
            For organisations utilising the Data-Driven Mode, our backend architecture handles the heavy lifting, from raw CSVs to actionable customer clusters.
          </p>
        </div>

        <div className="max-w-6xl w-full grid grid-cols-1 md:grid-cols-4 gap-6 relative">

          {/* STEP 1: ETL */}
          <div className="bg-slate-50 dark:bg-slate-950/50 p-8 rounded-3xl border border-slate-200 dark:border-slate-800 hover:border-orange-500/50 transition-all shadow-sm">
            <div className="w-12 h-12 rounded-2xl bg-orange-500/10 flex items-center justify-center mb-4 text-orange-500 border border-orange-500/20">
              <Database size={24} />
            </div>
            <h3 className="text-2xl font-bold mb-1 text-slate-900 dark:text-white">ETL Pipeline</h3>
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-3">Data Integrity</p>
            <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              Automated data engineering to transform raw sources into reliable assets through systematic cleaning and statistical imputation.
            </p>
          </div>

          {/* STEP 2: EDA */}
          <div className="bg-slate-50 dark:bg-slate-950/50 p-8 rounded-3xl border border-slate-200 dark:border-slate-800 hover:border-blue-500/50 transition-all shadow-sm">
            <div className="w-12 h-12 rounded-2xl bg-blue-500/10 flex items-center justify-center mb-4 text-blue-500 border border-blue-500/20">
              <Search size={24} />
            </div>
            <h3 className="text-2xl font-bold mb-1 text-slate-900 dark:text-white">EDA Discovery</h3>
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-3">Visual Intelligence</p>
            <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              Automated exploratory analysis that dynamically maps your data schema to isolate key predictors and behavioral drivers.
            </p>
          </div>

          {/* STEP 3: MODELING */}
          <div className="bg-slate-50 dark:bg-slate-950/80 p-8 rounded-3xl border border-slate-200 dark:border-slate-800 hover:border-purple-500/50 transition-all shadow-sm">
            <div className="w-12 h-12 rounded-2xl bg-purple-500/10 flex items-center justify-center mb-4 text-purple-500 border border-purple-500/20">
              <BrainCircuit size={24} />
            </div>
            <h3 className="text-2xl font-bold mb-1 text-slate-900 dark:text-white">Persona Modeling</h3>
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-3">Hybrid Methodology</p>
            <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              Employing a strategic mix of unsupervised clustering and statistical regression to extract native customer personas from any uploaded dataset.
            </p>
          </div>

          {/* STEP 4: ACTION */}
          <div className="bg-slate-50 dark:bg-slate-950/50 p-8 rounded-3xl border border-slate-200 dark:border-slate-800 hover:border-emerald-500/50 transition-all shadow-sm">
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 flex items-center justify-center mb-4 text-emerald-500 border border-emerald-500/20">
              <LayoutDashboard size={24} />
            </div>
            <h3 className="text-2xl font-bold mb-1 text-slate-900 dark:text-white">Strategic ROI</h3>
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-3">Decision Support</p>
            <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              Integrated "What-If" simulations that translate complex science into high-impact human and commercial decisions.
            </p>
          </div>

        </div>
      </section>

      {/* 2.7 SECTION: Predictive Analytics Engine */}
      <section id="predictive-analytics" className="snap-start min-h-screen flex items-center justify-center px-6 relative bg-slate-50 dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800">
        <div className="max-w-6xl w-full grid lg:grid-cols-2 gap-16 items-center">
          <div className="order-2 lg:order-1 bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-indigo-500/20 rounded-3xl p-10 shadow-2xl">
            <h3 className="text-3xl font-semibold text-slate-900 dark:text-white mb-6 flex items-center gap-3">
              <BrainCircuit className="text-indigo-500" size={32} />
              Dynamic Insights
            </h3>
            <p className="text-slate-600 dark:text-slate-300 text-lg mb-4">
              Our <strong>Insights Dashboard</strong> dynamically adapts to your data schema. Whether you are computing Retail RFM clusters or analysing Mental Health survey patterns, the platform provides interactive metrics and segmentation tailored exactly to your dataset.
            </p>
          </div>
          <div className="order-1 lg:order-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-sm mb-6">
              <LineChart size={16} />
              <span>Predictive Analytics</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-slate-900 dark:text-white leading-tight">
              Data as a Strategic Asset.
            </h2>
            <p className="text-lg text-slate-600 dark:text-slate-300">
              Go beyond simple vanity metrics. Use business cohorts to simulate how strategic changes impact your distinct personas in real-time, instantly routing those insights into the Campaign Builder.
            </p>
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
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">Democratised Access</h3>
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-lg">Designed for pure scale. Whether you are a solo home-business owner who doesn't know Photoshop, or an enterprise marketing team testing 50 variants a day, the platform automatically adapts to your exact skill level.</p>
          </div>

          <div className="bg-white dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800 rounded-3xl p-10 flex flex-col items-start hover:-translate-y-2 transition-transform duration-300 shadow-xl hover:shadow-emerald-900/20 hover:border-emerald-500/30">
            <div className="w-16 h-16 rounded-2xl bg-emerald-500/10 flex items-center justify-center mb-6 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
              <TrendingUp size={32} />
            </div>
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">Immediate ROI</h3>
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-lg">Traditional campaigns require graphic designers, data analysts, and copywriters, taking weeks and thousands of dollars. We condense that exact pipeline into <strong>45 seconds</strong> for pennies in computational costs.</p>
          </div>

          <div className="bg-white dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800 rounded-3xl p-10 flex flex-col items-start hover:-translate-y-2 transition-transform duration-300 shadow-xl hover:shadow-blue-900/20 hover:border-blue-500/30">
            <div className="w-16 h-16 rounded-2xl bg-blue-500/10 flex items-center justify-center mb-6 text-blue-600 dark:text-blue-400 border border-blue-500/20">
              <Send size={32} />
            </div>
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">Workflow Portability</h3>
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-lg">We integrated a dedicated <strong>Telegram Bot</strong> into the core pipeline. Managers or users can push generated copy and visual assets directly to their mobile devices for rapid remote approval.</p>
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
              <li className="flex items-center gap-3"><span className="w-2 h-2 rounded-full bg-orange-500"></span> K-Means Clustering</li>
              <li className="flex items-center gap-3"><span className="w-2 h-2 rounded-full bg-orange-500"></span> Logistic Regression</li>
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
              <h3 className="text-2xl font-semibold text-slate-900 dark:text-white mb-3">1. The Grand Consolidation</h3>
              <p className="leading-relaxed">Originally, our project was fragmented into two siloed tools: <strong>Persona Pilot</strong> (data science) and <strong>Spark Studio</strong> (creative generation). This caused massive UX friction. Our biggest engineering win was tearing down these silos and architecting a unified, single-screen Campaign Builder that fuses data upload, unsupervised clustering, and generative asset creation into one fluid workflow.</p>
            </div>

            <div className="relative group">
              <div className="absolute -left-[43px] top-1.5 w-6 h-6 rounded-full bg-slate-100 dark:bg-slate-900 border-[3px] border-purple-500 group-hover:scale-125 transition-transform shadow-[0_0_15px_rgba(168,85,247,0.5)]"></div>
              <h3 className="text-2xl font-semibold text-slate-900 dark:text-white mb-3">2. Data Generalisation Engine</h3>
              <p className="leading-relaxed">To ensure our platform wasn't rigidly tied to one use case, we engineered it to be highly adaptable. We aggressively tested our backend across two completely distinct datasets: Mental Health & Wellbeing, and Retail RFM Sales. We architected a dynamic Insights Dashboard that seamlessly adapts its visualisations and segmentation models to fit whatever dataset is uploaded.</p>
            </div>

            <div className="relative group">
              <div className="absolute -left-[43px] top-1.5 w-6 h-6 rounded-full bg-slate-100 dark:bg-slate-900 border-[3px] border-orange-500 group-hover:scale-125 transition-transform shadow-[0_0_15px_rgba(249,115,22,0.5)]"></div>
              <h3 className="text-2xl font-semibold text-slate-900 dark:text-white mb-3">3. Asynchronous UI Compositing</h3>
              <p className="leading-relaxed">A major hurdle with free AI image generation models (like FLUX) is their notorious inability to render legible, professional typography. Rather than relying on the AI to hallucinate text onto images, we engineered an asynchronous compositing pipeline. We prompt the AI strictly for visual backgrounds, whilst using a custom <strong className="text-slate-900 dark:text-white">html2canvas</strong> engine to mathematically flatten crisp, pixel-perfect React DOM text over the image before final export.</p>
            </div>

            <div className="relative group">
              <div className="absolute -left-[43px] top-1.5 w-6 h-6 rounded-full bg-slate-100 dark:bg-slate-900 border-[3px] border-emerald-500 group-hover:scale-125 transition-transform shadow-[0_0_15px_rgba(16,185,129,0.5)]"></div>
              <h3 className="text-2xl font-semibold text-slate-900 dark:text-white mb-3">4. Multimodal AI Orchestration</h3>
              <p className="leading-relaxed">Rather than relying on a fragmented pipeline, we architected a high-fidelity router that delegates tasks to specialised models. We use <strong className="text-slate-900 dark:text-white">Groq Llama 4 Scout</strong> for sub-second behavioral clustering, while <strong className="text-slate-900 dark:text-white">Gemini 2.5 Flash</strong> serves as a unified Native Multimodal brain, simultaneously analysing brand voice PDFs, aesthetic color profiles, and linguistic strategy to output ready-to-use creative assets.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. New Architecture Diagram */}
      <section id="architecture" className="snap-start min-h-screen flex flex-col items-center justify-center px-6 bg-white dark:bg-slate-950 border-t border-slate-200 dark:border-slate-900 py-20 transition-colors duration-500">
        <div className="max-w-6xl w-full text-center mb-10">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-slate-900 dark:text-white">System Architecture</h2>
          <p className="text-xl text-slate-500 dark:text-slate-400">
            A visual guide to our multimodal AI orchestration & predictive engine.
          </p>
        </div>

        <div className="w-full max-w-5xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-8 lg:p-16 shadow-2xl relative overflow-hidden flex flex-col items-center gap-10">

          {/* Edge / Data */}
          <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-6 relative z-10 max-w-3xl">
            <div className="px-8 py-4 bg-white dark:bg-slate-800 border-2 border-orange-500 rounded-2xl shadow-lg flex justify-center items-center gap-3">
              <Database className="text-orange-500" size={24} />
              <span className="font-black text-slate-900 dark:text-white text-lg">Offline Data Pipeline</span>
            </div>
            <div className="px-8 py-4 bg-white dark:bg-slate-800 border-2 border-blue-500 rounded-2xl shadow-lg flex justify-center items-center gap-3">
              <LayoutTemplate className="text-blue-500" size={24} />
              <span className="font-black text-slate-900 dark:text-white text-lg">React Frontend (UI)</span>
            </div>
          </div>

          {/* Connectors Down */}
          <div className="w-full max-w-3xl flex justify-around px-16 -my-6 relative z-0">
            <div className="w-1 h-12 bg-orange-300 dark:bg-orange-800/50"></div>
            <div className="w-1 h-12 bg-blue-300 dark:bg-blue-800/50"></div>
          </div>

          {/* The FastAPI Engine */}
          <div className="w-full flex justify-center relative z-10">
            <div className="w-full max-w-2xl px-8 py-6 bg-green-50 dark:bg-green-950/20 border-2 border-green-500 rounded-3xl shadow-xl flex flex-col items-center gap-4">
              <div className="flex items-center gap-3 mb-2">
                <Server className="text-green-500" size={24} />
                <span className="font-black text-slate-900 dark:text-white text-xl">FastAPI Orchestrator</span>
              </div>
              <div className="flex flex-wrap justify-center gap-3">
                <span className="px-3 py-1.5 bg-green-100 dark:bg-green-900/50 text-green-700 dark:text-green-300 text-xs font-bold rounded-lg uppercase tracking-widest">JSON Payloads</span>
                <span className="px-3 py-1.5 bg-green-100 dark:bg-green-900/50 text-green-700 dark:text-green-300 text-xs font-bold rounded-lg uppercase tracking-widest">Data Processing</span>
                <span className="px-3 py-1.5 bg-green-100 dark:bg-green-900/50 text-green-700 dark:text-green-300 text-xs font-bold rounded-lg uppercase tracking-widest">K-Means Clustering</span>
              </div>
            </div>
          </div>

          {/* Split Connectors Down */}
          <div className="w-full max-w-2xl flex justify-between px-16 -my-6 relative z-0">
            <div className="w-1 h-12 bg-green-300 dark:bg-green-800/50"></div>
            <div className="w-1 h-12 bg-green-300 dark:bg-green-800/50"></div>
            <div className="w-1 h-12 bg-green-300 dark:bg-green-800/50"></div>
          </div>

          {/* AI / Output Layer */}
          <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-6 relative z-10">
            {/* Llama */}
            <div className="px-6 py-5 bg-white dark:bg-slate-800 border-2 border-purple-500 rounded-2xl shadow-md flex flex-col items-center text-center gap-2">
              <Cpu className="text-purple-500" size={24} />
              <span className="font-bold text-slate-900 dark:text-white">Llama 4 (Groq)</span>
              <span className="text-xs text-slate-500 uppercase font-bold tracking-widest">Marketing Strategy</span>
            </div>
            {/* Gemini */}
            <div className="px-6 py-5 bg-white dark:bg-slate-800 border-2 border-indigo-500 rounded-2xl shadow-md flex flex-col items-center text-center gap-2">
              <Bot className="text-indigo-500" size={24} />
              <span className="font-bold text-slate-900 dark:text-white">Gemini 2.5 Flash</span>
              <span className="text-xs text-slate-500 uppercase font-bold tracking-widest">Multimodal & Copy</span>
            </div>
            {/* FLUX */}
            <div className="px-6 py-5 bg-white dark:bg-slate-800 border-2 border-pink-500 rounded-2xl shadow-md flex flex-col items-center text-center gap-2">
              <Sparkles className="text-pink-500" size={24} />
              <span className="font-bold text-slate-900 dark:text-white">FLUX.1-schnell</span>
              <span className="text-xs text-slate-500 uppercase font-bold tracking-widest">Image Assets</span>
            </div>
          </div>

        </div>
      </section>





      {/* 8. The Roadmap */}
      <section id="roadmap" className="snap-start min-h-screen flex flex-col items-center justify-center px-6 relative bg-slate-50 dark:bg-slate-950 border-t border-slate-200 dark:border-slate-900 overflow-hidden transition-colors duration-500">
        <div className="absolute bottom-0 left-1/2 w-full max-w-4xl h-[400px] bg-indigo-900/5 dark:bg-indigo-900/10 rounded-full blur-[150px] -translate-x-1/2 pointer-events-none"></div>
        <div className="max-w-6xl w-full text-center mb-16 relative z-10">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-slate-900 dark:text-white">What's Next?</h2>
          <p className="text-xl text-slate-500 dark:text-slate-400">The roadmap for Campaign Copilot v2.0.</p>
        </div>

        <div className="max-w-5xl w-full grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10">
          <div className="bg-white dark:bg-slate-900/80 backdrop-blur-sm border border-slate-200 dark:border-slate-800 rounded-3xl p-10 flex flex-col items-center text-center hover:-translate-y-2 transition-transform duration-300 shadow-xl dark:hover:shadow-2xl hover:shadow-blue-900/20">
            <div className="w-20 h-20 rounded-full bg-blue-500/10 flex items-center justify-center mb-8 text-blue-600 dark:text-blue-400 border border-blue-500/20">
              <BellRing size={40} />
            </div>
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">1. Telegram Pulse Alerts</h3>
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed">Automated anomaly detection that sends immediate push notifications to managers on Telegram when newly uploaded datasets reveal significant statistical shifts in high-risk behavioral clusters.</p>
          </div>

          <div className="bg-white dark:bg-slate-900/80 backdrop-blur-sm border border-slate-200 dark:border-slate-800 rounded-3xl p-10 flex flex-col items-center text-center hover:-translate-y-2 transition-transform duration-300 shadow-xl dark:hover:shadow-2xl hover:shadow-purple-900/20">
            <div className="w-20 h-20 rounded-full bg-purple-500/10 flex items-center justify-center mb-8 text-purple-600 dark:text-purple-400 border border-purple-500/20">
              <LayoutDashboard size={40} />
            </div>
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">2. Dynamic Dashboards</h3>
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed">Evolving our hardcoded React dashboard components into a generalised UI engine that automatically generates beautiful, interactive visualisations tailored to the unique schema of any dataset uploaded.</p>
          </div>

          <div className="bg-white dark:bg-slate-900/80 backdrop-blur-sm border border-slate-200 dark:border-slate-800 rounded-3xl p-10 flex flex-col items-center text-center hover:-translate-y-2 transition-transform duration-300 shadow-xl dark:hover:shadow-2xl hover:shadow-emerald-900/20">
            <div className="w-20 h-20 rounded-full bg-emerald-500/10 flex items-center justify-center mb-8 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
              <Send size={40} />
            </div>
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">3. Scheduled Social Publishing</h3>
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed">Integrate directly with social media APIs like Instagram, LinkedIn, and X so users can schedule and publish their generated campaign assets straight from the platform, closing the loop from idea to live campaign without leaving the app.</p>
          </div>
        </div>

      </section>

      {/* 9. Product Demo */}
      <section id="demo" className="snap-start min-h-screen flex flex-col items-center justify-center px-4 md:px-10 bg-slate-50 dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800 transition-colors duration-500 py-20">
        <div className="max-w-6xl w-full text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-600 dark:text-blue-400 text-sm mb-6">
            <MonitorPlay size={16} />
            <span>Product Showcase</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-slate-900 dark:text-white leading-tight">See It In Action.</h2>
          <p className="text-xl text-slate-500 dark:text-slate-400 max-w-2xl mx-auto">Take a deep dive into the Campaign Copilot workflow and see how we unify strategy and creativity.</p>
        </div>

        <div className="w-full max-w-6xl rounded-2xl overflow-hidden border border-slate-300 dark:border-slate-800 bg-[#0F172A] shadow-[0_50px_100px_-20px_rgba(0,0,0,0.5)] relative group transition-all duration-700 ease-out flex flex-col aspect-video">
          {/* MacOS-Style Header */}
          <div className="h-10 bg-slate-900/80 backdrop-blur-md flex items-center px-5 gap-3 z-20 shrink-0 border-b border-white/5">
            <div className="flex gap-2">
              <div className="w-3 h-3 rounded-full bg-[#FF5F56] shadow-inner"></div>
              <div className="w-3 h-3 rounded-full bg-[#FFBD2E] shadow-inner"></div>
              <div className="w-3 h-3 rounded-full bg-[#27C93F] shadow-inner"></div>
            </div>
            <div className="flex-1 flex justify-center mr-12">
              <div className="bg-white/5 text-[10px] text-slate-400 px-10 py-1 rounded-md text-center truncate font-medium tracking-tight border border-white/5">
                campaign-copilot-demo.mp4
              </div>
            </div>
          </div>

          {/* Video Area */}
          <div className="flex-1 relative bg-slate-950 overflow-hidden">
            {!isPlaying ? (
              <div
                onClick={() => setIsPlaying(true)}
                className="absolute inset-0 z-10 flex flex-col items-center justify-center cursor-pointer group overflow-hidden"
              >
                {/* YouTube Thumbnail Background */}
                <img
                  src="https://img.youtube.com/vi/1iUbkUupeLw/maxresdefault.jpg"
                  alt="Demo Thumbnail"
                  className="absolute inset-0 w-full h-full object-cover opacity-40 group-hover:opacity-50 group-hover:scale-105 transition-all duration-700 ease-in-out"
                />

                {/* Overlay Gradient */}
                <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-[1px] group-hover:backdrop-blur-0 transition-all duration-500"></div>

                <div className="z-20 w-24 h-24 bg-white/10 hover:bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center mb-6 shadow-2xl group-hover:scale-110 transition-all duration-500 border border-white/20">
                  <MonitorPlay size={40} className="text-white fill-white/20 ml-1.5" />
                </div>
                <h3 className="z-20 text-3xl font-black text-white mb-2 tracking-tighter uppercase italic">Launch Demo</h3>
                <p className="z-20 text-white/50 text-[10px] font-bold uppercase tracking-[0.2em]">Play Video Demo</p>
              </div>
            ) : (
              <iframe
                className="absolute inset-0 w-full h-full border-none"
                src="https://www.youtube.com/embed/DtnJDMi-FLY?rel=0&modestbranding=1"
                title="Campaign Copilot Demo"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              ></iframe>
            )}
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
