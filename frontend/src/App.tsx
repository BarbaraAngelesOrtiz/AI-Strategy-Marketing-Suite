import { useState, useEffect } from 'react';
import { Presentation } from 'lucide-react';
import CampaignBuilder from './components/CampaignBuilder';
import Showcase from './components/Showcase';

export default function App() {
  const [view, setView] = useState<'showcase' | 'builder'>('showcase');

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '');
      if (hash === 'builder') setView('builder');
      else if (hash === 'showcase' || hash === '') setView('showcase');
    };

    // Initial check
    handleHashChange();

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const changeView = (newView: 'showcase' | 'builder') => {
    setView(newView);
    window.location.hash = newView;
  };

  if (view === 'showcase') {
    return <Showcase onLaunchApp={() => changeView('builder')} />;
  }

  return (
    <div className="w-full min-h-screen flex flex-col relative font-sans overflow-hidden">

      {/* --- BACKGROUND LAYER --- */}
      <div
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat blur-sm scale-105"
        style={{
          backgroundImage: `linear-gradient(rgba(15, 23, 42, 0.85), rgba(15, 23, 42, 0.65)), url('https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop')`
        }}
      />

      {/* --- TOP NAVBAR --- */}
      <nav className="bg-white/5 backdrop-blur-xl border-b border-white/10 px-8 py-5 flex items-center justify-between z-20">
        <div className="flex items-center gap-4">
          {/* Logo & Main Title */}
          <div className="flex items-center gap-3">
            <img src="/favicon.png" alt="Logo" className="w-8 h-8 object-contain translate-y-1" />
            <h1 className="text-xl font-black text-white tracking-widest uppercase italic mt-1 leading-none">
              Campaign Copilot
            </h1>
          </div>

          {/* Tagline Divider & Text */}
          <div className="hidden md:flex items-center gap-4">
            <div className="h-4 w-[1px] bg-white/20"></div>
            <p className="text-[10px] text-slate-400 font-bold italic tracking-tight uppercase opacity-80">
              Where brand vision meets creative execution.
            </p>
          </div>
        </div>

        {/* Navigation to Showcase */}
        <button
          onClick={() => changeView('showcase')}
          className="flex items-center gap-2 text-sm text-slate-300 hover:text-white px-3 py-1.5 rounded-md hover:bg-white/10 transition-colors"
        >
          <Presentation size={16} />
          <span className="hidden sm:inline">View Pitch Deck</span>
        </button>
      </nav>

      {/* --- MAIN CONTENT --- */}
      <main className="flex-1 overflow-y-auto relative z-30">
        <CampaignBuilder />
      </main>
    </div>
  );
}