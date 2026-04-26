import { useState, useRef, useEffect } from 'react';
import { Copy, Layers, Check, Zap, Upload, Download, Component, Info, Search, Users, PieChart, Database, FileText, ArrowRight, ArrowLeft } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import html2canvas from 'html2canvas';

// --- TOOLTIP LABEL COMPONENT ---
const FieldLabel = ({ text, tooltip, required }: { text: string, tooltip: string, required?: boolean }) => (
  <div className="flex items-center gap-1.5 mb-2 group relative w-max">
    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest cursor-help flex items-center gap-0.5">
      {text}
      {/* Render visual requirement indicator */}
      {required && <span className="text-red-500 text-sm ml-0.5">*</span>}
    </label>
    <Info size={14} className="text-slate-300 group-hover:text-blue-500 transition-colors cursor-help" />

    {/* Hover-triggered tooltip content container */}
    <div className="absolute bottom-full left-0 mb-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50 w-56 p-2.5 bg-slate-900 text-white text-[11px] font-medium leading-relaxed tracking-normal normal-case rounded-lg shadow-xl pointer-events-none">
      {tooltip}
      <div className="absolute -bottom-1 left-4 w-2 h-2 bg-slate-900 rotate-45"></div>
    </div>
  </div>
);

export default function CampaignBuilder() {
  // --- UI WIZARD STATE ---
  const [currentStep, setCurrentStep] = useState(1);

  // --- UNIFIED STATE CONFIGURATION ---
  const [formData, setFormData] = useState({
    productName: '',
    key_description: '',
    textOverlay: '',
    customImagePrompt: '',
    occasion: '',
    strategicGoal: 'Awareness',
    targetAudience: '',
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

  // Campaign Builder Core States
  const [generatedContent, setGeneratedContent] = useState('');
  const [generatedImage, setGeneratedImage] = useState('');
  const [compositeCanvasUrl, setCompositeCanvasUrl] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [copied, setCopied] = useState(false);
  const creativeRef = useRef<HTMLDivElement>(null);

  // Persona Data States
  const [availablePersonas, setAvailablePersonas] = useState<{ name: string, description: string }[]>([]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [chartImage, setChartImage] = useState('');
  const [enrichedCsv, setEnrichedCsv] = useState('');

  const COLOR_PROFILES = [
    { name: 'Soft Pastel', keywords: 'Dreamy pastel palette, soft desaturated pinks, mint, and lavender, airy lighting, high-key' },
    { name: 'Vibrant & Modern', keywords: 'High saturation, bold primary colors, electric blues, clean and energetic' },
    { name: 'Minimalist Corporate', keywords: 'Monochromatic with navy accents, clean whites, professional grey scale, high-end tech vibe' },
    { name: 'Luxury Gold', keywords: 'Deep charcoal and matte black background, shimmering metallic gold accents, dramatic rim lighting' },
    { name: 'Cyberpunk Noir', keywords: 'Neon cyan and magenta, dark rainy atmosphere, high contrast, glowing futuristic aesthetics' },
    { name: 'Earth & Organic', keywords: 'Terracotta, sage green, and warm beige, natural sunlight, matte textures, eco-friendly vibe' },
    { name: 'Retro Pop', keywords: '1970s vintage warmth, faded grain, mustard yellow and burnt orange, nostalgic film look' }
  ];

  // --- AUTOMATIC COMPOSITING ENGINE ---
  useEffect(() => {
    if (generatedImage && creativeRef.current) {
      setTimeout(() => {
        html2canvas(creativeRef.current!, { useCORS: true, backgroundColor: null, scale: 2 }).then((canvas) => {
          setCompositeCanvasUrl(canvas.toDataURL('image/jpeg', 0.95));
        });
      }, 500);
    }
  }, [generatedImage, formData.productName, formData.textOverlay]);

  // --- DATA ANALYSIS (PERSONA) ---
  const handleAnalyze = async () => {
    if (!formData.csvData) return alert("Please upload a CSV dataset first.");
    setIsAnalyzing(true);
    try {
      const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";
      const res = await fetch(`${API_BASE_URL}/api/persona/analyze`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ csvData: formData.csvData }),
      });
      const data = await res.json();
      setAvailablePersonas(data.personas);
      setChartImage(data.cluster_map);
      setEnrichedCsv(data.enriched_csv);
    } catch (e) {
      alert("Analysis failed. Ensure backend is running.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  // --- DOWNLOAD HANDLERS ---
  const handleDownloadAsset = (imageBase64: string | null, prefix: string) => {
    if (!imageBase64) return;
    const link = document.createElement('a');
    link.href = imageBase64;
    link.download = `${prefix}_${new Date().getTime()}.jpg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleDownloadChart = () => {
    if (!chartImage) return;
    const link = document.createElement('a');
    link.href = chartImage;
    link.download = `behavioral_map_${new Date().getTime()}.png`;
    document.body.appendChild(link); link.click(); document.body.removeChild(link);
  };

  const handleDownloadCsv = () => {
    if (!enrichedCsv) return;
    const blob = new Blob([enrichedCsv], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `segmented_audience_${new Date().getTime()}.csv`;
    document.body.appendChild(link); link.click(); document.body.removeChild(link);
  };

  const handleDownloadPersonas = () => {
    if (!availablePersonas || availablePersonas.length === 0) return;

    // Create a beautifully formatted text report
    let textContent = "=========================================\n";
    textContent += "   AI AUDIENCE INTELLIGENCE REPORT\n";
    textContent += "=========================================\n\n";

    availablePersonas.forEach((p, index) => {
      textContent += `${index + 1}. ${p.name.toUpperCase()}\n`;
      textContent += `-----------------------------------------\n`;
      textContent += `${p.description}\n\n`;
    });

    const blob = new Blob([textContent], { type: 'text/plain;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `audience_persona_descriptions_${new Date().getTime()}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // --- WIZARD NAVIGATION ---
  const handleNextStep = () => {
    if (!formData.productName || !formData.key_description) {
      alert('Please fill in all required fields marked with an asterisk (*) before continuing.');
      return;
    }
    setCurrentStep(2);
  };

  // --- CAMPAIGN GENERATOR ---
  const handleGenerate = async () => {
    setIsGenerating(true);
    setCompositeCanvasUrl(null);

    try {
      const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";
      const response = await fetch(`${API_BASE_URL}/api/campaign-builder`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await response.json();
      setGeneratedContent(data.generated_copy);
      setGeneratedImage(data.image_url);
    } catch (e) {
      console.error("CRITICAL FRONTEND ERROR:", e);
      alert("Failed to connect. Open your browser console (F12) to see the exact error!");
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="flex h-full p-8 gap-8">
      {/* --- Input Configuration Panel --- */}
      <div className={`${generatedContent || availablePersonas.length > 0 ? 'w-[45%]' : 'w-full max-w-2xl mx-auto'} overflow-y-auto transition-all duration-500`}>
        <div className="bg-white/95 backdrop-blur-sm rounded-3xl shadow-2xl p-8 border border-white flex flex-col">

          {/* --- CAMPAIGNBUILDER BRANDED HEADER --- */}
          <div className="mb-8 pb-6 border-b border-slate-100">
            <div className="flex justify-between items-start">
              <div className="animate-in fade-in slide-in-from-left-4 duration-700">

                {/* Bottom Row: Primary Brand Name */}
                <h2 className="text-3xl font-black text-slate-900 tracking-tighter flex items-center gap-2">
                  <Layers className="text-blue-600 fill-blue-600/10" size={28} /> Build Your Campaign
                </h2>
              </div>

              {/* Progress Indicator */}
              <div className="flex flex-col items-end gap-2 pt-2">
                <div className="flex gap-1.5">
                  <div className={`h-1.5 w-8 rounded-full transition-all duration-500 ${currentStep === 1 ? 'bg-blue-600' : 'bg-slate-200'}`}></div>
                  <div className={`h-1.5 w-8 rounded-full transition-all duration-500 ${currentStep === 2 ? 'bg-blue-600' : 'bg-slate-200'}`}></div>
                </div>
                <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">
                  Step {currentStep} / 2
                </span>
              </div>
            </div>
          </div>

          <div className="flex-1 space-y-6">

            {/* ==================================================== */}
            {/* STEP 1: CORE STRATEGY & AUDIENCE                     */}
            {/* ==================================================== */}
            {currentStep === 1 && (
              <div className="animate-in fade-in slide-in-from-right-4 duration-500 space-y-5">
                <div>
                  <FieldLabel text="Brand & Product Identity" tooltip="The exact name of the product, service, or brand you are promoting." required={true} />
                  <input value={formData.productName} onChange={(e) => setFormData({ ...formData, productName: e.target.value })} placeholder="e.g., Artisan Ice Cream, CalmSpace Mental Health App" className="w-full px-4 py-3 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 bg-slate-50 font-bold" />
                </div>

                <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4">
                  <FieldLabel text="Audience Dataset (Optional)" tooltip="Upload a CSV dataset to discover behavioral personas and personalize copy automatically." />
                  <div className="flex gap-3">
                    <div className="flex-1 relative p-3 border-2 border-dashed border-blue-200 rounded-xl bg-white flex flex-col items-center justify-center hover:border-blue-400 transition-all cursor-pointer">
                      <span className="text-[10px] font-black text-slate-600 uppercase tracking-widest flex items-center gap-2">
                        {formData.csvData ? <><Check size={14} className="text-green-500" /> Dataset Loaded</> : <><Upload size={14} className="text-blue-400" /> Upload CSV</>}
                      </span>
                      <input type="file" accept=".csv" className="absolute inset-0 opacity-0 cursor-pointer" onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) {
                          const reader = new FileReader();
                          reader.onload = (event) => setFormData({ ...formData, csvData: event.target?.result as string });
                          reader.readAsText(file);
                        }
                      }} />
                    </div>
                    <button onClick={handleAnalyze} disabled={!formData.csvData || isAnalyzing} className="px-5 bg-slate-900 text-white rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-slate-800 disabled:opacity-50 flex items-center gap-2 transition-colors">
                      {isAnalyzing ? "Analyzing..." : <><Search size={14} /> Analyze</>}
                    </button>
                  </div>
                </div>

                <div>
                  <FieldLabel text="Value Proposition & Core Message" tooltip="The main reason a customer should care. Include discounts, unique features, or the specific problem it solves." required={true} />
                  <textarea value={formData.key_description} onChange={(e) => setFormData({ ...formData, key_description: e.target.value })} rows={3} placeholder="What is the main hook? Include key benefits, discounts (e.g., 50% off), or pain points being solved..." className="w-full px-4 py-3 border border-slate-200 rounded-xl outline-none bg-slate-50 resize-none" />
                </div>

                <div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <FieldLabel text="Marketing Occasion" tooltip="The specific event, season, or holiday driving this campaign." />
                      <input value={formData.occasion} onChange={(e) => setFormData({ ...formData, occasion: e.target.value })} className="w-full px-4 py-3 border border-slate-200 rounded-xl bg-slate-50 outline-none focus:ring-2 focus:ring-blue-500" placeholder="e.g., Easter, Black Friday, Workshop" />
                    </div>
                    <div>
                      <FieldLabel text="Audience Persona" tooltip="Who you are targeting. The more specific, the better the AI can tailor the copy and visuals." required={true} />
                      {availablePersonas.length > 0 ? (
                        <select value={formData.targetAudience} onChange={(e) => setFormData({ ...formData, targetAudience: e.target.value })} className="w-full px-4 py-3 border-2 border-blue-500 rounded-xl bg-blue-50 font-bold text-blue-700 outline-none">
                          <option value="">Select AI Persona...</option>
                          {availablePersonas.map((p) => <option key={p.name} value={p.name}>{p.name}</option>)}
                        </select>
                      ) : (
                        <input value={formData.targetAudience} onChange={(e) => setFormData({ ...formData, targetAudience: e.target.value })} className="w-full px-4 py-3 border border-slate-200 rounded-xl bg-slate-50 outline-none focus:ring-2 focus:ring-blue-500" placeholder="e.g., Young Professionals, Families" />
                      )}
                    </div>
                  </div>
                  {availablePersonas.find(p => p.name === formData.targetAudience) && (
                    <div className="mt-4 p-4 bg-blue-50/50 border border-blue-200 rounded-xl animate-in fade-in slide-in-from-top-2 duration-300">
                      <p className="text-[10px] font-black text-blue-600 uppercase tracking-widest mb-1 flex items-center gap-1">
                        <Search size={12} /> Discovered Behavioral Insight
                      </p>
                      <p className="text-sm text-slate-700 font-medium leading-relaxed">
                        {availablePersonas.find(p => p.name === formData.targetAudience)?.description}
                      </p>
                    </div>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <FieldLabel text="Growth Objective" tooltip="The primary business goal for this generated campaign." />
                    <select value={formData.strategicGoal} onChange={(e) => setFormData({ ...formData, strategicGoal: e.target.value })} className="w-full px-4 py-3 border border-slate-200 rounded-xl bg-slate-50 font-bold outline-none">
                      <option>Awareness</option><option>Lead Generation</option><option>Acquisition</option><option>Conversion / Sales</option><option>Retention</option><option>Re-Engagement</option>
                    </select>
                  </div>
                  <div>
                    <FieldLabel text="Distribution Channel" tooltip="Where this campaign will live. This changes the length, structure, and formatting of the generated text." required={true} />
                    <select value={formData.format} onChange={(e) => setFormData({ ...formData, format: e.target.value })} className="w-full px-4 py-3 border border-slate-200 rounded-xl bg-slate-50 font-bold outline-none">
                      <option>Email Campaign</option><option>Social Media Ad (FB/IG)</option><option>LinkedIn Post</option><option>Print Flyer / Poster</option><option>SMS Promo</option>
                    </select>
                  </div>
                </div>
              </div>
            )}

            {/* ==================================================== */}
            {/* STEP 2: CREATIVE EXECUTION                           */}
            {/* ==================================================== */}
            {currentStep === 2 && (
              <div className="animate-in fade-in slide-in-from-right-4 duration-500 space-y-5">
                <div>
                  <FieldLabel text="Hero Typography (Image Overlay)" tooltip="Short, punchy text written directly on the image. Keep it under 5 words for maximum impact." />
                  <input value={formData.textOverlay} onChange={(e) => setFormData({ ...formData, textOverlay: e.target.value })} placeholder="e.g., Spring Sale, 50% OFF, Register Today!" className="w-full px-4 py-3 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 bg-slate-50" />
                </div>

                <div>
                  <FieldLabel text="Art Direction (Scene Override)" tooltip="Explicit instructions for the image background. Leave blank to let the AI automatically generate a scene based on your product and audience." />
                  <textarea value={formData.customImagePrompt} onChange={(e) => setFormData({ ...formData, customImagePrompt: e.target.value })} rows={2} placeholder="e.g., Easter eggs scattered in a grassy field with a family playing in the background..." className="w-full px-4 py-3 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 bg-slate-50 resize-none" />
                  <p className="text-[10px] text-slate-600 mt-2 font-bold leading-relaxed">
                    <span className="text-blue-600 font-black tracking-widest uppercase">*Note:</span> Complex instructions can sometimes overwhelm the image generator. If left blank, the background is automatically art-directed for you.
                  </p>
                </div>

                <div className="pt-2 border-t border-slate-100">
                  <FieldLabel text="Visual Aesthetic & Palette" tooltip="The overall color scheme, lighting, and mood applied to the generated image." />
                  <div className="flex gap-2 p-1 bg-slate-100 rounded-xl mb-3">
                    <button onClick={() => setFormData({ ...formData, colorMode: 'preset' })} className={`flex-1 py-2 rounded-lg text-[10px] font-black transition-all ${formData.colorMode === 'preset' ? 'bg-white shadow-sm text-blue-600' : 'text-slate-500'}`}>PRESET</button>
                    <button onClick={() => setFormData({ ...formData, colorMode: 'reference' })} className={`flex-1 py-2 rounded-lg text-[10px] font-black transition-all ${formData.colorMode === 'reference' ? 'bg-white shadow-sm text-blue-600' : 'text-slate-500'}`}>REFERENCE</button>
                  </div>
                  {formData.colorMode === 'preset' ? (
                    <select value={formData.colorPreset} onChange={(e) => setFormData({ ...formData, colorPreset: e.target.value })} className="w-full px-4 py-3 border border-slate-200 rounded-xl bg-slate-50 font-bold outline-none">
                      {COLOR_PROFILES.map((profile) => <option key={profile.name}>{profile.name}</option>)}
                    </select>
                  ) : (
                    <div className="relative border-2 border-dashed border-slate-200 rounded-xl p-4 text-center bg-slate-50/50 hover:border-blue-400 transition-colors">
                      <Upload size={20} className="mx-auto mb-2 text-slate-400" />
                      <p className="text-[10px] font-bold text-slate-600 uppercase">{formData.colorImageBase64 ? "Brand Image Loaded ✓" : "Upload Color Profile Reference"}</p>
                      <input type="file" accept="image/*" className="absolute inset-0 opacity-0 cursor-pointer" onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) {
                          const reader = new FileReader();
                          reader.onloadend = () => setFormData({ ...formData, colorImageBase64: reader.result as string });
                          reader.readAsDataURL(file);
                        }
                      }} />
                    </div>
                  )}
                </div>

                <div className="pt-2 border-t border-slate-100">
                  <FieldLabel text="Brand Voice & Personality" tooltip="Dictates the tone and vocabulary of the generated copy to match your brand's unique identity." />
                  <div className="flex gap-2 p-1 bg-slate-100 rounded-xl mb-3">
                    <button onClick={() => setFormData({ ...formData, toneMode: 'preset' })} className={`flex-1 py-2 rounded-lg text-[10px] font-black transition-all ${formData.toneMode === 'preset' ? 'bg-white shadow-sm text-blue-600' : 'text-slate-500'}`}>PRESET</button>
                    <button onClick={() => setFormData({ ...formData, toneMode: 'reference' })} className={`flex-1 py-2 rounded-lg text-[10px] font-black transition-all ${formData.toneMode === 'reference' ? 'bg-white shadow-sm text-blue-600' : 'text-slate-500'}`}>REFERENCE</button>
                  </div>
                  {formData.toneMode === 'preset' ? (
                    <select value={formData.tonePreset} onChange={(e) => setFormData({ ...formData, tonePreset: e.target.value })} className="w-full px-4 py-3 border border-slate-200 rounded-xl bg-slate-50 font-bold outline-none">
                      <option>Professional</option><option>Bold & Aggressive</option><option>Witty & Playful</option><option>Empathetic & Soft</option><option>Luxury & Sophisticated</option>
                    </select>
                  ) : (
                    <div className="relative border-2 border-dashed border-slate-200 rounded-xl p-4 text-center bg-slate-50/50 hover:border-blue-400 transition-colors">
                      <Upload size={20} className="mx-auto mb-2 text-slate-400" />
                      <p className="text-[10px] font-bold text-slate-600 uppercase">{formData.toneFileBase64 ? "Tone Guide Loaded ✓" : "Upload Tone Reference"}</p>
                      <input type="file" className="absolute inset-0 opacity-0 cursor-pointer" onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) {
                          const reader = new FileReader();
                          reader.onloadend = () => setFormData({ ...formData, toneFileBase64: reader.result as string });
                          reader.readAsDataURL(file);
                        }
                      }} />
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* ==================================================== */}
          {/* BOTTOM NAVIGATION                                    */}
          {/* ==================================================== */}
          <div className="mt-8 pt-6 border-t border-slate-100 flex gap-4">
            {currentStep === 2 && (
              <button onClick={() => setCurrentStep(1)} className="px-6 py-4 rounded-xl text-slate-500 font-black uppercase tracking-widest bg-slate-100 hover:bg-slate-200 transition-colors flex items-center justify-center gap-2 w-1/3">
                <ArrowLeft size={16} /> Back
              </button>
            )}

            {currentStep === 1 ? (
              <button onClick={handleNextStep} className="w-full py-4 rounded-xl text-white font-black uppercase tracking-widest bg-slate-900 hover:bg-slate-800 shadow-xl flex items-center justify-center gap-3 transition-all active:scale-95">
                Next: Creative Setup <ArrowRight size={18} />
              </button>
            ) : (
              <button onClick={handleGenerate} disabled={isGenerating} className="flex-1 py-4 rounded-xl text-white font-black uppercase tracking-widest bg-blue-600 hover:bg-blue-700 shadow-xl flex items-center justify-center gap-3 disabled:opacity-50 transition-all active:scale-95">
                {isGenerating ? <Zap className="animate-spin" /> : <Zap size={20} />} {isGenerating ? 'GENERATING...' : 'GENERATE CAMPAIGN'}
              </button>
            )}
          </div>
        </div>
      </div>

      {/* --- Output Display Area --- */}
      {(generatedContent || availablePersonas.length > 0) && (
        <div className="flex-1 bg-white/95 backdrop-blur-xl rounded-3xl border border-white shadow-2xl p-10 overflow-y-auto space-y-6">

          {/* SECTION 1: Audience Intelligence (Data-Driven Mode) */}
          {availablePersonas.length > 0 && (
            <div>
              <div className="flex flex-col mb-6">
                <h3 className="text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2 mb-2">
                  <Users className="text-blue-500" /> AUDIENCE INTELLIGENCE
                </h3>
                <p className="text-sm text-slate-500 font-medium">
                  Analysis complete. Your audience has been successfully segmented into {availablePersonas.length} distinct behavioral groups. Download your strategic assets below.
                </p>
              </div>

              {/* Data & Chart Downloads (The Export Hub) */}
              <div className="flex gap-3 mb-6 border-b border-slate-100 pb-8">
                {enrichedCsv && (
                  <button onClick={handleDownloadCsv} className="flex-1 flex items-center justify-center gap-2 px-4 py-4 bg-white border border-slate-200 text-slate-700 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-slate-50 hover:border-blue-300 transition-all shadow-sm">
                    <Database size={16} className="text-blue-500" /> Enriched CSV
                  </button>
                )}
                {chartImage && (
                  <button onClick={handleDownloadChart} className="flex-1 flex items-center justify-center gap-2 px-4 py-4 bg-white border border-slate-200 text-slate-700 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-slate-50 hover:border-blue-300 transition-all shadow-sm">
                    <PieChart size={16} className="text-blue-500" /> Cluster Map
                  </button>
                )}
                {availablePersonas.length > 0 && (
                  <button onClick={handleDownloadPersonas} className="flex-1 flex items-center justify-center gap-2 px-4 py-4 bg-white border border-slate-200 text-slate-700 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-slate-50 hover:border-blue-300 transition-all shadow-sm">
                    <FileText size={16} className="text-blue-500" /> Persona Descriptions
                  </button>
                )}
              </div>
            </div>
          )}

          {/* SECTION 2: Final Campaign Assets */}
          {generatedContent && (
            <div className={`${availablePersonas.length > 0 ? 'pt-8 border-t border-slate-200' : ''}`}>
              <div className="flex justify-between items-center mb-8">
                <h3 className="text-3xl font-black text-slate-900 tracking-tighter italic uppercase flex items-center gap-2">
                  <Component className="text-blue-500" /> Assets
                </h3>
              </div>

              {generatedImage && (
                <div className="mb-4 border-t border-slate-100 pt-4">
                  <div className="flex justify-between items-center mb-4">
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Visual Creative</p>
                    <button
                      onClick={() => handleDownloadAsset(compositeCanvasUrl || generatedImage, 'campaign_creative')}
                      className="flex items-center gap-2 px-4 py-2 bg-slate-900 text-white rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-slate-800 transition-colors shadow-lg active:scale-95 disabled:opacity-50"
                      disabled={!compositeCanvasUrl && !!formData.productName}
                    >
                      <Download size={14} /> Save Creative
                    </button>
                  </div>

                  {/* React Compositing Engine */}
                  <div
                    ref={creativeRef}
                    className="relative rounded-[2rem] overflow-hidden shadow-2xl ring-8 ring-white/50 bg-slate-100"
                  >
                    <img src={generatedImage} className="w-full h-auto object-cover relative z-0" alt="Campaign Background" crossOrigin="anonymous" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20 pointer-events-none z-10"></div>
                    <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center pointer-events-none z-20">
                      <h1 className="text-4xl md:text-6xl font-black text-white tracking-tighter leading-tight drop-shadow-2xl" style={{ textShadow: '0 10px 30px rgba(0,0,0,0.8), 0 2px 4px rgba(0,0,0,0.5)' }}>
                        {formData.productName}
                      </h1>
                      {formData.textOverlay && (
                        <p className="mt-4 text-xl md:text-2xl font-bold text-white uppercase tracking-widest drop-shadow-xl" style={{ textShadow: '0 4px 15px rgba(0,0,0,0.9), 0 1px 3px rgba(0,0,0,0.8)' }}>
                          {formData.textOverlay}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              )}

              <div className="pt-8 border-t border-slate-100">
                {/* Flex container to hold the label and button on one line */}
                <div className="flex justify-between items-center mb-4">
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                    Marketing Copy
                  </p>

                  {/* Copy Button */}
                  <button
                    onClick={() => {
                      navigator.clipboard.writeText(generatedContent);
                      setCopied(true);
                      setTimeout(() => setCopied(false), 2000)
                    }}
                    className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-900 text-white rounded-lg text-[9px] font-black uppercase tracking-widest hover:bg-slate-800 transition-all shadow-md active:scale-95 group"
                  >
                    {copied ? (
                      <><Check size={12} className="text-green-400" /> Copied</>
                    ) : (
                      <><Copy size={12} className="group-hover:text-blue-400 transition-colors" /> Copy Text</>
                    )}
                  </button>
                </div>

                {/* The actual generated text container */}
                <div className="prose prose-slate prose-lg max-w-none bg-slate-50/50 p-6 rounded-2xl border border-slate-100">
                  <ReactMarkdown>{generatedContent}</ReactMarkdown>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}