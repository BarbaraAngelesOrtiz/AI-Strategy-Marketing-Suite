import React, { useRef, useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { ShoppingCart, DollarSign, Clock, Download, TrendingUp, Users } from 'lucide-react';
import html2canvas from 'html2canvas';

// Hardcoded for demo/dynamic purposes. In production this would be fed by context or props.
const rfmSegments = [
  { name: 'VIP Spenders', recency: 15, frequency: 12, monetary: 3500, color: '#10B981' },
  { name: 'Brand Loyalists', recency: 25, frequency: 8, monetary: 1200, color: '#3B82F6' },
  { name: 'Recent Shoppers', recency: 5, frequency: 2, monetary: 150, color: '#8B5CF6' },
  { name: 'At-Risk Customers', recency: 90, frequency: 4, monetary: 400, color: '#F59E0B' },
  { name: 'Churned', recency: 180, frequency: 1, monetary: 50, color: '#EF4444' }
];

const RetailDashboard: React.FC = () => {
  const dashboardRef = useRef<HTMLDivElement>(null);
  const [activeSegment, setActiveSegment] = useState(rfmSegments[0]);

  const handleDownload = async () => {
    if (!dashboardRef.current) return;
    try {
      const canvas = await html2canvas(dashboardRef.current, { backgroundColor: '#ffffff', scale: 2 });
      const dataUrl = canvas.toDataURL('image/png');
      const link = document.createElement('a');
      link.href = dataUrl;
      link.download = `retail_insights_${new Date().getTime()}.png`;
      link.click();
    } catch (error) {
      console.error("Failed to download insights:", error);
    }
  };

  return (
    <div ref={dashboardRef} className="p-0 font-sans text-slate-800 animate-in fade-in zoom-in-95 duration-500 bg-slate-50 relative">
      <header className="mb-6 flex justify-between items-center p-4">
        <div className="border-l-4 border-blue-500 pl-4">
          <h2 className="text-xl font-black text-blue-900 uppercase tracking-tight flex items-center gap-2">
            <ShoppingCart size={20} /> Retail Sales Insights
          </h2>
          <p className="text-[11px] text-slate-500 font-bold uppercase tracking-widest mt-1">
            Retail Sales Insights (RFM Segmentation)
          </p>
        </div>
        <button
          data-html2canvas-ignore="true"
          onClick={handleDownload}
          className="flex items-center gap-2 px-4 py-2.5 bg-blue-600 text-white rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-blue-700 transition-colors shadow-sm"
        >
          <Download size={14} /> Save Insights
        </button>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

        {/* --- LEFT COLUMN: METRICS --- */}
        <section className="lg:col-span-5 bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex flex-col justify-between">
          <div>
            <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4 flex items-center gap-1.5">
              <Users size={14} className="text-blue-500" /> Pre-Defined Business Cohorts: {activeSegment.name}
            </h3>

            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 bg-blue-50/50 rounded-xl border border-blue-100">
                <div className="flex items-center gap-3">
                  <Clock className="text-blue-500" size={18} />
                  <div>
                    <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest">Recency</p>
                    <p className="text-sm font-bold text-slate-800">{activeSegment.recency} Days Ago</p>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between p-3 bg-emerald-50/50 rounded-xl border border-emerald-100">
                <div className="flex items-center gap-3">
                  <TrendingUp className="text-emerald-500" size={18} />
                  <div>
                    <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest">Frequency</p>
                    <p className="text-sm font-bold text-slate-800">{activeSegment.frequency} Purchases</p>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between p-3 bg-purple-50/50 rounded-xl border border-purple-100">
                <div className="flex items-center gap-3">
                  <DollarSign className="text-purple-500" size={18} />
                  <div>
                    <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest">Monetary Value</p>
                    <p className="text-sm font-bold text-slate-800">${activeSegment.monetary}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6">
            <h3 className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-2">Select Pre-Defined Business Cohort:</h3>
            <div className="flex flex-wrap gap-2">
              {rfmSegments.map(seg => (
                <button
                  key={seg.name}
                  onClick={() => setActiveSegment(seg)}
                  className={`px-3 py-1.5 text-[9px] font-black uppercase tracking-widest rounded-md border transition-all ${activeSegment.name === seg.name ? 'bg-slate-800 text-white border-slate-800' : 'bg-white text-slate-500 border-slate-200 hover:border-slate-400'}`}
                >
                  {seg.name}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* --- RIGHT COLUMN: CHART --- */}
        <div className="lg:col-span-7 space-y-6">
          <section className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm h-full min-h-[300px] flex flex-col">
            <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4 flex items-center gap-1.5">
              <TrendingUp size={14} className="text-blue-500" /> Monetary Value by Segment
            </h3>
            <div className="flex-1 w-full min-h-[250px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={rfmSegments} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <XAxis dataKey="name" fontSize={9} tick={{ fontWeight: 'bold' }} interval={0} angle={-15} textAnchor="end" height={50} />
                  <YAxis fontSize={9} tickFormatter={(val) => `$${val}`} />
                  <Tooltip
                    cursor={{ fill: '#f1f5f9' }}
                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)', fontSize: '10px' }}
                    formatter={(value: number) => [`$${value}`, 'Monetary Value']}
                  />
                  <Bar dataKey="monetary" radius={[4, 4, 0, 0]}>
                    {rfmSegments.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default RetailDashboard;
