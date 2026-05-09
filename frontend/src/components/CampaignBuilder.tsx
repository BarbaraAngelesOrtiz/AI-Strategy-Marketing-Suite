import { useState, useRef, useEffect } from 'react';
import { Copy, Layers, Check, Zap, Upload, Download, Component, Info, Search, Users, PieChart, Database, FileText, ArrowRight, ArrowLeft, Send, MessageCircle, X, Shield, WifiOff, AlertTriangle, RefreshCw, KeyRound, Eye, EyeOff, BarChart } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import html2canvas from 'html2canvas';
import MentalHealthDashboard from './MentalHealthDashboard';
import RetailDashboard from './RetailDashboard';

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
  const [showInsightsDashboard, setShowInsightsDashboard] = useState(false);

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
    csvFileName: '',
    voiceMode: 'preset' as 'preset' | 'reference',
    voicePreset: 'Professional',
    voiceSampleText: '',
    voiceFileBase64: '',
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
  const [isAnalysing, setIsAnalysing] = useState(false);
  const [chartImage, setChartImage] = useState('');
  const [enrichedCsv, setEnrichedCsv] = useState('');

  // Telegram States
  const [showTelegramModal, setShowTelegramModal] = useState(false);
  const [telegramStep, setTelegramStep] = useState<'info' | 'input' | 'sending' | 'success' | 'error'>('info');
  const [telegramChatId, setTelegramChatId] = useState('');
  const [telegramError, setTelegramError] = useState('');
  const [telegramErrorType, setTelegramErrorType] = useState<'network' | 'invalid_id' | 'bot_config' | 'unknown'>('unknown');
  const [showChatId, setShowChatId] = useState(false);
  const [telegramVerified, setTelegramVerified] = useState<null | 'verifying' | 'valid' | 'invalid'>(null);
  const [telegramVerifiedName, setTelegramVerifiedName] = useState('');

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

  // --- TELEGRAM CHAT ID AUTO-VERIFIER ---
  useEffect(() => {
    const val = telegramChatId.trim();
    const formatOk = /^-?\d{5,15}$/.test(val);
    if (!formatOk) { setTelegramVerified(null); setTelegramVerifiedName(''); return; }

    setTelegramVerified('verifying');
    const timer = setTimeout(async () => {
      try {
        const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";
        const res = await fetch(`${API_BASE_URL}/api/telegram/verify-chat`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ chatId: val }),
        });
        const data = await res.json();
        if (data.valid) {
          setTelegramVerified('valid');
          setTelegramVerifiedName(data.name || '');
        } else {
          setTelegramVerified('invalid');
        }
      } catch {
        setTelegramVerified(null); // network issue — don't block, let send attempt handle it
      }
    }, 800);
    return () => clearTimeout(timer);
  }, [telegramChatId]);

  // --- DATA ANALYSIS (PERSONA) ---
  const handleAnalyse = async () => {
    if (!formData.csvData) return alert("Please upload a CSV dataset first.");
    setIsAnalysing(true);
    try {
      const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";
      const response = await fetch(`${API_BASE_URL}/api/persona/analyse`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ csvData: formData.csvData }),
      });
      const data = await response.json();
      setAvailablePersonas(data.personas);
      setChartImage(data.cluster_map);
      setEnrichedCsv(data.enriched_csv);
    } catch (e) {
      alert("Analysis failed. Ensure backend is running.");
    } finally {
      setIsAnalysing(false);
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

  // --- TELEGRAM SEND HANDLER ---
  // Sends the campaign copy and visual creative to the user's Telegram chat.
  // Classifies failures so the error screen can show the right message and action.
  const handleTelegramSend = async () => {
    if (!telegramChatId.trim()) return;
    setTelegramStep('sending');
    setTelegramError('');
    setTelegramErrorType('unknown');
    const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";
    const id = telegramChatId.trim();

    const classifyError = (e: any, detail?: string): 'network' | 'invalid_id' | 'bot_config' | 'unknown' => {
      // TypeError: Failed to fetch = no network / backend unreachable
      if (e instanceof TypeError || e?.message?.toLowerCase().includes('failed to fetch') || e?.message?.toLowerCase().includes('networkerror')) return 'network';
      const msg = (detail || e?.message || '').toLowerCase();
      if (msg.includes('chat id') || msg.includes('chat not found') || msg.includes('bad request') || msg.includes('chat_id')) return 'invalid_id';
      if (msg.includes('bot token') || msg.includes('unauthorized') || msg.includes('not configured')) return 'bot_config';
      return 'unknown';
    };

    try {
      // 1. Campaign copy + visual
      let previewRes: Response;
      try {
        previewRes = await fetch(`${API_BASE_URL}/api/telegram/preview`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            chatId: id,
            copyText: generatedContent,
            imageBase64: compositeCanvasUrl || generatedImage,
            productName: formData.productName,
          }),
        });
      } catch (networkErr: any) {
        setTelegramErrorType('network');
        setTelegramError("Can't reach the server. Check your internet connection and try again.");
        setTelegramStep('error');
        return;
      }

      if (!previewRes.ok) {
        const err = await previewRes.json().catch(() => ({}));
        const detail = err.detail || '';
        setTelegramErrorType(classifyError(null, detail));
        setTelegramError(detail || 'The campaign preview failed to deliver.');
        setTelegramStep('error');
        return;
      }

      setTelegramStep('success');
    } catch (e: any) {
      setTelegramErrorType(classifyError(e));
      setTelegramError(e.message || 'Something went wrong. Please try again.');
      setTelegramStep('error');
    }
  };

  const closeTelegramModal = () => {
    setShowTelegramModal(false);
    setTimeout(() => { setTelegramStep('info'); setTelegramChatId(''); setTelegramError(''); setTelegramErrorType('unknown'); setShowChatId(false); setTelegramVerified(null); setTelegramVerifiedName(''); }, 300);
  };

  return (
    <div className="flex h-full p-8 gap-8">
      {/* --- Input Configuration Panel --- */}
      <div className={`${generatedContent || availablePersonas.length > 0 ? 'w-[45%]' : 'w-full max-w-2xl mx-auto'} overflow-y-auto transition-all duration-500`}>
        <div className="bg-white/95 backdrop-blur-sm rounded-3xl shadow-2xl p-8 border border-white flex flex-col">

          {/* --- CAMPAIGNBUILDER BRANDED HEADER --- */}
          <div className="mb-8 pb-6 border-b border-slate-100">
            <div className="flex justify-between items-center">
              <div className="animate-in fade-in slide-in-from-left-4 duration-700 flex items-center gap-4">
                <h2 className="text-3xl font-black text-slate-900 tracking-tighter flex items-center gap-2">
                  <Layers className="text-blue-600 fill-blue-600/10" size={28} /> Build Your Campaign
                </h2>
              </div>

              {/* Progress Indicator*/}
              <div className="flex flex-col items-end gap-2">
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
                  <FieldLabel text="Campaign Subject" tooltip="The exact name of the product, service, or brand you are promoting." required={true} />
                  <input value={formData.productName} onChange={(e) => setFormData({ ...formData, productName: e.target.value })} placeholder="e.g., Lumina Coffee Co., Summer Baby Collection, or SEO Consulting" className="w-full px-4 py-3 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 bg-slate-50 font-bold" />
                </div>

                <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4">
                  <FieldLabel text="Audience Dataset (Optional)" tooltip="Upload a CSV dataset to discover behavioural personas and personalise copy automatically." />
                  <div className="flex gap-3">
                    <div className="flex-1 relative p-3 border-2 border-dashed border-blue-200 rounded-xl bg-white flex flex-col items-center justify-center hover:border-blue-400 transition-all cursor-pointer">
                      <span className="text-[10px] font-black text-slate-600 uppercase tracking-widest flex items-center gap-2">
                        {formData.csvData ? <><Check size={14} className="text-green-500" /> Dataset Loaded</> : <><Upload size={14} className="text-blue-400" /> Upload CSV</>}
                      </span>
                      <input type="file" accept=".csv" className="absolute inset-0 opacity-0 cursor-pointer" onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) {
                          const reader = new FileReader();
                          reader.onload = (event) => setFormData({ ...formData, csvData: event.target?.result as string, csvFileName: file.name });
                          reader.readAsText(file);
                        }
                      }} />
                      {formData.csvData && (
                        <button onClick={(e) => { e.stopPropagation(); setFormData({ ...formData, csvData: '', csvFileName: '' }); setAvailablePersonas([]); }} className="absolute top-1 right-1 p-1 bg-slate-100 hover:bg-red-50 text-slate-400 hover:text-red-500 rounded-lg transition-colors z-20">
                          <X size={12} />
                        </button>
                      )}
                    </div>
                    <button onClick={handleAnalyse} disabled={!formData.csvData || isAnalysing} className="px-5 bg-slate-900 text-white rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-slate-800 disabled:opacity-50 flex items-center gap-2 transition-colors">
                      {isAnalysing ? "Analysing..." : <><Search size={14} /> Analyse</>}
                    </button>
                  </div>

                  {/* DASHBOARD TRIGGER - Neatly nested under the dataset actions */}
                  {formData.csvData && (
                    <div className="mt-4 pt-4 border-t border-slate-200 animate-in fade-in slide-in-from-top-2 duration-300">
                      <button
                        onClick={() => setShowInsightsDashboard(true)}
                        className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all duration-300 bg-indigo-50 text-indigo-700 border border-indigo-200 hover:bg-indigo-100 shadow-sm"
                      >
                        <BarChart size={14} className="text-indigo-500" />
                        View Data Insights
                      </button>
                    </div>
                  )}
                </div>

                <div>
                  <FieldLabel text="Value Proposition & Core Message" tooltip="The main reason a customer should care. Include discounts, unique features, or the specific problem it solves." required={true} />
                  <textarea value={formData.key_description} onChange={(e) => setFormData({ ...formData, key_description: e.target.value })} rows={3} placeholder="What is the main hook? Include key benefits, discounts (e.g., 50% off), or pain points being solved..." className="w-full px-4 py-3 border border-slate-200 rounded-xl outline-none bg-slate-50 resize-none" />
                </div>

                <div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex flex-col justify-end">
                      <FieldLabel text="Marketing Occasion" tooltip="The specific event, season, or holiday driving this campaign." />
                      <input value={formData.occasion} onChange={(e) => setFormData({ ...formData, occasion: e.target.value })} className="w-full px-4 py-3 border border-slate-200 rounded-xl bg-slate-50 outline-none focus:ring-2 focus:ring-blue-500 mt-auto" placeholder="e.g., Easter, Black Friday, Workshop" />
                    </div>
                    <div className="flex flex-col justify-end">
                      <FieldLabel text="Audience Segments" tooltip="The specific groups of people you are targeting. In Manual Mode, you define these; in Enterprise Mode, the AI discovers hidden cohorts using unsupervised learning." required={true} />
                      {availablePersonas.length > 0 ? (
                        <select value={formData.targetAudience} onChange={(e) => setFormData({ ...formData, targetAudience: e.target.value })} className="w-full px-4 py-3 border-2 border-blue-500 rounded-xl bg-blue-50 font-bold text-blue-700 outline-none mt-auto">
                          <option value="">Select Audience Segment...</option>
                          {availablePersonas.map((p) => <option key={p.name} value={p.name}>{p.name}</option>)}
                        </select>
                      ) : (
                        <input value={formData.targetAudience} onChange={(e) => setFormData({ ...formData, targetAudience: e.target.value })} className="w-full px-4 py-3 border border-slate-200 rounded-xl bg-slate-50 outline-none focus:ring-2 focus:ring-blue-500 mt-auto" placeholder="e.g., Young Professionals, Families" />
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
                  <div className="flex flex-col justify-end">
                    <FieldLabel text="Growth Objective" tooltip="The primary business goal for this generated campaign." />
                    <select value={formData.strategicGoal} onChange={(e) => setFormData({ ...formData, strategicGoal: e.target.value })} className="w-full px-4 py-3 border border-slate-200 rounded-xl bg-slate-50 font-bold outline-none mt-auto">
                      <option>Awareness</option><option>Lead Generation</option><option>Acquisition</option><option>Conversion / Sales</option><option>Retention</option><option>Re-Engagement</option>
                    </select>
                  </div>
                  <div className="flex flex-col justify-end">
                    <FieldLabel text="Distribution Channel" tooltip="Where this campaign will live. This changes the length, structure, and formatting of the generated text." required={true} />
                    <select value={formData.format} onChange={(e) => setFormData({ ...formData, format: e.target.value })} className="w-full px-4 py-3 border border-slate-200 rounded-xl bg-slate-50 font-bold outline-none mt-auto">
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
                      <p className="text-[10px] font-bold text-slate-600 uppercase">{formData.colorImageBase64 ? "Aesthetic Profile Loaded ✓" : "Upload Aesthetic Reference (PNG, JPG, WEBP)"}</p>
                      <input type="file" accept="image/*" className="absolute inset-0 opacity-0 cursor-pointer" onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) {
                          const reader = new FileReader();
                          reader.onloadend = () => setFormData({ ...formData, colorImageBase64: reader.result as string });
                          reader.readAsDataURL(file);
                        }
                      }} />
                      {formData.colorImageBase64 && (
                        <button onClick={(e) => { e.stopPropagation(); setFormData({ ...formData, colorImageBase64: '' }); }} className="absolute top-2 right-2 p-1.5 bg-white hover:bg-red-50 text-slate-400 hover:text-red-500 rounded-lg shadow-sm transition-colors z-20">
                          <X size={14} />
                        </button>
                      )}
                    </div>
                  )}
                </div>

                <div className="pt-2 border-t border-slate-100">
                  <FieldLabel text="Brand Voice & Identity" tooltip="Dictates the personality and vocabulary of the generated copy to match your brand's unique identity." />
                  <div className="flex gap-2 p-1 bg-slate-100 rounded-xl mb-3">
                    <button onClick={() => setFormData({ ...formData, voiceMode: 'preset' })} className={`flex-1 py-2 rounded-lg text-[10px] font-black transition-all ${formData.voiceMode === 'preset' ? 'bg-white shadow-sm text-blue-600' : 'text-slate-500'}`}>PRESET</button>
                    <button onClick={() => setFormData({ ...formData, voiceMode: 'reference' })} className={`flex-1 py-2 rounded-lg text-[10px] font-black transition-all ${formData.voiceMode === 'reference' ? 'bg-white shadow-sm text-blue-600' : 'text-slate-500'}`}>REFERENCE</button>
                  </div>
                  {formData.voiceMode === 'preset' ? (
                    <select value={formData.voicePreset} onChange={(e) => setFormData({ ...formData, voicePreset: e.target.value })} className="w-full px-4 py-3 border border-slate-200 rounded-xl bg-slate-50 font-bold outline-none">
                      <option>Professional</option><option>Bold & Aggressive</option><option>Witty & Playful</option><option>Empathetic & Soft</option><option>Luxury & Sophisticated</option>
                    </select>
                  ) : (
                    <div className="relative border-2 border-dashed border-slate-200 rounded-xl p-4 text-center bg-slate-50/50 hover:border-blue-400 transition-colors">
                      <Upload size={20} className="mx-auto mb-2 text-slate-400" />
                      <p className="text-[10px] font-bold text-slate-600 uppercase">{formData.voiceFileBase64 ? "Guidelines Loaded ✓" : "Upload Voice Instructions (PDF, DOCX, TXT)"}</p>
                      <input type="file" accept=".pdf,.doc,.docx,.txt" className="absolute inset-0 opacity-0 cursor-pointer" onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) {
                          const reader = new FileReader();
                          reader.onloadend = () => setFormData({ ...formData, voiceFileBase64: reader.result as string });
                          reader.readAsDataURL(file);
                        }
                      }} />
                      {formData.voiceFileBase64 && (
                        <button onClick={(e) => { e.stopPropagation(); setFormData({ ...formData, voiceFileBase64: '' }); }} className="absolute top-2 right-2 p-1.5 bg-white hover:bg-red-50 text-slate-400 hover:text-red-500 rounded-lg shadow-sm transition-colors z-20">
                          <X size={14} />
                        </button>
                      )}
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
              <div className="flex gap-3 mb-6">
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
            <div className={`${availablePersonas.length > 0 ? 'pt-6 border-t border-slate-200' : ''}`}>
              <div className="flex justify-between items-center mb-4">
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

              {/* ===== TELEGRAM SETTINGS SECTION ===== */}
              <div className="mt-6 pt-6 border-t border-slate-100">
                <div className="flex items-center justify-between p-4 bg-gradient-to-r from-blue-50 to-sky-50 border border-blue-100 rounded-2xl">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center shadow-md shadow-blue-200">
                      <MessageCircle size={18} className="text-white" />
                    </div>
                    <div>
                      <p className="text-[11px] font-black text-slate-800 uppercase tracking-widest">Telegram Preview</p>
                      <p className="text-[10px] text-slate-500 font-medium">Send this campaign to your phone for approval</p>
                    </div>
                  </div>
                  <button
                    onClick={() => { setShowTelegramModal(true); setTelegramStep('info'); }}
                    className="flex items-center gap-2 px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-[10px] font-black uppercase tracking-widest transition-all shadow-md shadow-blue-200 active:scale-95"
                  >
                    <Send size={13} /> Preview on Telegram
                  </button>
                </div>
              </div>
              {/* ===== END TELEGRAM SECTION ===== */}

            </div>
          )}
        </div>
      )}

      {/* ===================================================== */}
      {/* TELEGRAM MODAL OVERLAY                                */}
      {/* ===================================================== */}
      {showTelegramModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl overflow-hidden animate-in slide-in-from-bottom-4 duration-300">

            {/* Close button */}
            <button
              onClick={closeTelegramModal}
              className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 transition-colors z-10"
            >
              <X size={16} />
            </button>

            {/* ---- STEP 1: INFO SCREEN ---- */}
            {telegramStep === 'info' && (
              <div className="p-8">
                <div className="flex flex-col items-center text-center mb-6">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-600 to-blue-700 flex items-center justify-center shadow-lg shadow-blue-200 mb-4">
                    <MessageCircle size={30} className="text-white" />
                  </div>
                  <h2 className="text-2xl font-black text-slate-900 tracking-tight">Telegram Preview</h2>
                  <p className="text-sm text-slate-500 font-medium mt-1">Manager's Command Center</p>
                </div>
                <div className="bg-gradient-to-br from-blue-50 to-sky-50 border border-blue-100 rounded-2xl p-5 mb-6 space-y-3">
                  <p className="text-[11px] font-black text-blue-600 uppercase tracking-widest mb-2">What gets sent to your phone?</p>
                  <div className="flex items-start gap-3">
                    <div className="w-7 h-7 rounded-lg bg-blue-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Send size={13} className="text-blue-600" />
                    </div>
                    <p className="text-sm text-slate-700 font-medium leading-relaxed">
                      <span className="font-black text-slate-900">Campaign Copy —</span> The full AI-generated marketing text so you can read and approve it on the go.
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-7 h-7 rounded-lg bg-blue-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Shield size={13} className="text-blue-600" />
                    </div>
                    <p className="text-sm text-slate-700 font-medium leading-relaxed">
                      <span className="font-black text-slate-900">Visual Creative —</span> The generated campaign image so you can approve the look before anything goes live.
                    </p>
                  </div>
                </div>
                <p className="text-center text-sm font-bold text-slate-700 mb-6">
                  Would you like to add your Telegram ID and preview this campaign on your phone?
                </p>
                <div className="flex gap-3">
                  <button onClick={closeTelegramModal} className="flex-1 py-3.5 rounded-xl text-slate-500 font-black text-[10px] uppercase tracking-widest bg-slate-100 hover:bg-slate-200 transition-colors">
                    No, Maybe Later
                  </button>
                  <button onClick={() => setTelegramStep('input')} className="flex-1 py-3.5 rounded-xl text-white font-black text-[10px] uppercase tracking-widest bg-blue-600 hover:bg-blue-700 transition-colors shadow-md shadow-blue-200 flex items-center justify-center gap-2 active:scale-95">
                    Yes, Add My ID <MessageCircle size={13} />
                  </button>
                </div>
              </div>
            )}

            {/* ---- STEP 2: CHAT ID INPUT ---- */}
            {telegramStep === 'input' && (
              <div className="p-8">
                <div className="flex flex-col items-center text-center mb-6">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-600 to-blue-700 flex items-center justify-center shadow-lg shadow-blue-200 mb-4">
                    <MessageCircle size={26} className="text-white" />
                  </div>
                  <h2 className="text-xl font-black text-slate-900 tracking-tight">Enter Your Telegram Chat ID</h2>
                </div>

                {/* How to find Chat ID */}
                <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 mb-5 space-y-3">
                  <div>
                    <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2">Step 1 — Activate the bot</p>
                    <ol className="space-y-1.5">
                      {[
                        "Open Telegram on your phone",
                        `Search for ${import.meta.env.VITE_TELEGRAM_BOT_NAME || "@campaign_copilot_bot"}`,
                        "Tap Start or send /start to activate it",
                      ].map((step, i) => (
                        <li key={i} className="flex items-center gap-2 text-[12px] font-semibold text-slate-700">
                          <span className="w-5 h-5 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-[10px] font-black flex-shrink-0">{i + 1}</span>
                          {step}
                        </li>
                      ))}
                    </ol>
                  </div>
                  <div className="border-t border-slate-200 pt-3">
                    <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2">Step 2 — Get your Chat ID</p>
                    <ol className="space-y-1.5">
                      {[
                        "Search for @userinfobot",
                        "Tap Start or send /start",
                        "Copy the numeric ID it returns and paste below",
                      ].map((step, i) => (
                        <li key={i} className="flex items-center gap-2 text-[12px] font-semibold text-slate-700">
                          <span className="w-5 h-5 rounded-full bg-slate-200 text-slate-600 flex items-center justify-center text-[10px] font-black flex-shrink-0">{i + 1}</span>
                          {step}
                        </li>
                      ))}
                    </ol>
                  </div>
                </div>

                {/* Input */}
                {(() => {
                  const val = telegramChatId.trim();
                  const formatOk = /^-?\d{5,15}$/.test(val);
                  const hasTyped = val.length > 0;
                  const showFormatError = hasTyped && !formatOk;
                  const canSend = formatOk;

                  const borderClass = showFormatError
                    ? 'border-red-400 focus:border-red-500'
                    : telegramVerified === 'valid'
                      ? 'border-green-400 focus:border-green-500'
                      : 'border-slate-200 focus:border-blue-600';

                  return (
                    <>
                      <div className="mb-6">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-2">Your Telegram Chat ID</label>
                        <div className="relative">
                          <input
                            type={showChatId ? "text" : "password"}
                            autoComplete="off"
                            value={telegramChatId}
                            onChange={(e) => setTelegramChatId(e.target.value)}
                            placeholder="••••••••••"
                            className={`w-full px-4 py-3.5 border-2 rounded-xl bg-slate-50 font-bold text-slate-800 outline-none transition-colors text-sm pr-10 ${borderClass}`}
                            onKeyDown={(e) => e.key === 'Enter' && canSend && handleTelegramSend()}
                          />
                          <button
                            type="button"
                            onClick={() => setShowChatId(v => !v)}
                            className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
                          >
                            {showChatId ? <EyeOff size={15} /> : <Eye size={15} />}
                          </button>
                        </div>

                        {/* Inline feedback */}
                        {!hasTyped && (
                          <p className="text-[10px] text-slate-400 font-medium mt-1.5 flex items-center gap-1">
                            <Shield size={10} /> Your Chat ID is masked and never stored
                          </p>
                        )}
                        {formatOk && telegramVerified === 'verifying' && (
                          <p className="text-[11px] font-bold text-slate-400 mt-1.5 flex items-center gap-1">
                            <RefreshCw size={11} className="animate-spin" /> Checking with Telegram...
                          </p>
                        )}
                        {telegramVerified === 'valid' && (
                          <p className="text-[11px] font-bold text-green-600 mt-1.5 flex items-center gap-1">
                            <Check size={11} /> Verified
                          </p>
                        )}
                        {telegramVerified === 'invalid' && (
                          <p className="text-[11px] font-bold text-slate-400 mt-1.5 flex items-center gap-1">
                            <X size={11} /> Not verified
                          </p>
                        )}
                      </div>

                      {/* Buttons */}
                      <div className="flex gap-3">
                        <button
                          onClick={() => setTelegramStep('info')}
                          className="flex-1 py-3.5 rounded-xl text-slate-500 font-black text-[10px] uppercase tracking-widest bg-slate-100 hover:bg-slate-200 transition-colors"
                        >
                          ← Back
                        </button>
                        <button
                          onClick={handleTelegramSend}
                          disabled={!canSend}
                          className="flex-1 py-3.5 rounded-xl text-white font-black text-[10px] uppercase tracking-widest bg-blue-600 hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors shadow-md shadow-blue-200 flex items-center justify-center gap-2 active:scale-95"
                        >
                          Send Preview <Send size={13} />
                        </button>
                      </div>
                    </>
                  );
                })()}
              </div>
            )}

            {/* ---- STEP 3: SENDING ---- */}
            {telegramStep === 'sending' && (
              <div className="p-8 flex flex-col items-center text-center">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-600 to-blue-700 flex items-center justify-center shadow-lg shadow-blue-200 mb-5 animate-pulse">
                  <Send size={26} className="text-white" />
                </div>
                <h2 className="text-xl font-black text-slate-900 mb-2">Sending to Telegram...</h2>
                <p className="text-sm text-slate-500 font-medium">Packaging your campaign copy and visual for delivery</p>
                <div className="flex gap-1.5 mt-6">
                  {[0, 1, 2].map((i) => (
                    <div key={i} className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: `${i * 0.15}s` }} />
                  ))}
                </div>
              </div>
            )}

            {/* ---- STEP 4: SUCCESS ---- */}
            {telegramStep === 'success' && (
              <div className="p-8 flex flex-col items-center text-center">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-green-400 to-emerald-500 flex items-center justify-center shadow-lg shadow-green-200 mb-5">
                  <Check size={30} className="text-white" />
                </div>
                <h2 className="text-xl font-black text-slate-900 mb-2">Sent! 🎉</h2>
                <p className="text-sm text-slate-600 font-medium leading-relaxed max-w-xs">
                  Your campaign preview has been delivered to your Telegram. Check your phone to review before rollout.
                </p>
                <button
                  onClick={closeTelegramModal}
                  className="mt-6 px-8 py-3.5 rounded-xl text-white font-black text-[10px] uppercase tracking-widest bg-green-500 hover:bg-green-600 transition-colors shadow-md shadow-green-200 active:scale-95"
                >
                  Done
                </button>
              </div>
            )}

            {/* ---- STEP 5: ERROR ---- */}
            {telegramStep === 'error' && (() => {
              const isNetwork = telegramErrorType === 'network';
              const isInvalidId = telegramErrorType === 'invalid_id';
              const isBotConfig = telegramErrorType === 'bot_config';

              const icon = isNetwork ? <WifiOff size={28} className="text-white" />
                : isInvalidId ? <KeyRound size={28} className="text-white" />
                  : isBotConfig ? <AlertTriangle size={28} className="text-white" />
                    : <X size={28} className="text-white" />;

              const iconBg = isNetwork ? 'from-orange-400 to-amber-500 shadow-amber-200'
                : 'from-red-400 to-rose-500 shadow-red-200';

              const heading = isNetwork ? 'No Connection'
                : isInvalidId ? 'Invalid Chat ID'
                  : isBotConfig ? 'Bot Not Configured'
                    : 'Delivery Failed';

              const body = isNetwork
                ? "Can't reach the server. Check your internet connection and try again — your Chat ID is still saved."
                : isInvalidId
                  ? "That ID wasn't found — double-check it and make sure you've sent /start to the bot."
                  : isBotConfig
                    ? "The Telegram bot token isn't set up on the server. Add TELEGRAM_BOT_TOKEN to your backend .env file."
                    : telegramError || 'Something went wrong. You can retry without re-entering your ID.';

              return (
                <div className="p-8 flex flex-col items-center text-center">
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${iconBg} flex items-center justify-center shadow-lg mb-5`}>
                    {icon}
                  </div>
                  <h2 className="text-xl font-black text-slate-900 mb-2">{heading}</h2>
                  <p className="text-sm text-slate-500 font-medium leading-relaxed max-w-xs">{body}</p>

                  {/* Context hint for network errors */}
                  {isNetwork && (
                    <div className="mt-4 flex items-center gap-2 px-4 py-2.5 bg-amber-50 border border-amber-200 rounded-xl w-full">
                      <WifiOff size={13} className="text-amber-500 flex-shrink-0" />
                      <p className="text-[11px] font-bold text-amber-700 text-left">Your Chat ID is still saved — just reconnect and retry.</p>
                    </div>
                  )}

                  <div className="flex gap-3 mt-6 w-full">
                    {/* Primary action depends on error type */}
                    {isInvalidId ? (
                      <button
                        onClick={() => { setTelegramChatId(''); setTelegramVerified(null); setTelegramVerifiedName(''); setTelegramStep('input'); }}
                        className="flex-1 py-3.5 rounded-xl text-white font-black text-[10px] uppercase tracking-widest bg-blue-600 hover:bg-blue-700 transition-colors flex items-center justify-center gap-2 active:scale-95"
                      >
                        <KeyRound size={13} /> Fix Chat ID
                      </button>
                    ) : isBotConfig ? (
                      <button
                        onClick={closeTelegramModal}
                        className="flex-1 py-3.5 rounded-xl text-white font-black text-[10px] uppercase tracking-widest bg-slate-700 hover:bg-slate-800 transition-colors active:scale-95"
                      >
                        Got It
                      </button>
                    ) : (
                      <button
                        onClick={handleTelegramSend}
                        className="flex-1 py-3.5 rounded-xl text-white font-black text-[10px] uppercase tracking-widest bg-blue-600 hover:bg-blue-700 transition-colors flex items-center justify-center gap-2 shadow-md shadow-blue-200 active:scale-95"
                      >
                        <RefreshCw size={13} /> Retry
                      </button>
                    )}
                    <button
                      onClick={closeTelegramModal}
                      className="flex-1 py-3.5 rounded-xl text-slate-500 font-black text-[10px] uppercase tracking-widest bg-slate-100 hover:bg-slate-200 transition-colors"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              );
            })()}

          </div>
        </div>
      )}
      {/* ===== END TELEGRAM MODAL ===== */}

      {/* DATA INSIGHTS SLIDING DRAWER */}
      {showInsightsDashboard && (
        <div className="fixed inset-0 z-[100] flex justify-end bg-slate-900/40 backdrop-blur-sm transition-opacity">
          <div className="w-full max-w-4xl h-full bg-slate-50 shadow-2xl overflow-y-auto animate-in slide-in-from-right duration-500 flex flex-col">
            <div className="sticky top-0 z-10 flex justify-between items-center p-6 bg-slate-50 border-b border-slate-200">
              <h2 className="text-xl font-black text-slate-900 flex items-center gap-2">
                <BarChart className="text-indigo-600" /> Data Insights
              </h2>
              <button
                onClick={() => setShowInsightsDashboard(false)}
                className="p-2 bg-slate-200 hover:bg-slate-300 rounded-full text-slate-600 transition-colors"
              >
                <X size={20} />
              </button>
            </div>
            <div className="p-6">
              {formData.csvFileName.toLowerCase().includes('retail') ? (
                <RetailDashboard />
              ) : formData.csvFileName.toLowerCase().includes('mental') ? (
                <MentalHealthDashboard />
              ) : (
                <div className="bg-white border border-slate-200 rounded-2xl p-12 text-center shadow-sm">
                  <Database size={48} className="mx-auto text-slate-300 mb-4" />
                  <h3 className="text-xl font-black text-slate-800 uppercase tracking-tight mb-2">Data Insights</h3>
                  <p className="text-sm text-slate-500 font-medium">A specialised dashboard for this dataset is currently being built.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

    </div>
  );
}