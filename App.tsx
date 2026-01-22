
import React, { useState } from 'react';
import { 
  Layers, 
  Database, 
  Zap, 
  ChevronRight, 
  Upload, 
  Sparkles,
  Clock,
  CheckCircle2,
  Table as TableIcon,
  Copy,
  Info,
  MousePointer2,
  FileSpreadsheet,
  Link,
  ExternalLink,
  PlusCircle,
  FileText,
  Layout
} from 'lucide-react';
import { generateBatchIdeas } from './services/geminiService';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

const SAVINGS_DATA = [
  { method: 'Manual Entry', hours: 10, color: '#e2e8f0' },
  { method: 'Bulk Create', hours: 0.2, color: '#7D2AE8' },
];

const DATA_METHODS = [
  {
    id: 'sheets',
    title: 'Canva Sheets',
    description: 'Select cell ranges (up to 300 rows) directly from Canva Sheets added to your design.',
    icon: <FileSpreadsheet className="w-5 h-5 text-green-500" />,
    detail: "Pick a Sheet and select the cell range. Selections beyond 300 rows won't be accepted."
  },
  {
    id: 'apps',
    title: 'Data Apps',
    description: 'Connect platforms like HubSpot, Google Analytics, Statista, or World Bank.',
    icon: <Link className="w-5 h-5 text-blue-500" />,
    detail: "Sign in to the connected platform and choose your dataset directly from the side panel."
  },
  {
    id: 'manual',
    title: 'Manual Entry',
    description: 'Type or paste data. Best for adding custom text and Canva-uploaded images.',
    icon: <PlusCircle className="w-5 h-5 text-purple-500" />,
    detail: "Click 'Enter data manually'. Use 'Add text' or 'Add image' columns. Upload images to Canva first!"
  },
  {
    id: 'upload',
    title: 'CSV / XLSX',
    description: 'Upload your own spreadsheets saved in .csv or .xlsx formats.',
    icon: <Upload className="w-5 h-5 text-orange-500" />,
    detail: "Download from Google Sheets or Excel as .csv or .xlsx, then select 'Upload data' in Canva."
  }
];

