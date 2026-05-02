import { useState, useEffect } from 'react';
import { Megaphone, Presentation, LayoutDashboard } from 'lucide-react';
import CampaignBuilder from './components/CampaignBuilder';
import Showcase from './components/Showcase';
import StrategicDashboard from './components/StrategicDashboard';

type View = 'showcase' | 'builder' | 'dashboard';

export default function App() {
  const [view, setView] = useState<View>('showcase');

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '') as View;
      if (['showcase', 'builder', 'dashboard'].includes(hash)) {
        setView(hash);
      } else {
        setView('showcase');
      }
    };

    handleHashChange();
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const changeView = (newView: View) => {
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
          <div className="flex items-center gap-2">
            <Megaphone className="text-blue-400 fill-blue-400/20" size={24} />
            <h1 className="text-xl font-black text-white tracking-widest uppercase italic">
              Campaign Copilot
            </h1>
          </div>

          <div className="hidden md:flex items-center gap-4">
            <div className="h-4 w-[1px] bg-white/20"></div>
            <p className="text-[10px] text-slate-400 font-bold italic tracking-tight uppercase opacity-80">
              Audience intelligence meets strategic workforce wellbeing.
            </p>
          </div>
        </div>

        {/* Navigation Buttons */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => changeView('builder')}
            className={`flex items-center gap-2 text-sm px-3 py-1.5 rounded-md transition-all ${
              view === 'builder' || view === 'dashboard'
                ? 'bg-blue-600 text-white shadow-lg'
                : 'text-slate-300 hover:text-white hover:bg-white/10'
            }`}
          >
            <LayoutDashboard size={16} />
            <span className="hidden sm:inline">App Workspace</span>
          </button>

          <button
            onClick={() => changeView('showcase')}
            className="flex items-center gap-2 text-sm text-slate-300 hover:text-white px-3 py-1.5 rounded-md hover:bg-white/10 transition-colors"
          >
            <Presentation size={16} />
            <span className="hidden sm:inline">View Pitch Deck</span>
          </button>
        </div>
      </nav>

      {/* --- MAIN CONTENT --- */}
      <main className="flex-1 overflow-y-auto relative z-10">
        <div className="container mx-auto p-6 space-y-12">
          {/* Integrated Sections */}
          <div className="animate-in fade-in duration-700">
            <CampaignBuilder />
          </div>
          
          <div className="border-t border-white/10 pt-12 animate-in fade-in slide-in-from-bottom-4 duration-1000">
            <StrategicDashboard />
          </div>
        </div>
      </main>

    </div>
  );
}