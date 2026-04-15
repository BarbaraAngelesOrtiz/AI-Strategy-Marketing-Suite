import { useState } from 'react';
import { Copy, Sparkles, Check, Zap, Upload, Download } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

/**
 * Spark Studio Component
 * Handles the creative generation of marketing campaigns using 
 * unified brand guidelines and AI-driven content engines.
 */

export default function SparkStudio() {
  // --- State Configuration ---
  const [formData, setFormData] = useState({
    productName: '',
    key_description: '', 
    occasion: '',        
    strategicGoal: '',   // Note: Retained for schema parity with Persona Pilot
    targetAudience: '',
    format: 'Email Campaign',
    csvData: '',         // Note: Retained for schema parity with Persona Pilot
    toneMode: 'preset' as 'preset' | 'reference',
    tonePreset: 'Professional',
    toneSampleText: '',
    toneFileBase64: '',
    colorMode: 'preset' as 'preset' | 'reference',
    colorPreset: 'Vibrant & Modern',
    colorImageBase64: '' as string,
  });

  const [generatedContent, setGeneratedContent] = useState('');
  const [generatedImage, setGeneratedImage] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [copied, setCopied] = useState(false);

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
   * Orchestrates the campaign generation by sending unified form data
   * to the FastAPI backend.
   */
  const handleGenerate = async () => {
    // Basic validation for core required fields
    if (!formData.productName || !formData.key_description) {
      alert('Please fill in product name and description');
      return;
    }
    setIsGenerating(true);

    try {
      // CLEAN API CALL: Directly sends the unified formData object
      // This tells Vite to use localhost when you test on your computer, 
      // but to use your Hugging Face URL when it runs on Vercel!
      const API_BASE_URL = import.meta.env.VITE_API_URL;

      const response = await fetch(`${API_BASE_URL}/api/spark-studio`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await response.json();
      setGeneratedContent(data.generated_copy);
      setGeneratedImage(data.image_url);
    } catch (e) {
      alert("Backend error.");
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="flex h-full p-8 gap-8">

      {/* --- Input Configuration Panel --- */}
      <div className={`${generatedContent ? 'w-[45%]' : 'w-full max-w-2xl mx-auto'} overflow-y-auto transition-all duration-500`}>
        <div className="bg-white/95 backdrop-blur-sm rounded-3xl shadow-2xl p-8 border border-white">
          <h2 className="text-2xl font-black text-slate-900 mb-6 uppercase tracking-tight flex items-center gap-2">
            <Sparkles className="text-blue-600" /> SPARK STUDIO
          </h2>
          <div className="space-y-5">

            {/* Product Metadata */}
            <div>
              <label className="text-[10px] font-black text-slate-400 mb-2 uppercase tracking-widest block">Product / Service Name</label>
              <input
                value={formData.productName}
                onChange={(e) => setFormData({ ...formData, productName: e.target.value })}
                placeholder="e.g., Artisan Ice Cream, Mental Health Awareness"
                className="w-full px-4 py-3 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 bg-slate-50 font-bold"
              />
            </div>

            {/* Campaign Narrative */}
            <div>
              <label className="text-[10px] font-black text-slate-400 mb-2 uppercase tracking-widest block">Creative Description</label>
              <textarea
                value={formData.key_description}
                onChange={(e) => setFormData({ ...formData, key_description: e.target.value })}
                rows={3}
                placeholder="What makes this product special? Include key offers (e.g., 50% off) or core values..."
                className="w-full px-4 py-3 border border-slate-200 rounded-xl outline-none bg-slate-50 resize-none"
              />
            </div>

            {/* Event & Audience Context */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-[10px] font-black text-slate-400 mb-2 uppercase tracking-widest block">Campaign Event</label>
                <input
                  value={formData.occasion}
                  onChange={(e) => setFormData({ ...formData, occasion: e.target.value })}
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl bg-slate-50 outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="e.g., Easter, Black Friday"
                />
              </div>
              <div>
                <label className="text-[10px] font-black text-slate-400 mb-2 uppercase tracking-widest block">Target Segment</label>
                <input
                  value={formData.targetAudience}
                  onChange={(e) => setFormData({ ...formData, targetAudience: e.target.value })}
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl bg-slate-50 outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="e.g., Young Professionals, Families"
                />
              </div>
            </div>

            {/* Output Customization */}
            <div>
              <label className="text-[10px] font-black text-slate-400 mb-2 uppercase tracking-widest block">Output Format</label>
              <select value={formData.format} onChange={(e) => setFormData({ ...formData, format: e.target.value })} className="w-full px-4 py-3 border border-slate-200 rounded-xl bg-slate-50 font-bold outline-none">
                <option>Email Campaign</option>
                <option>Social Media Ad (FB/IG)</option>
                <option>LinkedIn Post</option>
                <option>Print Flyer / Poster</option>
                <option>SMS Promo</option>
              </select>
            </div>

            {/* Brand Visual Identity Section */}
            <div className="pt-4 border-t border-slate-100">
              <label className="text-[10px] font-black text-slate-400 mb-3 block tracking-widest uppercase">Color Profile</label>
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
                  }}
                  />
                </div>
              )}
            </div>

            {/* Brand Tone Identity Section */}
            <div className="pt-4 border-t border-slate-100">
              <label className="text-[10px] font-black text-slate-400 mb-3 block tracking-widest uppercase">Brand Tone</label>
              <div className="flex gap-2 p-1 bg-slate-100 rounded-xl mb-3">
                <button onClick={() => setFormData({ ...formData, toneMode: 'preset' })} className={`flex-1 py-2 rounded-lg text-[10px] font-black transition-all ${formData.toneMode === 'preset' ? 'bg-white shadow-sm text-blue-600' : 'text-slate-500'}`}>PRESET</button>
                <button onClick={() => setFormData({ ...formData, toneMode: 'reference' })} className={`flex-1 py-2 rounded-lg text-[10px] font-black transition-all ${formData.toneMode === 'reference' ? 'bg-white shadow-sm text-blue-600' : 'text-slate-500'}`}>REFERENCE</button>
              </div>
              {formData.toneMode === 'preset' ? (
                <select value={formData.tonePreset} onChange={(e) => setFormData({ ...formData, tonePreset: e.target.value })} className="w-full px-4 py-3 border border-slate-200 rounded-xl bg-slate-50 font-bold outline-none">
                  <option>Professional</option><option>Bold & Aggressive</option><option>Witty & Playful</option><option>Empathetic & Soft</option><option>Luxury & Sophisticated</option>
                </select>
              ) : (
                <div className="space-y-3">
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
                    }}
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Trigger Button */}
            <button onClick={handleGenerate} disabled={isGenerating} className="w-full py-4 rounded-xl text-white font-black uppercase tracking-widest bg-blue-600 hover:bg-blue-700 shadow-xl flex items-center justify-center gap-3 disabled:opacity-50 transition-all active:scale-95">
              {isGenerating ? <Zap className="animate-spin" /> : <Zap size={20} />} {isGenerating ? 'GENERATING...' : 'GENERATE CAMPAIGN'}
            </button>
          </div>
        </div>
      </div>

      {/* --- Output Display Area --- */}
      {generatedContent && (
        <div className="flex-1 bg-white/95 backdrop-blur-xl rounded-3xl border border-white shadow-2xl p-10 overflow-y-auto">
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-3xl font-black text-slate-900 tracking-tighter italic uppercase">Results</h3>
            <button onClick={() => { navigator.clipboard.writeText(generatedContent); setCopied(true); setTimeout(() => setCopied(false), 2000) }} className="p-3 bg-slate-900 text-white rounded-full shadow-lg hover:bg-slate-800 transition-colors">
              {copied ? <Check size={18} /> : <Copy size={18} />}
            </button>
          </div>

          {/* AI-Generated Visual Asset */}
          {generatedImage && (
            <div className="mb-8 border-t border-slate-100 pt-8">
              <div className="flex justify-between items-center mb-4">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Generated Campaign Asset</p>

                {/* Save Image Button */}
                <button
                  onClick={() => handleDownloadAsset(generatedImage, 'spark_studio_creative')}
                  className="flex items-center gap-2 px-4 py-2 bg-slate-900 text-white rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-slate-800 transition-colors shadow-lg active:scale-95"
                >
                  <Download size={14} /> Save Creative
                </button>
              </div>

              <div className="rounded-[2rem] overflow-hidden shadow-2xl ring-8 ring-white/50">
                <img src={generatedImage} className="w-full" alt="Campaign" />
              </div>
            </div>
          )}

          {/* AI-Generated Copywriting */}
          <div className="prose prose-slate prose-lg max-w-none"><ReactMarkdown>{generatedContent}</ReactMarkdown></div>
        </div>
      )}
    </div>
  );
}