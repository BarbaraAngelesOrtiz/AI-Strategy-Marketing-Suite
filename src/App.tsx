import { useState } from 'react';
import { Zap } from 'lucide-react';
import SparkStudio from './components/SparkStudio';
import PersonaPilot from './components/PersonaPilot';


/**
 * Campaign Copilot: Root Application Component
 * * Acts as the primary layout wrapper and navigation controller. 
 * Manages the global state for switching between the 'Spark Studio' (Creative) 
 * and 'Persona Pilot' (Data-Driven) operational modes.
 */
export default function CampaignCopilot() {
  // --- State Configuration ---
  // Tracks the active functional module within the main viewport
  const [activeMode, setActiveMode] = useState<'spark' | 'pilot'>('spark');

  return (
    <div className="w-full min-h-screen flex flex-col relative font-sans overflow-hidden">

      {/* --- 1. VISUAL BACKGROUND LAYER --- 
          Implements a blurred glassmorphism aesthetic using a dark gradient 
          overlay and localized blurring for high-contrast readability. */}
      <div
        // Changed blur-lg to blur-md here
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat blur-sm scale-105"
        style={{
          backgroundImage: `linear-gradient(rgba(15, 23, 42, 0.7), rgba(15, 23, 42, 0.5)), url('https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop')`
        }}
      />

      {/* --- 2. GLOBAL NAVIGATION BAR --- 
          Contains the branding assets and the primary module toggle switch. */}
      <nav className="bg-white/5 backdrop-blur-xl border-b border-white/10 px-8 py-4 flex items-center justify-between z-20">

        {/* Branding & Logo Section */}
        <div className="flex items-center gap-2">
          <Zap className="text-blue-400" size={24} />
          <h1 className="text-xl font-black text-white tracking-widest uppercase italic">Campaign Copilot</h1>
        </div>

        {/* Module Switcher Tab System */}
        <div className="flex bg-slate-900/50 p-1 rounded-xl border border-white/10">
          <button
            onClick={() => setActiveMode('spark')}
            className={`px-6 py-2 rounded-lg text-xs font-black transition-all ${activeMode === 'spark' ? 'bg-blue-600 text-white shadow-lg' : 'text-slate-400 hover:text-white'}`}
          >
            SPARK STUDIO
          </button>
          <button
            onClick={() => setActiveMode('pilot')}
            className={`px-6 py-2 rounded-lg text-xs font-black transition-all ${activeMode === 'pilot' ? 'bg-indigo-600 text-white shadow-lg' : 'text-slate-400 hover:text-white'}`}
          >
            PERSONA PILOT
          </button>
        </div>
      </nav>

      {/* --- 3. DYNAMIC CONTENT VIEWPORT --- 
          Conditionally renders the active module based on user selection. */}
      <main className="flex-1 overflow-hidden relative z-10">
        {activeMode === 'spark' ? <SparkStudio /> : <PersonaPilot />}
      </main>
    </div>
  );
}