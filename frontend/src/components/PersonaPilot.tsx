import { useState } from 'react';
import { Copy, Check, Zap, Upload, BarChart3, Search, Download } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

/**
 * Persona Pilot Component
 * Orchestrates a two-step marketing workflow:
 * 1. Statistical Analysis: Behavioral clustering of CSV datasets.
 * 2. Strategic Generation: Data-driven campaign creation based on identified personas.
 */

export default function PersonaPilot() {
  // --- State Configuration ---
  const [formData, setFormData] = useState({
    productName: '',
    key_description: '', // Serves as the 'Data Insights' bridge to the generative engine
    occasion: '',        // Note: Retained for schema parity with Spark Studio
    strategicGoal: 'Retention',
    targetAudience: '',  // Stores the identifier of the selected behavioral cluster
    format: 'Email Campaign',
    csvData: '',
    toneMode: 'preset' as 'preset' | 'reference',
    tonePreset: 'Professional',
    toneSampleText: '',
    toneFileBase64: '',
    colorMode: 'preset' as 'preset' | 'reference',
    colorPreset: 'Vibrant & Modern',
    colorImageBase64: '' as string,
  });

  const [availablePersonas, setAvailablePersonas] = useState<{ name: string, description: string }[]>([]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [generatedContent, setGeneratedContent] = useState('');
  const [chartImage, setChartImage] = useState('');
  const [creativeImage, setCreativeImage] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [copied, setCopied] = useState(false);
  const [enrichedCsv, setEnrichedCsv] = useState('');

  // --- Aesthetic Constants ---
  const COLOR_PROFILES = [
    { name: 'Soft Pastel', keywords: 'Dreamy pastel palette, soft desaturated pinks, mint, and lavender, airy lighting, high-key' },
    { name: 'Vibrant & Modern', keywords: 'High saturation, bold primary colors, electric blues, clean and energetic' },
    { name: 'Minimalist Corporate', keywords: 'Monochromatic with navy accents, clean whites, professional grey scale, high-end tech vibe' },
    { name: 'Luxury Gold', keywords: 'Deep charcoal and matte black background, shimmering metallic gold accents, dramatic rim lighting' },
    { name: 'Cyberpunk Noir', keywords: 'Neon cyan and magenta, dark rainy atmosphere, high contrast, glowing futuristic aesthetics' },
    { name: 'Earth & Organic', keywords: 'Terracotta, sage green, and warm beige, natural sunlight, matte textures, eco-friendly vibe' },
    { name: 'Retro Pop', keywords: '1970s vintage warmth, faded grain, mustard yellow and burnt orange, nostalgic film look' }
  ];

  /**
   * Phase 1: Statistical Analysis
   * Sends raw CSV data to the backend for K-Means clustering and PCA mapping.
   */
  const handleAnalyze = async () => {
    if (!formData.csvData) return alert("Please upload a CSV dataset first.");
    setIsAnalyzing(true);
    try {
      const API_BASE_URL = import.meta.env.VITE_API_URL;

      const res = await fetch(`${API_BASE_URL}/api/persona-pilot/analyze`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ csvData: formData.csvData }),
      });
      const data = await res.json();
      setAvailablePersonas(data.personas);
      setChartImage(data.cluster_map); // Shows the Behavioral Map result immediately
      setEnrichedCsv(data.enriched_csv); 
    } catch (e) {
      alert("Analysis failed. Ensure backend is running.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  /**
   * Helper function to download generated AI assets
   */
  const handleDownloadAsset = (imageBase64: string, prefix: string) => {
    if (!imageBase64) return;
    const link = document.createElement('a');
    link.href = imageBase64;
    link.download = `${prefix}_${new Date().getTime()}.jpg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };
  
  /**
   * Phase 2: Strategic Generation
   * Combines behavioral insights with creative parameters to produce the final campaign.
   */
  const handleGenerate = async () => {
    setIsGenerating(true);
    try {
      // This tells Vite to use localhost when you test on your computer, 
      // but to use your Hugging Face URL when it runs on Vercel!
      const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";

      const response = await fetch(`${API_BASE_URL}/api/persona-pilot/generate`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await response.json();
      setGeneratedContent(data.generated_copy);
      if (data.image_url) setCreativeImage(data.image_url);
    } catch (e) {
      alert("Backend connection failed.");
    } finally {
      setIsGenerating(false);
    }
  };

  /**
   * Helper function to download the generated chart/image to the user's local machine.
   */
  const handleDownloadChart = () => {
    if (!chartImage) return;

    const link = document.createElement('a');
    link.href = chartImage;
    link.download = `persona_segmentation_map_${new Date().getTime()}.png`;

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  /**
   * Helper function to download the enriched CSV data
   */
  const handleDownloadCsv = () => {
    if (!enrichedCsv) return;
    const blob = new Blob([enrichedCsv], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `segmented_audience_${new Date().getTime()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="flex h-full p-8 gap-8">

      {/* --- Input Configuration Panel --- */}
      <div className={`${generatedContent ? 'w-[45%]' : 'w-full max-w-2xl mx-auto'} overflow-y-auto transition-all duration-500`}>
        <div className="bg-white/95 rounded-3xl shadow-2xl p-8 border border-white">
          <h2 className="text-2xl font-black text-slate-900 mb-6 uppercase tracking-tight flex items-center gap-2">
            <BarChart3 className="text-indigo-600" /> PERSONA PILOT
          </h2>

          <div className="space-y-5">
            {/* Product Name */}
            <div>
              <label className="text-[10px] font-black text-slate-400 mb-2 uppercase tracking-widest block">Product / Service Name</label>
              <input
                value={formData.productName}
                onChange={(e) => setFormData({ ...formData, productName: e.target.value })}
                placeholder="e.g., Artisan Ice Cream, Mental Health Awareness"
                className="w-full px-4 py-3 border border-slate-200 rounded-xl bg-slate-50 font-bold outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            {/* Data Ingestion Row */}
            <div className="flex gap-4">
              <div className="flex-1 relative p-4 bg-indigo-50 border-2 border-dashed border-indigo-200 rounded-2xl flex flex-col items-center justify-center gap-1 hover:bg-indigo-100 transition-all cursor-pointer">
                <Upload size={18} className="text-indigo-400" />
                <span className="text-[10px] font-black text-indigo-600 uppercase tracking-widest">
                  {formData.csvData ? "Dataset Loaded ✓" : "Upload Dataset (CSV)"}
                </span>
                <input
                  type="file"
                  accept=".csv"
                  className="absolute inset-0 opacity-0 cursor-pointer"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) {
                      const reader = new FileReader();
                      reader.onload = (event) => setFormData({ ...formData, csvData: event.target?.result as string });
                      reader.readAsText(file);
                    }
                  }}
                />
              </div>
              <button
                onClick={handleAnalyze}
                disabled={!formData.csvData || isAnalyzing}
                className="px-6 bg-slate-900 text-white rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-slate-800 disabled:opacity-50 flex items-center gap-2"
              >
                {isAnalyzing ? "Analyzing..." : <><Search size={14} /> Analyze Behavior</>}
              </button>
            </div>

            {/* Strategy & Dynamic Segmentation */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-[10px] font-black text-slate-400 mb-2 uppercase tracking-widest block">Growth Objective</label>
                <select
                  value={formData.strategicGoal}
                  onChange={(e) => setFormData({ ...formData, strategicGoal: e.target.value })}
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl bg-slate-50 font-bold outline-none"
                >
                  <option>Retention</option>
                  <option>Acquisition</option>
                  <option>Re-Engagement</option>
                  <option>Awareness</option>
                </select>
              </div>
              <div>
                <label className="text-[10px] font-black text-slate-400 mb-2 uppercase tracking-widest block">Target Segment</label>
                {availablePersonas.length > 0 ? (
                  <select
                    value={formData.targetAudience}
                    onChange={(e) => {
                      const selectedName = e.target.value;
                      // Find the full persona object that matches the selected name
                      const selectedProfile = availablePersonas.find(p => p.name === selectedName);

                      setFormData({
                        ...formData,
                        targetAudience: selectedName,
                        // Auto-fill the description box with the AI's insights
                        key_description: selectedProfile ? selectedProfile.description : formData.key_description
                      });
                    }}
                    className="w-full px-4 py-3 border-2 border-indigo-500 rounded-xl bg-indigo-50 font-bold text-indigo-700 outline-none animate-pulse-subtle"
                  >
                    <option value="">Select Cluster Persona...</option>
                    {availablePersonas.map((p) => (
                      <option key={p.name} value={p.name}>{p.name}</option>
                    ))}
                  </select>
                ) : (
                  <input
                    value={formData.targetAudience}
                    onChange={(e) => setFormData({ ...formData, targetAudience: e.target.value })}
                    className="w-full px-4 py-3 border border-slate-200 rounded-xl bg-slate-50 outline-none focus:ring-2 focus:ring-indigo-500"
                    placeholder="e.g., Families (or upload CSV)"
                  />
                )}
              </div>
            </div>

            {/* Contextual Insights Bridge */}
            <div>
              <label className="text-[10px] font-black text-slate-400 mb-2 uppercase tracking-widest block">Data Insights (Bridge to Creative)</label>
              <textarea
                value={formData.key_description}
                onChange={(e) => setFormData({ ...formData, key_description: e.target.value })}
                rows={2}
                className="w-full px-4 py-3 border border-slate-200 rounded-xl bg-slate-50 text-sm outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
                placeholder="Summarize behavioral insights..."
              />
            </div>

            {/* Format Selection */ }
            <div>
              <label className="text-[10px] font-black text-slate-400 mb-2 uppercase tracking-widest block">Output Format</label>
              <select value={formData.format} onChange={(e) => setFormData({ ...formData, format: e.target.value })} className="w-full px-4 py-3 border border-slate-200 rounded-xl bg-slate-50 font-bold mb-3 outline-none">
                <option>Email Campaign</option>
                <option>LinkedIn Post</option>
                <option>Social Media Ad (FB/IG)</option>
                <option>Print Flyer / Poster</option>
              </select>
            </div>

            {/* Visual Identity Section */}
            <div className="pt-4 border-t border-slate-100">
              <label className="text-[10px] font-black text-slate-400 mb-3 block tracking-widest uppercase">Color Profile</label>
              <div className="flex gap-2 p-1 bg-slate-100 rounded-xl mb-3">
                <button onClick={() => setFormData({ ...formData, colorMode: 'preset' })} className={`flex-1 py-2 rounded-lg text-[10px] font-black transition-all ${formData.colorMode === 'preset' ? 'bg-white shadow-sm text-indigo-600' : 'text-slate-500'}`}>PRESET</button>
                <button onClick={() => setFormData({ ...formData, colorMode: 'reference' })} className={`flex-1 py-2 rounded-lg text-[10px] font-black transition-all ${formData.colorMode === 'reference' ? 'bg-white shadow-sm text-indigo-600' : 'text-slate-500'}`}>REFERENCE</button>
              </div>
              {formData.colorMode === 'preset' ? (
                <select value={formData.colorPreset} onChange={(e) => setFormData({ ...formData, colorPreset: e.target.value })} className="w-full px-4 py-3 border border-slate-200 rounded-xl bg-slate-50 font-bold outline-none">
                  {COLOR_PROFILES.map((p) => <option key={p.name}>{p.name}</option>)}
                </select>
              ) : (
                <div className="relative border-2 border-dashed border-indigo-200 rounded-xl p-4 text-center bg-slate-50/50 hover:border-indigo-400 transition-colors">
                  <Upload size={20} className="mx-auto mb-2 text-slate-400" />
                  <p className="text-[10px] font-bold text-slate-600 uppercase">{formData.colorImageBase64 ? "Color Profile Loaded ✓" : "Upload Color Profile Reference"}</p>
                  <input type="file" accept="image/*" className="absolute inset-0 opacity-0 cursor-pointer" onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) {
                      const reader = new FileReader();
                      reader.onloadend = () => setFormData({ ...formData, colorImageBase64: reader.result as string });
                      reader.readAsDataURL(file);
                    }
                  }}
                  />
                </div>
              )}
            </div>

            {/* Tone Identity Section */}
            <div className="pt-4 border-t border-slate-100">
              <label className="text-[10px] font-black text-slate-400 mb-3 block tracking-widest uppercase">Brand Tone</label>
              <div className="flex gap-2 p-1 bg-slate-100 rounded-xl mb-3">
                <button onClick={() => setFormData({ ...formData, toneMode: 'preset' })} className={`flex-1 py-2 rounded-lg text-[10px] font-black transition-all ${formData.toneMode === 'preset' ? 'bg-white shadow-sm text-indigo-600' : 'text-slate-500'}`}>PRESET</button>
                <button onClick={() => setFormData({ ...formData, toneMode: 'reference' })} className={`flex-1 py-2 rounded-lg text-[10px] font-black transition-all ${formData.toneMode === 'reference' ? 'bg-white shadow-sm text-indigo-600' : 'text-slate-500'}`}>REFERENCE</button>
              </div>
              {formData.toneMode === 'preset' ? (
                <select value={formData.tonePreset} onChange={(e) => setFormData({ ...formData, tonePreset: e.target.value })} className="w-full px-4 py-3 border border-slate-200 rounded-xl bg-slate-50 font-bold mb-3 outline-none">
                  <option>Professional</option><option>Bold & Aggressive</option><option>Witty & Playful</option><option>Empathetic & Soft</option><option>Luxury & Sophisticated</option>
                </select>
              ) : (
                <div className="space-y-3 mb-3">
                  <div className="relative border-2 border-dashed border-indigo-200 rounded-xl p-4 text-center bg-slate-50/50 hover:border-indigo-400 transition-colors">
                    <Upload size={20} className="mx-auto mb-2 text-slate-400" />
                    <p className="text-[10px] font-bold text-slate-600 uppercase">{formData.toneFileBase64 ? "Tone Guide Loaded ✓" : "Upload Tone Reference"}</p>
                    <input type="file" className="absolute inset-0 opacity-0 cursor-pointer" onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) {
                        const reader = new FileReader();
                        reader.onloadend = () => setFormData({ ...formData, toneFileBase64: reader.result as string });
                        reader.readAsDataURL(file);
                      }
                    }}
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Final Execution Trigger */}
            <button onClick={handleGenerate} disabled={isGenerating} className="w-full py-4 rounded-xl text-white font-black uppercase tracking-widest bg-indigo-600 hover:bg-indigo-700 shadow-xl flex items-center justify-center gap-3 active:scale-95 transition-transform disabled:opacity-50">
              {isGenerating ? <Zap className="animate-spin" /> : <Zap size={20} />} {isGenerating ? 'GENERATING...' : 'GENERATE CAMPAIGN'}
            </button>
          </div>
        </div>
      </div>

      {/* --- Strategic Results Panel --- */}
      {generatedContent && (
        <div className="flex-1 bg-white/95 rounded-3xl p-10 overflow-y-auto shadow-2xl">
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-3xl font-black text-slate-900 tracking-tighter uppercase italic">Intelligent Campaign</h3>
            <button onClick={() => { navigator.clipboard.writeText(generatedContent); setCopied(true); setTimeout(() => setCopied(false), 2000) }} className="p-3 bg-slate-900 text-white rounded-full hover:bg-slate-800 transition-colors shadow-lg">
              {copied ? <Check size={18} /> : <Copy size={18} />}
            </button>
          </div>

          {/* Enriched Data Export (Download Only) */}
          {enrichedCsv && (
            <div className="mb-4 p-5 bg-emerald-50/50 rounded-2xl border border-emerald-100 flex items-center justify-between">
              <div>
                <p className="text-xs font-black text-slate-700 uppercase tracking-widest mb-1">Segmented Audience Dataset</p>
                <p className="text-[10px] text-slate-500 font-medium">Original data enriched with AI Persona assignments.</p>
              </div>
              <button
                onClick={handleDownloadCsv}
                className="flex items-center gap-2 px-4 py-2 bg-emerald-600 text-white rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-emerald-700 transition-colors shadow-md active:scale-95"
              >
                <Download size={14} /> Export CSV
              </button>
            </div>
          )}

          {/* Statistical Visualization (Download Only*/}
          {chartImage && (
            <div className="mb-8 p-5 bg-indigo-50/50 rounded-2xl border border-indigo-100 flex items-center justify-between">
              <div>
                <p className="text-xs font-black text-slate-700 uppercase tracking-widest mb-1">Behavioral Segmentation Map</p>
                <p className="text-[10px] text-slate-500 font-medium">Cluster analysis complete. Chart is ready for export.</p>
              </div>
              <button
                onClick={handleDownloadChart}
                className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-indigo-700 transition-colors shadow-md active:scale-95"
              >
                <Download size={14} /> Download Chart
              </button>
            </div>
          )}

          {/* AI-Generated Visual Asset (The Ad Creative) */}
          {creativeImage && (
            <div className="mt-8 border-t border-slate-100 pt-8">
              <div className="flex justify-between items-center mb-4">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Generated Campaign Asset</p>

                {/* Save Image Button */}
                <button
                  onClick={() => handleDownloadAsset(creativeImage, 'persona_pilot_creative')}
                  className="flex items-center gap-2 px-4 py-2 bg-slate-900 text-white rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-slate-800 transition-colors shadow-lg active:scale-95"
                >
                  <Download size={14} /> Save Creative
                </button>
              </div>

              <img src={creativeImage} className="w-full rounded-[2rem] shadow-2xl ring-8 ring-white/50 mb-10" alt="Generated Campaign Visual" />
            </div>
          )}

          {/* Strategic Markdown Output */}
          <div className="prose prose-indigo prose-lg max-w-none mt-4">
            <ReactMarkdown>{generatedContent}</ReactMarkdown>
          </div>
        </div>
      )}
    </div>
  );
}