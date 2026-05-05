import React, { useState, ChangeEvent, useRef } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { LayoutDashboard, Activity, Users, Info, Download } from 'lucide-react';
import html2canvas from 'html2canvas';
import { modelWeights, modelIntercept, syntheticProfiles } from '../constants/modelData';

interface Inputs {
  [key: string]: number;
}

interface ChartDataItem {
  name: string;
  value: number;
}

const MentalHealthDashboard: React.FC = () => {
  const [inputs, setInputs] = useState<Inputs>(syntheticProfiles[0].inputs);
  const dashboardRef = useRef<HTMLDivElement>(null);

  const handleDownload = async () => {
    if (!dashboardRef.current) return;
    try {
      const canvas = await html2canvas(dashboardRef.current, { backgroundColor: '#ffffff', scale: 2 });
      const dataUrl = canvas.toDataURL('image/png');
      const link = document.createElement('a');
      link.href = dataUrl;
      link.download = `strategic_insights_${new Date().getTime()}.png`;
      link.click();
    } catch (error) {
      console.error("Failed to download insights:", error);
    }
  };

  const calculateComfort = (): string => {
    let z: number = modelIntercept;
    Object.keys(modelWeights).forEach((key) => {
      z += (modelWeights as any)[key] * (inputs[key] || 0);
    });
    const prob = 1 / (1 + Math.exp(-z));
    return (prob * 100).toFixed(1);
  };

  const chartData: ChartDataItem[] = Object.entries(modelWeights)
    .map(([name, value]) => ({
      name,
      value: parseFloat((value as number).toFixed(3))
    }))
    .sort((a, b) => Math.abs(b.value) - Math.abs(a.value));

  const comfortScore = calculateComfort();

  const handleInputChange = (key: string, e: ChangeEvent<HTMLInputElement>) => {
    setInputs({ ...inputs, [key]: parseFloat(e.target.value) });
  };

  return (

    <div ref={dashboardRef} className="p-0 font-sans text-slate-800 animate-in fade-in zoom-in-95 duration-500 bg-slate-50 relative">

      {/* SIMPLIFIED HEADER*/}
      <header className="mb-6 flex justify-between items-center p-4">
        <div className="border-l-4 border-indigo-500 pl-4">
          <h2 className="text-xl font-black text-indigo-900 uppercase tracking-tight flex items-center gap-2">
            <Activity size={20} /> Strategic Wellbeing Insights
          </h2>
          <p className="text-[11px] text-slate-500 font-bold uppercase tracking-widest mt-1">
            Strategic Wellbeing Simulation based on Logistic Regression
          </p>
        </div>
        <button
          data-html2canvas-ignore="true"
          onClick={handleDownload}
          className="flex items-center gap-2 px-4 py-2.5 bg-indigo-600 text-white rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-indigo-700 transition-colors shadow-sm"
        >
          <Download size={14} /> Save Insights
        </button>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

        {/* --- SECTION 1: WHAT-IF SIMULATOR --- */}
        <section className="lg:col-span-5 bg-white p-5 rounded-2xl border border-slate-100 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
              <LayoutDashboard size={14} className="text-indigo-500" /> Strategic Wellbeing Simulator
            </h3>
            <div className="group relative">
              <Info size={14} className="text-slate-300 cursor-help" />
              <div className="absolute bottom-full right-0 mb-2 opacity-0 group-hover:opacity-100 transition-opacity w-48 p-2 bg-slate-900 text-white text-[9px] rounded-lg z-50">
                Adjust the weights to simulate organizational changes.
              </div>
            </div>
          </div>

          <div className="mb-6 text-center bg-indigo-50/50 p-4 rounded-xl border border-indigo-100">
            <p className="text-[9px] font-black text-indigo-400 uppercase tracking-widest mb-1">Predicted Comfort Probability</p>
            <p className={`text-5xl font-black ${Number(comfortScore) > 50 ? 'text-emerald-500' : 'text-rose-500'}`}>
              {comfortScore}%
            </p>
          </div>

          <div className="space-y-4 max-h-[320px] overflow-y-auto pr-2 custom-scrollbar">
            {Object.keys(modelWeights).map((key) => (
              <div key={key} className="flex flex-col">
                <div className="flex justify-between text-[10px] mb-1 font-bold uppercase tracking-tighter">
                  <span className="text-slate-600">{key.replace(/_/g, ' ')}</span>
                  <span className="text-indigo-600">{(inputs[key] || 0).toFixed(2)}</span>
                </div>
                <input
                  type="range" min="0" max="1" step="0.01"
                  value={inputs[key] || 0}
                  onChange={(e) => handleInputChange(key, e)}
                  className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                />
              </div>
            ))}
          </div>
        </section>

        {/* --- RIGHT COLUMN --- */}
        <div className="lg:col-span-7 space-y-6">

          {/* SECTION 2: DRIVER RADAR */}
          <section className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm">
            <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4 flex items-center gap-1.5">
              <Activity size={14} className="text-indigo-500" /> Key Risk Drivers (Coefficients)
            </h3>
            <div style={{ height: '200px', width: '100%' }}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData} layout="vertical">
                  <XAxis type="number" hide />
                  <YAxis dataKey="name" type="category" width={100} fontSize={9} tick={{ fontWeight: 'bold' }} />
                  <Tooltip
                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)', fontSize: '10px' }}
                  />
                  <Bar dataKey="value" radius={[0, 4, 4, 0]}>
                    {chartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.value > 0 ? '#10B981' : '#F43F5E'} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </section>

          {/* SECTION 3: PERSONA QUICK SELECT */}
          <section className="bg-slate-50/50 p-5 rounded-2xl border border-dashed border-slate-200">
            <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3 flex items-center gap-1.5">
              <Users size={14} className="text-indigo-500" /> Pre-Defined Business Cohorts
            </h3>
            <div className="flex gap-2">
              {syntheticProfiles.map((profile) => (
                <button
                  key={profile.id}
                  onClick={() => setInputs(profile.inputs)}
                  className="flex-1 p-2 bg-white border border-slate-200 rounded-lg hover:border-indigo-500 hover:text-indigo-600 transition-all text-[9px] font-black uppercase tracking-widest shadow-sm"
                >
                  {profile.name}
                </button>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default MentalHealthDashboard;