export default function App() {
  const [topic, setTopic] = useState('');
  const [rows, setRows] = useState<{ header: string; body: string }[]>([]);
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [activeDataMethod, setActiveDataMethod] = useState('manual');

  const handleGenerateIdeas = async () => {
    if (!topic) return;
    setLoading(true);
    const result = await generateBatchIdeas(topic);
    setRows(result);
    setLoading(false);
  };

  const copyToClipboard = () => {
    const csvContent = "Variable_1,Variable_2\n" + rows.map(r => `"${r.header}","${r.body}"`).join("\n");
    navigator.clipboard.writeText(csvContent);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 selection:bg-purple-100 selection:text-purple-900 overflow-x-hidden">
      {/* Premium Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/70 backdrop-blur-xl border-b border-slate-200/60 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3 group cursor-pointer">
            <div className="w-10 h-10 canva-gradient rounded-xl flex items-center justify-center text-white shadow-lg shadow-purple-500/20 group-hover:scale-110 transition-transform">
              <Zap className="w-6 h-6 fill-current" />
            </div>
            <div className="flex flex-col">
              <span className="font-black text-xl leading-none tracking-tight uppercase">Bulk<span className="text-purple-600">Master</span></span>
              <span className="text-[10px] font-bold text-slate-400 tracking-widest uppercase">Efficiency Hub</span>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-10">
            {['Steps', 'AI Generator', 'Efficiency'].map((item) => (
              <a 
                key={item}
                href={`#${item.toLowerCase().replace(' ', '-')}`} 
                className="text-sm font-bold text-slate-500 hover:text-purple-600 transition-colors uppercase tracking-widest"
              >
                {item}
              </a>
            ))}
            <a 
              href="https://www.canva.com" 
              target="_blank" 
              className="bg-slate-900 text-white px-6 py-2.5 rounded-full text-sm font-bold hover:shadow-2xl hover:-translate-y-0.5 transition-all flex items-center gap-2"
            >
              Open Canva <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="relative pt-40 pb-32 overflow-hidden bg-white">
        <div className="absolute top-0 right-0 -mr-24 -mt-24 w-[700px] h-[700px] bg-purple-50 rounded-full blur-[140px] opacity-60"></div>
        <div className="absolute bottom-0 left-0 -ml-24 -mb-24 w-[700px] h-[700px] bg-teal-50 rounded-full blur-[140px] opacity-40"></div>
        
        <div className="max-w-5xl mx-auto px-6 text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-purple-50 border border-purple-100 rounded-full mb-8 animate-fade-in">
            <Sparkles className="w-4 h-4 text-purple-600" />
            <span className="text-xs font-bold text-purple-700 uppercase tracking-widest">Saved many times per project</span>
          </div>
          <h1 className="text-7xl md:text-[10rem] font-black text-slate-900 mb-8 leading-[0.85] tracking-tighter">
            Bulk Create<br/>
            <span className="text-transparent bg-clip-text canva-gradient italic font-serif px-2">Master</span>
          </h1>
          <p className="text-xl md:text-3xl text-slate-500 max-w-3xl mx-auto mb-12 font-medium leading-tight">
            The definitive guide to batch designing. Automate your visual workflow with 100% precision.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <a href="#steps" className="w-full sm:w-auto px-14 py-6 bg-slate-900 text-white rounded-2xl font-black text-xl hover:shadow-2xl hover:scale-105 transition-all">Start Tutorial</a>
            <div className="flex items-center gap-2 text-slate-400 font-bold uppercase text-[10px] tracking-widest">
              <Clock className="w-4 h-4" />
              <span>Full Automation Guide</span>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 pb-40">
        
        {/* Step 1: Access */}
        <section id="steps" className="mb-24 pt-24 scroll-mt-24">
          <div className="flex items-center gap-4 mb-12">
            <span className="w-14 h-14 rounded-2xl bg-slate-900 text-white flex items-center justify-center font-black text-2xl italic shadow-xl">01</span>
            <h2 className="text-5xl font-black uppercase tracking-tight">Access Workflow</h2>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <p className="text-2xl text-slate-600 leading-tight">
                Open the Canva side panel, select <span className="font-black text-slate-900 underline decoration-purple-500 decoration-4">Apps</span>. Under the "More from Canva" section, select <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-xl font-black italic">Bulk create</span>.
              </p>
              <div className="flex items-center gap-4 p-6 bg-white rounded-3xl border border-slate-200 shadow-sm">
                <div className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center">
                  <Info className="w-5 h-5 text-purple-500" />
                </div>
                <span className="text-sm font-semibold text-slate-500 tracking-tight leading-snug">"Look for the icon with stacked rectangles in the apps search."</span>
              </div>
            </div>
            <div className="bg-white p-10 rounded-[3rem] shadow-2xl shadow-purple-500/10 border border-slate-100 relative group overflow-hidden">
               <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
               <div className="flex gap-6 relative z-10">
                  <div className="w-20 h-full space-y-6">
                    {[1, 2, 3, 4, 5].map(i => <div key={i} className={`w-14 h-14 rounded-2xl bg-slate-50 ${i === 4 ? 'canva-gradient shadow-lg scale-110' : ''}`}></div>)}
                  </div>
                  <div className="flex-1 bg-slate-50 rounded-[2rem] p-8 border border-slate-200">
                    <div className="flex items-center gap-3 mb-6">
                      <div className="w-5 h-5 bg-slate-200 rounded-full"></div>
                      <div className="w-32 h-4 bg-slate-200 rounded-full"></div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      {[1, 2, 3, 4].map(i => (
                        <div key={i} className={`aspect-square rounded-2xl border-2 transition-all flex flex-col items-center justify-center gap-3 ${i === 1 ? 'border-purple-600 bg-white shadow-xl' : 'border-slate-100 bg-white/50'}`}>
                           <div className={`w-10 h-10 rounded-xl ${i === 1 ? 'bg-purple-600 text-white flex items-center justify-center' : 'bg-slate-100'}`}>
                             {i === 1 && <Zap className="w-5 h-5 fill-current" />}
                           </div>
                           <div className={`h-2 rounded-full ${i === 1 ? 'w-16 bg-purple-100' : 'w-12 bg-slate-100'}`}></div>
                        </div>
                      ))}
                    </div>
                  </div>
               </div>
            </div>
          </div>
        </section>

        {/* Step 2: Add Data */}
        <section className="mb-24">
          <div className="flex items-center gap-4 mb-12">
            <span className="w-14 h-14 rounded-2xl bg-slate-900 text-white flex items-center justify-center font-black text-2xl italic shadow-xl">02</span>
            <h2 className="text-5xl font-black uppercase tracking-tight">Sync Data Source</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
            {DATA_METHODS.map(method => (
              <button 
                key={method.id}
                onClick={() => setActiveDataMethod(method.id)}
                className={`group p-8 rounded-[2.5rem] border-2 transition-all text-left flex flex-col gap-6 ${activeDataMethod === method.id ? 'border-purple-600 bg-white shadow-2xl shadow-purple-500/10 ring-4 ring-purple-50 scale-105' : 'border-slate-100 bg-slate-50 hover:border-slate-200'}`}
              >
                <div className={`w-16 h-16 rounded-[1.5rem] flex items-center justify-center bg-white shadow-sm transition-transform group-hover:scale-110`}>{method.icon}</div>
                <div>
                  <h4 className="font-black text-base uppercase tracking-wider mb-2 text-slate-900">{method.title}</h4>
                  <p className="text-xs text-slate-400 font-medium leading-relaxed">{method.description}</p>
                </div>
              </button>
            ))}
          </div>

          <div className="bg-slate-900 rounded-[3.5rem] p-12 text-white relative overflow-hidden shadow-2xl">
             <div className="absolute top-0 right-0 p-12 opacity-5 scale-150 rotate-12">
                <Database className="w-64 h-64" />
             </div>
             <div className="relative z-10 max-w-3xl">
                <div className="flex items-center gap-3 mb-6">
                   <div className="w-1 h-8 bg-purple-500 rounded-full"></div>
                   <h5 className="text-purple-400 font-black uppercase text-xs tracking-[0.3em]">Protocol Details</h5>
                </div>
                <p className="text-3xl font-bold leading-tight mb-10 tracking-tight">
                  {DATA_METHODS.find(m => m.id === activeDataMethod)?.detail}
                </p>
                {activeDataMethod === 'manual' && (
                  <div className="p-6 bg-white/5 rounded-3xl border border-white/10 flex items-start gap-5 backdrop-blur-sm">
                    <div className="w-12 h-12 rounded-2xl bg-purple-500/20 flex items-center justify-center shrink-0">
                      <Info className="w-6 h-6 text-purple-400" />
                    </div>
                    <p className="text-sm text-slate-300 leading-relaxed font-medium">
                      <strong className="text-white">Note:</strong> For image batching, upload assets to your Canva library first. URLs are not parsed in Bulk Create.
                    </p>
                  </div>
                )}
             </div>
          </div>
        </section>

        {/* Step 3: Connect Data */}
        <section className="mb-24">
          <div className="flex items-center gap-4 mb-12">
            <span className="w-14 h-14 rounded-2xl bg-slate-900 text-white flex items-center justify-center font-black text-2xl italic shadow-xl">03</span>
            <h2 className="text-5xl font-black uppercase tracking-tight">Map Elements</h2>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="bg-slate-100 rounded-[3.5rem] aspect-[4/3] relative overflow-hidden flex items-center justify-center p-12 shadow-inner border border-slate-200">
               <div className="w-full h-full bg-white rounded-3xl shadow-2xl p-10 relative border border-slate-100">
                  <div className="absolute -top-5 -left-5 w-10 h-10 bg-purple-600 rounded-full border-[6px] border-white shadow-xl"></div>
                  <div className="space-y-6">
                    <div className="h-10 bg-slate-50 rounded-2xl w-2/5"></div>
                    <div className="h-20 bg-purple-50 border-4 border-dashed border-purple-200 rounded-[2rem] flex items-center px-8 text-purple-600 font-black text-xl italic tracking-tight">
                      Variable_X
                    </div>
                    <div className="space-y-3">
                      <div className="h-4 bg-slate-50 rounded-full w-full"></div>
                      <div className="h-4 bg-slate-50 rounded-full w-4/5"></div>
                    </div>
                  </div>
                  <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-8 bg-white shadow-[0_32px_64px_-12px_rgba(0,0,0,0.14)] rounded-[2rem] p-6 border border-slate-100 w-56 z-20">
                    <div className="space-y-3">
                       <div className="text-[10px] font-black text-slate-300 p-1 mb-2 border-b border-slate-50 tracking-widest uppercase">Canva Editor</div>
                       <div className="text-xs text-slate-500 font-bold p-3 rounded-2xl flex items-center gap-3"> <Layout className="w-4 h-4" /> Align Content</div>
                       <div className="text-xs text-purple-700 font-black p-3 bg-purple-50 rounded-2xl flex items-center gap-3 border border-purple-100 shadow-sm"> <Link className="w-4 h-4" /> Connect Data</div>
                       <div className="text-xs text-slate-400 font-bold p-3 rounded-2xl flex items-center gap-3"> <MousePointer2 className="w-4 h-4" /> Layer Styles</div>
                    </div>
                  </div>
               </div>
            </div>
            <div className="space-y-10">
              <h3 className="text-4xl font-black tracking-tight leading-[1.1]">Right-Click to <span className="text-purple-600">Automate</span>.</h3>
              <p className="text-2xl text-slate-500 leading-tight">
                Select your placeholder, choose <span className="font-black text-slate-900 border-b-4 border-teal-300">Connect data</span>, and select the corresponding column header from your sync.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 <div className="p-8 bg-white rounded-[2rem] border border-slate-200 shadow-sm">
                    <h6 className="font-black text-sm uppercase tracking-widest mb-3 text-slate-900">Text Sync</h6>
                    <p className="text-sm text-slate-400 font-medium leading-relaxed">Map quotes, names, or prices directly to text layers.</p>
                 </div>
                 <div className="p-8 bg-white rounded-[2rem] border border-slate-200 shadow-sm">
                    <h6 className="font-black text-sm uppercase tracking-widest mb-3 text-slate-900">Asset Sync</h6>
                    <p className="text-sm text-slate-400 font-medium leading-relaxed">Connect images to frames or grids for visual batching.</p>
                 </div>
              </div>
            </div>
          </div>
        </section>

        {/* Step 4: Generate */}
        <section className="mb-32">
          <div className="flex items-center gap-4 mb-12">
            <span className="w-14 h-14 rounded-2xl bg-slate-900 text-white flex items-center justify-center font-black text-2xl italic shadow-xl">04</span>
            <h2 className="text-5xl font-black uppercase tracking-tight">Final Output</h2>
          </div>
          <div className="canva-gradient p-16 rounded-[4rem] text-white flex flex-col md:flex-row items-center gap-16 shadow-[0_40px_100px_-20px_rgba(125,42,232,0.4)]">
             <div className="flex-1">
                <h3 className="text-5xl font-black mb-8 uppercase italic tracking-tighter">Instant Production</h3>
                <p className="text-2xl text-white/90 mb-10 leading-snug font-medium">
                  Select your rows, hit <span className="text-white underline decoration-4 underline-offset-8 decoration-teal-300">Generate Designs</span>, and let Canva create a new multi-page document automatically.
                </p>
                <div className="inline-flex items-center gap-4 bg-black/20 px-8 py-5 rounded-[2rem] border border-white/20 text-lg font-black tracking-tight">
                   <CheckCircle2 className="w-6 h-6 text-teal-300" />
                   100% Automated Generation
                </div>
             </div>
             <div className="w-full md:w-auto">
                <button 
                  onClick={() => window.open('https://www.canva.com/settings/apps/bulk-create')}
                  className="bg-white text-slate-900 px-16 py-8 rounded-[2rem] font-black text-2xl hover:scale-105 transition-all shadow-2xl flex items-center gap-4 whitespace-nowrap group"
                >
                  Create Now <Zap className="w-8 h-8 fill-purple-600 text-purple-600 group-hover:animate-pulse" />
                </button>
             </div>
          </div>
        </section>

        {/* Efficiency Chart */}
        <section id="efficiency" className="mb-24 bg-white rounded-[4rem] p-16 shadow-2xl shadow-slate-200/50 border border-slate-100 scroll-mt-24">
          <div className="flex flex-col md:flex-row gap-20 items-center">
            <div className="flex-1">
              <h2 className="text-5xl font-black uppercase mb-8 tracking-tighter">ROI of Batching</h2>
              <p className="text-2xl text-slate-400 font-medium leading-tight mb-10">
                Bulk creation eliminates the 99% of effort lost in repetitive copy-pasting. Shift your focus to the master design.
              </p>
              <div className="space-y-6">
                <div className="flex items-center justify-between p-6 bg-slate-50 rounded-[1.5rem] border border-slate-100">
                  <span className="font-black text-slate-700 uppercase tracking-widest text-sm">Traditional Flow</span>
                  <span className="text-slate-400 font-black text-lg">8-10 HOURS</span>
                </div>
                <div className="flex items-center justify-between p-6 bg-purple-50 rounded-[1.5rem] border-2 border-purple-100 shadow-xl shadow-purple-500/5">
                  <span className="font-black text-purple-700 uppercase tracking-widest text-sm">Master Flow</span>
                  <span className="text-purple-600 font-black text-2xl italic tracking-tighter">~9 MINUTES</span>
                </div>
              </div>
            </div>
            <div className="w-full md:w-1/2 h-[350px]">
               <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={SAVINGS_DATA}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                    <XAxis dataKey="method" axisLine={false} tickLine={false} tick={{fontSize: 12, fontWeight: '800', fill: '#94a3b8'}} dy={15} />
                    <YAxis axisLine={false} tickLine={false} tick={{fontSize: 12, fontWeight: 'bold', fill: '#cbd5e1'}} />
                    <Tooltip cursor={{fill: 'rgba(0,0,0,0.02)'}} contentStyle={{borderRadius: '24px', border: 'none', boxShadow: '0 40px 60px -10px rgba(0,0,0,0.1)', padding: '20px'}} />
                    <Bar dataKey="hours" radius={[16, 16, 16, 16]} barSize={70}>
                      {SAVINGS_DATA.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Bar>
                  </BarChart>
               </ResponsiveContainer>
            </div>
          </div>
        </section>

        {/* AI Generator */}
        <section id="ai-generator" className="mb-24 scroll-mt-24">
          <div className="bg-slate-900 rounded-[4rem] p-16 text-white relative overflow-hidden shadow-2xl">
             <div className="absolute inset-0 bg-gradient-to-tr from-purple-600/10 via-transparent to-teal-500/5"></div>
             <div className="relative z-10 grid grid-cols-1 lg:grid-cols-3 gap-20">
                <div className="lg:col-span-1">
                   <div className="inline-flex items-center gap-3 px-4 py-1.5 bg-purple-500/20 text-purple-400 rounded-full mb-8 border border-purple-500/30">
                     <Sparkles className="w-4 h-4" />
                     <span className="text-xs font-black uppercase tracking-[0.3em]">Smart Content Sync</span>
                   </div>
                   <h2 className="text-5xl font-black mb-8 italic tracking-tighter leading-[0.95] uppercase">Dataset<br/><span className="text-purple-400 not-italic">Synthesis</span></h2>
                   <p className="text-lg text-slate-400 font-medium leading-relaxed mb-10">
                     Tell us your niche. We'll architect a structured CSV dataset ready for instant Canva injection.
                   </p>
                   <div className="space-y-6">
                      <input 
                        type="text" 
                        value={topic}
                        onChange={(e) => setTopic(e.target.value)}
                        placeholder="e.g. Life Coaching Tips"
                        className="w-full bg-white/5 border border-white/10 rounded-[1.5rem] px-8 py-5 text-white text-lg font-medium focus:outline-none focus:ring-4 focus:ring-purple-500/20 transition-all placeholder:text-slate-700"
                      />
                      <button 
                        onClick={handleGenerateIdeas}
                        disabled={loading || !topic}
                        className="w-full canva-gradient hover:opacity-95 disabled:bg-slate-800 disabled:text-slate-700 py-5 rounded-[1.5rem] font-black text-xl transition-all flex items-center justify-center gap-3 shadow-2xl shadow-purple-900/40"
                      >
                        {loading ? <div className="w-6 h-6 border-4 border-white/30 border-t-white rounded-full animate-spin"></div> : "Synthesize Rows"}
                      </button>
                   </div>
                </div>
                <div className="lg:col-span-2">
                   <div className="bg-white/5 rounded-[3rem] border border-white/10 overflow-hidden h-full flex flex-col backdrop-blur-xl">
                      <div className="px-8 py-6 bg-white/5 flex justify-between items-center border-b border-white/10">
                        <div className="flex items-center gap-3">
                          <TableIcon className="w-5 h-5 text-slate-600" />
                          <span className="text-xs font-black text-slate-500 tracking-[0.3em] uppercase">Data Matrix</span>
                        </div>
                        {rows.length > 0 && (
                          <button 
                            onClick={copyToClipboard}
                            className="bg-white text-slate-900 px-6 py-3 rounded-2xl text-sm font-black flex items-center gap-3 hover:scale-105 transition-all shadow-xl shadow-black/20"
                          >
                            <Copy className="w-4 h-4" /> {copied ? 'READY' : 'COPY DATA'}
                          </button>
                        )}
                      </div>
                      <div className="flex-1 overflow-auto max-h-[450px]">
                         {rows.length > 0 ? (
                           <table className="w-full text-left">
                             <thead className="bg-white/5 sticky top-0">
                               <tr>
                                 <th className="px-8 py-5 text-xs font-black text-slate-500 uppercase tracking-widest border-b border-white/10">Variable A</th>
                                 <th className="px-8 py-5 text-xs font-black text-slate-500 uppercase tracking-widest border-b border-white/10">Variable B</th>
                               </tr>
                             </thead>
                             <tbody className="divide-y divide-white/5">
                                {rows.map((row, i) => (
                                  <tr key={i} className="hover:bg-white/5 transition-colors group">
                                    <td className="px-8 py-5 font-black text-purple-400 group-hover:text-purple-300">{row.header}</td>
                                    <td className="px-8 py-5 text-slate-400 text-sm leading-relaxed">{row.body}</td>
                                  </tr>
                                ))}
                             </tbody>
                           </table>
                         ) : (
                           <div className="h-full flex flex-col items-center justify-center py-32 text-slate-700">
                             <FileText className="w-16 h-16 mb-6 opacity-5" />
                             <p className="text-xs font-black uppercase tracking-[0.4em]">Awaiting Input Sequence</p>
                           </div>
                         )}
                      </div>
                   </div>
                </div>
             </div>
          </div>
        </section>
      </main>

      <footer className="bg-white border-t border-slate-200 pt-32 pb-16 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-16 mb-24">
             <div className="flex items-center gap-4 group cursor-pointer">
                <div className="w-12 h-12 canva-gradient rounded-2xl flex items-center justify-center text-white shadow-xl group-hover:rotate-12 transition-transform">
                  <Zap className="w-7 h-7 fill-current" />
                </div>
                <div className="flex flex-col">
                  <span className="font-black text-3xl tracking-tighter uppercase italic">Bulk<span className="text-purple-600">Master</span></span>
                  <span className="text-[10px] font-bold text-slate-400 tracking-widest uppercase">Precision Automated</span>
                </div>
             </div>
             <div className="flex flex-wrap justify-center gap-12 text-xs font-black text-slate-400 uppercase tracking-[0.3em]">
                <a href="#" className="hover:text-purple-600 transition-colors">Documentation</a>
                <a href="#" className="hover:text-purple-600 transition-colors">Framework</a>
                <a href="#" className="hover:text-purple-600 transition-colors">Support</a>
             </div>
          </div>
          <div className="pt-16 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center gap-6 text-[11px] font-black text-slate-400 tracking-[0.2em] uppercase">
            <p>Copyright 2026 Alden Gan.</p>
            <div className="flex items-center gap-6">
              <span className="w-2 h-2 rounded-full bg-teal-400"></span>
              <p>Built for maximum design efficiency.</p>
            </div>
          </div>
        </div>
      </footer>
      
      <style>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fade-in 0.8s ease-out forwards;
        }
      `}</style>
    </div>
  );
}
