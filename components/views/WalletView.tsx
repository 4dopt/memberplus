
import React, { useState, useEffect } from 'react';
import { 
  Smartphone, 
  QrCode, 
  Palette, 
  Edit3, 
  Send, 
  ShieldCheck, 
  CreditCard, 
  ChevronRight, 
  Upload, 
  Image as ImageIcon, 
  Check, 
  Eye, 
  Settings as SettingsIcon,
  GripVertical,
  Plus,
  Trash2,
  Info,
  Apple,
  Chrome,
  ArrowRight,
  History,
  Mail,
  Type,
  Maximize2,
  AlertTriangle,
  BarChart3,
  TrendingUp,
  Download,
  Users,
  MousePointer2,
  ArrowDown,
  Printer,
  Link,
  Zap,
  RefreshCcw,
  CheckCircle2,
  Layout,
  // Added missing Star and Bell icons
  Star,
  Bell
} from 'lucide-react';
import { MemberLandingView, DEFAULT_LANDING_CONFIG, LandingPageConfig, LandingBenefit } from './MemberLandingView';

// --- Types ---

interface PassField {
  id: string;
  label: string;
  value: string;
  enabled: boolean;
  isLocked?: boolean;
}

interface PassConfig {
  logo: string | null;
  backgroundImage: string | null;
  primaryColor: string;
  textColor: 'white' | 'black';
  fields: PassField[];
  barcodeType: 'qr' | 'code128' | 'pdf417';
  backContent: string;
  allowLockScreenUpdates: boolean;
}

type WalletTab = 'distribution' | 'design' | 'landing' | 'settings';

// --- Helper: Contrast Logic ---
const getContrastColor = (hex: string): 'white' | 'black' => {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  const yiq = (r * 299 + g * 587 + b * 114) / 1000;
  return yiq >= 128 ? 'black' : 'white';
};

// --- Sub-components for Previews ---

const AppleWalletPass: React.FC<{ config: PassConfig; isBack?: boolean }> = ({ config, isBack }) => {
  const textColorClass = config.textColor === 'white' ? 'text-white' : 'text-neutral-900';
  const opacityClass = config.textColor === 'white' ? 'opacity-60' : 'opacity-40';

  if (isBack) {
    return (
      <div 
        className="w-full h-full p-8 flex flex-col animate-fadeIn"
        style={{ backgroundColor: config.primaryColor, color: config.textColor === 'white' ? 'white' : 'black' }}
      >
        <div className="flex justify-between items-center mb-8">
           <h5 className="text-[10px] font-bold uppercase tracking-widest opacity-60">Information</h5>
           <Info size={14} className="opacity-40" />
        </div>
        <div className="flex-1 space-y-4 overflow-y-auto pr-2 scrollbar-hide">
           <div className="space-y-1">
              <p className="text-[10px] font-bold uppercase tracking-widest opacity-60">Terms & Conditions</p>
              <p className="text-[11px] leading-relaxed opacity-80">{config.backContent || "No terms configured yet."}</p>
           </div>
           <div className="space-y-1">
              <p className="text-[10px] font-bold uppercase tracking-widest opacity-60">Contact Support</p>
              <p className="text-[11px] opacity-80">support@royalcounty.golf</p>
           </div>
        </div>
        <div className="pt-6 border-t border-white/10 text-center">
           <p className="text-[10px] opacity-40">Version 2.4 • Last updated Oct 2024</p>
        </div>
      </div>
    );
  }

  return (
    <div 
      className="w-full h-full p-8 flex flex-col relative animate-fadeIn"
      style={{ backgroundColor: config.primaryColor }}
    >
      <div className="absolute top-0 right-0 w-48 h-48 bg-white/10 rounded-full -mr-24 -mt-24 blur-2xl"></div>
      
      <div className="flex justify-between items-center mb-10 relative z-10">
        <div className="flex items-center gap-2">
           <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center shadow-sm">
             {config.logo ? <img src={config.logo} className="w-6 h-6 object-contain" /> : <span className="text-forest-600 font-display font-extrabold text-sm">F</span>}
           </div>
           <span className={`text-sm font-bold tracking-tight ${textColorClass}`}>Royal County GC</span>
        </div>
        <span className={`text-[9px] font-bold uppercase tracking-widest ${opacityClass}`}>Membership</span>
      </div>

      <div className="space-y-6 relative z-10">
        {config.fields.filter(f => f.enabled && !f.isLocked).slice(0, 3).map(field => (
          <div key={field.id}>
            <p className={`text-[9px] uppercase font-bold tracking-widest mb-0.5 ${opacityClass}`}>{field.label}</p>
            <p className={`text-lg font-display font-bold ${textColorClass}`}>{field.value}</p>
          </div>
        ))}
        <div>
           <p className={`text-[9px] uppercase font-bold tracking-widest mb-0.5 ${opacityClass}`}>Member Name</p>
           <p className={`text-xl font-display font-bold ${textColorClass}`}>Arthur S. Morgan</p>
        </div>
      </div>

      <div className="absolute bottom-8 left-8 right-8 flex flex-col items-center gap-4 z-10">
         <div className="bg-white p-3 rounded-2xl shadow-lg">
            {config.barcodeType === 'qr' && <QrCode size={120} className="text-neutral-900" />}
            {config.barcodeType === 'code128' && <div className="w-[120px] h-20 bg-[repeating-linear-gradient(90deg,#000,#000_2px,#fff_2px,#fff_4px)]"></div>}
            {config.barcodeType === 'pdf417' && <div className="w-[120px] h-12 bg-neutral-900 rounded opacity-80"></div>}
         </div>
         <p className={`text-[9px] font-mono ${opacityClass}`}>RC-MEM-0042-2024</p>
      </div>
    </div>
  );
};

const GoogleWalletPass: React.FC<{ config: PassConfig }> = ({ config }) => {
  return (
    <div className="w-full h-full bg-neutral-900 p-6 flex flex-col animate-fadeIn overflow-hidden">
       <div className="bg-white rounded-2xl p-6 flex-1 flex flex-col">
          <div className="flex items-center gap-3 mb-8">
             <div className="w-10 h-10 rounded-full bg-forest-50 border border-neutral-100 flex items-center justify-center">
                {config.logo ? <img src={config.logo} className="w-6 h-6 object-contain" /> : <span className="text-forest-600 font-extrabold text-xs">F</span>}
             </div>
             <div>
                <p className="text-xs font-bold text-neutral-900">Royal County Golf Club</p>
                <p className="text-[10px] text-neutral-400 font-medium">Digital Pass</p>
             </div>
          </div>
          <div className="flex-1 rounded-xl p-6 text-white space-y-6 relative overflow-hidden" style={{ backgroundColor: config.primaryColor }}>
             <div className="absolute top-0 right-0 w-32 h-32 bg-black/10 rounded-full -mr-16 -mt-16"></div>
             <div>
                <p className="text-[10px] font-bold uppercase opacity-60 mb-1">Arthur S. Morgan</p>
                <p className="text-lg font-bold">PLATINUM EQUITY</p>
             </div>
             <div className="grid grid-cols-2 gap-4">
               {config.fields.filter(f => f.enabled && !f.isLocked).slice(0, 2).map(field => (
                 <div key={field.id}>
                    <p className="text-[8px] uppercase font-bold opacity-60 mb-0.5">{field.label}</p>
                    <p className="text-sm font-bold">{field.value}</p>
                 </div>
               ))}
             </div>
          </div>
          <div className="pt-6 flex flex-col items-center">
             <div className="bg-neutral-50 p-3 rounded-lg border border-neutral-100 mb-2">
                <QrCode size={100} className="text-neutral-900" />
             </div>
             <p className="text-[9px] font-mono text-neutral-400">RC-MEM-0042-2024</p>
          </div>
       </div>
    </div>
  );
};

// --- Distribution Dashboard Components ---

const FunnelStage: React.FC<{ 
  label: string; 
  value: string; 
  percentage: number; 
  icon: React.ReactNode; 
  isLast?: boolean;
}> = ({ label, value, percentage, icon, isLast }) => (
  <div className="flex flex-col items-center flex-1 relative group">
    <div className="mb-4 p-4 bg-white border border-neutral-100 rounded-2xl shadow-subtle group-hover:shadow-medium transition-all group-hover:-translate-y-1">
      <div className="text-forest-600 mb-2">{icon}</div>
      <p className="text-xl font-display font-extrabold text-neutral-900 leading-none">{value}</p>
      <p className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest mt-1">{label}</p>
      <div className="mt-4 flex items-center gap-2">
         <span className="text-[10px] font-bold text-forest-600 bg-forest-50 px-1.5 py-0.5 rounded">{percentage}%</span>
         <button className="text-[8px] font-bold text-neutral-300 hover:text-forest-500 uppercase tracking-widest underline decoration-neutral-100 underline-offset-4">Members</button>
      </div>
    </div>
    {!isLast && (
      <div className="hidden lg:flex absolute top-1/2 -translate-y-1/2 -right-4 z-10">
        <div className="w-8 h-8 rounded-full bg-neutral-50 flex items-center justify-center text-neutral-300 shadow-inner">
           <ArrowRight size={14} />
        </div>
      </div>
    )}
  </div>
);

const DistributionToolCard: React.FC<{ icon: React.ReactNode; title: string; desc: string; action: string }> = ({ icon, title, desc, action }) => (
  <div className="bg-white p-6 rounded-2xl border border-neutral-100 shadow-subtle hover:border-forest-200 hover:shadow-medium transition-all group cursor-pointer">
    <div className="flex items-center gap-4 mb-4">
      <div className="w-10 h-10 bg-neutral-50 rounded-xl flex items-center justify-center text-neutral-400 group-hover:bg-forest-50 group-hover:text-forest-600 transition-colors">
        {icon}
      </div>
      <div>
        <h5 className="text-sm font-bold text-neutral-900 group-hover:text-forest-700 transition-colors">{title}</h5>
        <p className="text-[10px] text-neutral-400 font-medium">{desc}</p>
      </div>
    </div>
    <button className="w-full py-2.5 bg-neutral-50 rounded-lg text-[10px] font-bold text-neutral-600 uppercase tracking-widest group-hover:bg-forest-500 group-hover:text-white transition-all">
       {action}
    </button>
  </div>
);

// --- Main View ---

export const WalletView: React.FC = () => {
  const [activeTab, setActiveTab] = useState<WalletTab>('distribution');
  const [previewPlatform, setPreviewPlatform] = useState<'ios' | 'android'>('ios');
  const [passSide, setPassSide] = useState<'front' | 'back'>('front');
  
  // States for Card Design
  const [config, setConfig] = useState<PassConfig>({
    logo: null,
    backgroundImage: null,
    primaryColor: '#2D5016',
    textColor: 'white',
    fields: [
      { id: 'name', label: 'Member Name', value: 'Arthur Morgan', enabled: true, isLocked: true },
      { id: 'tier', label: 'Tier Status', value: 'Platinum Equity', enabled: true },
      { id: 'handicap', label: 'WHS Handicap', value: '8.4', enabled: true },
      { id: 'joined', label: 'Member Since', enabled: true, value: 'Jan 2024' },
      { id: 'credit', label: 'Shop Credit', enabled: false, value: '$240.00' },
    ],
    barcodeType: 'qr',
    backContent: 'This pass is non-transferable and must be presented for facility entry and pro-shop purchases. Royal County GC reserves the right to revoke membership privileges if terms of conduct are breached.',
    allowLockScreenUpdates: true,
  });

  // States for Landing Designer
  const [landingConfig, setLandingConfig] = useState<LandingPageConfig>(DEFAULT_LANDING_CONFIG);

  useEffect(() => {
    setConfig(prev => ({ ...prev, textColor: getContrastColor(prev.primaryColor) }));
  }, [config.primaryColor]);

  const toggleField = (id: string) => {
    setConfig(prev => ({
      ...prev,
      fields: prev.fields.map(f => f.id === id ? { ...f, enabled: !f.enabled } : f)
    }));
  };

  const handleLandingBenefitChange = (id: string, text: string) => {
    setLandingConfig(prev => ({
      ...prev,
      benefits: prev.benefits.map(b => b.id === id ? { ...b, text } : b)
    }));
  };

  const renderDistribution = () => (
    <div className="space-y-10 animate-fadeIn">
      {/* Installation Funnel */}
      <section className="bg-white rounded-[2.5rem] border border-neutral-100 shadow-subtle p-8 md:p-10">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
          <div>
            <h3 className="font-display font-extrabold text-2xl text-neutral-900 tracking-tight">Installation Lifecycle Funnel</h3>
            <p className="text-sm text-neutral-500 font-medium">Tracking the journey from registration to active wallet engagement.</p>
          </div>
          <div className="flex items-center gap-8">
             <div className="text-right">
                <p className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest">Global Install Rate</p>
                <div className="flex items-center gap-2 justify-end">
                  <span className="text-3xl font-display font-extrabold text-emerald-500">84%</span>
                  <div className="p-1 bg-emerald-50 rounded text-emerald-600"><TrendingUp size={16} /></div>
                </div>
             </div>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row justify-between gap-6 lg:gap-4 px-2">
           <FunnelStage label="Total Sign-ups" value="500" percentage={100} icon={<Users size={24} />} />
           <FunnelStage label="Passes Generated" value="485" percentage={97} icon={<RefreshCcw size={24} />} />
           <FunnelStage label="Passes Installed" value="420" percentage={84} icon={<Smartphone size={24} />} />
           <FunnelStage label="Pass Active (30D)" value="390" percentage={78} icon={<Zap size={24} />} isLast />
        </div>

        <div className="mt-12 bg-neutral-50 p-4 rounded-2xl flex flex-col md:flex-row items-center justify-center gap-6">
           <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-amber-500 rounded-full"></div>
              <p className="text-xs font-bold text-neutral-500">Dropoff Insight: <span className="text-neutral-900 font-extrabold">13% lost</span> during device handover phase.</p>
           </div>
           <button className="text-xs font-bold text-forest-600 uppercase tracking-widest border-b border-forest-100 hover:border-forest-500 transition-all">Enable Auto-Reminders</button>
        </div>
      </section>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
         <div className="bg-white rounded-3xl border border-neutral-100 shadow-subtle p-8">
            <div className="flex justify-between items-start mb-8">
               <div>
                  <h4 className="font-display font-bold text-lg text-neutral-900">Installation Rate Trends</h4>
                  <p className="text-xs text-neutral-400 font-medium">Growth of digital adoption over 12 months</p>
               </div>
               <div className="flex bg-neutral-50 p-1 rounded-lg">
                  {['6M', '12M', 'ALL'].map(t => (
                    <button key={t} className={`px-3 py-1 text-[8px] font-extrabold rounded-md transition-all ${t === '12M' ? 'bg-white shadow-sm text-neutral-900' : 'text-neutral-400'}`}>{t}</button>
                  ))}
               </div>
            </div>
            <div className="h-48 w-full relative group">
               <svg className="w-full h-full" viewBox="0 0 400 100" preserveAspectRatio="none">
                 <path d="M0,80 C50,75 100,70 150,55 C200,50 250,45 300,30 C350,25 400,10" fill="none" stroke="#2D5016" strokeWidth="3" strokeLinecap="round" />
                 <path d="M0,80 C50,75 100,70 150,55 C200,50 250,45 300,30 C350,25 400,10 L400,100 L0,100 Z" fill="url(#trendGrad)" opacity="0.1" />
                 <defs>
                   <linearGradient id="trendGrad" x1="0" y1="0" x2="0" y2="1">
                     <stop offset="0%" stopColor="#2D5016" />
                     <stop offset="100%" stopColor="#fff" />
                   </linearGradient>
                 </defs>
               </svg>
               <div className="absolute top-0 right-0 p-2 bg-neutral-900 text-white text-[9px] rounded font-bold opacity-0 group-hover:opacity-100 transition-opacity">84% Adoption reached Oct 2024</div>
            </div>
            <div className="flex justify-between mt-4">
               {['Oct 23', 'Jan 24', 'Apr 24', 'Jul 24', 'Oct 24'].map(m => (
                 <span key={m} className="text-[8px] font-bold text-neutral-300 uppercase">{m}</span>
               ))}
            </div>
         </div>

         <div className="bg-white rounded-3xl border border-neutral-100 shadow-subtle p-8 flex flex-col md:flex-row items-center gap-8">
            <div className="w-32 h-32 relative">
               <svg className="w-full h-full transform -rotate-90">
                 <circle cx="64" cy="64" r="50" fill="none" stroke="#F3F4F6" strokeWidth="12" />
                 <circle cx="64" cy="64" r="50" fill="none" stroke="#2D5016" strokeWidth="12" strokeDasharray="314" strokeDashoffset="62.8" />
                 <circle cx="64" cy="64" r="50" fill="none" stroke="#D4AF37" strokeWidth="12" strokeDasharray="314" strokeDashoffset="266.9" />
               </svg>
               <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-xl font-display font-extrabold text-neutral-900 leading-none">420</span>
                  <span className="text-[8px] font-bold text-neutral-400 uppercase">Installs</span>
               </div>
            </div>
            <div className="flex-1 space-y-4 w-full">
               <h4 className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest border-b border-neutral-100 pb-2">Platform Breakdown</h4>
               <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-2"><div className="w-2 h-2 bg-forest-500 rounded-full" /><span className="text-xs font-bold text-neutral-600">Apple Wallet (iOS)</span></div>
                    <span className="text-xs font-extrabold text-neutral-900">302 (72%)</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-2"><div className="w-2 h-2 bg-luxe-500 rounded-full" /><span className="text-xs font-bold text-neutral-600">Google Wallet (Android)</span></div>
                    <span className="text-xs font-extrabold text-neutral-900">118 (28%)</span>
                  </div>
                  <div className="flex justify-between items-center pt-2 border-t border-neutral-50">
                    <div className="flex items-center gap-2"><div className="w-2 h-2 bg-neutral-100 rounded-full" /><span className="text-xs font-bold text-neutral-400">Not Installed</span></div>
                    <span className="text-xs font-extrabold text-neutral-400">80 members</span>
                  </div>
               </div>
            </div>
         </div>
      </div>

      {/* Segmentation Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
         <div className="bg-white p-6 rounded-2xl border border-neutral-100 shadow-subtle flex flex-col h-full border-t-4 border-t-amber-400">
            <h5 className="font-display font-bold text-neutral-900 mb-1">Not Installed</h5>
            <p className="text-[10px] text-neutral-400 font-bold uppercase tracking-widest mb-6">80 Members • Needs Focus</p>
            <div className="flex-1 space-y-3 mb-6">
               {[1, 2, 3].map(i => (
                 <div key={i} className="flex items-center gap-2 p-2 bg-neutral-50 rounded-lg">
                    <div className="w-6 h-6 rounded-full bg-neutral-200 border border-white" />
                    <div className="flex-1 overflow-hidden"><p className="text-[10px] font-bold text-neutral-700 truncate">Member {i}242</p></div>
                 </div>
               ))}
               <p className="text-[9px] text-center text-neutral-300 font-bold uppercase">+77 more members</p>
            </div>
            <button className="w-full py-3 bg-amber-500 text-white rounded-xl text-xs font-bold uppercase tracking-widest shadow-subtle hover:bg-amber-600 transition-all flex items-center justify-center gap-2">
               <Mail size={16} /> Send Reminders
            </button>
         </div>

         <div className="bg-white p-6 rounded-2xl border border-neutral-100 shadow-subtle flex flex-col h-full border-t-4 border-t-neutral-300">
            <h5 className="font-display font-bold text-neutral-900 mb-1">Installed but Inactive</h5>
            <p className="text-[10px] text-neutral-400 font-bold uppercase tracking-widest mb-6">30 Members • 30d+ No Open</p>
            <div className="flex-1 flex flex-col items-center justify-center text-center px-4">
               <Info size={32} className="text-neutral-200 mb-3" />
               <p className="text-[10px] text-neutral-400 leading-relaxed font-medium">These members have the pass but aren't utilizing it at the facility.</p>
            </div>
            <button className="w-full py-3 bg-neutral-900 text-white rounded-xl text-xs font-bold uppercase tracking-widest shadow-subtle hover:bg-black transition-all flex items-center justify-center gap-2">
               <Zap size={16} /> Re-engage Alert
            </button>
         </div>

         <div className="bg-white p-6 rounded-2xl border border-neutral-100 shadow-subtle flex flex-col h-full border-t-4 border-t-forest-500">
            <h5 className="font-display font-bold text-neutral-900 mb-1">Highly Active</h5>
            <p className="text-[10px] text-neutral-400 font-bold uppercase tracking-widest mb-6">240 Members • Power Users</p>
            <div className="flex-1 space-y-4 mb-6">
               <div className="text-center">
                  <p className="text-3xl font-display font-extrabold text-forest-600">12.4</p>
                  <p className="text-[9px] font-bold text-neutral-400 uppercase tracking-widest">Avg opens per week</p>
               </div>
               <div className="flex justify-center -space-x-2">
                  {[1, 2, 3, 4, 5].map(i => <div key={i} className="w-8 h-8 rounded-full border-2 border-white bg-forest-100" />)}
               </div>
            </div>
            <button className="w-full py-3 bg-forest-500 text-white rounded-xl text-xs font-bold uppercase tracking-widest shadow-subtle hover:bg-forest-600 transition-all flex items-center justify-center gap-2">
               <CheckCircle2 size={16} /> Reward Members
            </button>
         </div>
      </div>

      {/* QR Management */}
      <section className="bg-white rounded-3xl border border-neutral-100 shadow-medium overflow-hidden">
         <div className="grid grid-cols-1 lg:grid-cols-2">
            <div className="p-10 border-b lg:border-b-0 lg:border-r border-neutral-100 flex flex-col items-center justify-center bg-neutral-50/30">
               <div className="bg-white p-8 rounded-[2rem] shadow-medium border border-neutral-100 mb-8 transform hover:scale-105 transition-all cursor-pointer">
                  <QrCode size={200} className="text-neutral-900" />
                  <p className="text-center mt-6 text-[10px] font-bold text-neutral-400 uppercase tracking-[0.3em]">Facility Entry Point A</p>
               </div>
               <div className="flex gap-4">
                  <button className="flex items-center gap-2 px-6 py-3 bg-neutral-900 text-white rounded-xl text-xs font-bold uppercase tracking-widest hover:bg-black transition-all">
                     <Download size={16} /> High-Res Print
                  </button>
                  <button className="flex items-center gap-2 px-6 py-3 bg-white border border-neutral-200 text-neutral-700 rounded-xl text-xs font-bold uppercase tracking-widest hover:bg-neutral-50 transition-all">
                     <Maximize2 size={16} /> Full View
                  </button>
               </div>
            </div>
            <div className="p-10 space-y-8">
               <div>
                  <h4 className="font-display font-bold text-xl text-neutral-900 mb-2 tracking-tight">QR Code Performance</h4>
                  <p className="text-sm text-neutral-500 font-medium">Analytics for the primary facility entry sign-up point.</p>
               </div>
               
               <div className="grid grid-cols-2 gap-8">
                  <div className="space-y-1">
                     <p className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest">Total Scans</p>
                     <p className="text-3xl font-display font-extrabold text-neutral-900">2,142</p>
                  </div>
                  <div className="space-y-1">
                     <p className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest">Conversion</p>
                     <div className="flex items-center gap-2">
                        <p className="text-3xl font-display font-extrabold text-forest-600">38.2%</p>
                        <TrendingUp size={18} className="text-emerald-500" />
                     </div>
                  </div>
               </div>

               <div className="h-24 w-full flex items-end gap-1 px-1">
                  {[20, 35, 45, 30, 65, 80, 50, 40, 60, 90, 75, 85].map((h, i) => (
                    <div key={i} className="flex-1 bg-forest-100 rounded-t-sm" style={{ height: `${h}%` }} />
                  ))}
               </div>

               <div className="pt-8 border-t border-neutral-50 flex justify-between items-center">
                  <p className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest">Scans by device type</p>
                  <div className="flex gap-4">
                     <div className="flex items-center gap-1.5"><Apple size={12} className="text-neutral-300" /><span className="text-[10px] font-bold text-neutral-600">68%</span></div>
                     <div className="flex items-center gap-1.5"><Chrome size={12} className="text-neutral-300" /><span className="text-[10px] font-bold text-neutral-600">32%</span></div>
                  </div>
               </div>
            </div>
         </div>
      </section>

      {/* Distribution Tools */}
      <section className="space-y-6">
         <h4 className="text-[10px] font-bold text-neutral-400 uppercase tracking-[0.2em] px-2">Distribution Toolset</h4>
         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <DistributionToolCard icon={<Mail size={20} />} title="Email Template" desc="Manual send layout" action="Preview HTML" />
            <DistributionToolCard icon={<Users size={20} />} title="Bulk Send" desc="Dispatch to segments" action="Open Selector" />
            <DistributionToolCard icon={<Link size={20} />} title="Integrations" desc="Website & Signature" action="View Codes" />
            <DistributionToolCard icon={<Printer size={20} />} title="Printable Cards" desc="Physical backups" action="Generate PDF" />
         </div>
      </section>
    </div>
  );

  const renderCustomization = () => (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start pb-24 animate-fadeIn">
      <div className="lg:col-span-6 space-y-8 h-full">
         <div className="bg-white rounded-2xl border border-neutral-100 shadow-subtle p-8 space-y-6">
            <h4 className="font-display font-bold text-lg text-neutral-900 flex items-center gap-2">
              <ImageIcon size={20} className="text-forest-500" />
              Branding & Logos
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div className="space-y-3">
                 <p className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest">Club Logo</p>
                 <div className="border-2 border-dashed border-neutral-100 rounded-2xl p-6 flex flex-col items-center justify-center gap-3 hover:border-forest-200 hover:bg-forest-50/20 transition-all cursor-pointer group">
                    <div className="w-10 h-10 bg-neutral-50 rounded-full flex items-center justify-center text-neutral-400 group-hover:text-forest-500 transition-colors">
                       <Upload size={20} />
                    </div>
                    <div className="text-center">
                      <p className="text-xs font-bold text-neutral-700">Click to upload</p>
                      <p className="text-[10px] text-neutral-400 mt-1">PNG/JPG, Min 300px</p>
                    </div>
                 </div>
              </div>
              <div className="space-y-3">
                 <p className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest">Background Style</p>
                 <div className="flex flex-col gap-3">
                    <button className="flex items-center gap-3 p-3 rounded-xl border border-neutral-100 bg-neutral-50 hover:border-forest-200 transition-all">
                      <div className="w-8 h-8 rounded-lg bg-forest-500 border border-white/20"></div>
                      <span className="text-xs font-bold text-neutral-700">Solid Primary Color</span>
                    </button>
                    <button className="flex items-center gap-3 p-3 rounded-xl border border-neutral-100 bg-white opacity-50 cursor-not-allowed">
                      <div className="w-8 h-8 rounded-lg bg-neutral-200 border border-neutral-100"></div>
                      <span className="text-xs font-bold text-neutral-400">Add Texture (Premium Only)</span>
                    </button>
                 </div>
              </div>
            </div>
         </div>

         <div className="bg-white rounded-2xl border border-neutral-100 shadow-subtle p-8 space-y-6">
            <h4 className="font-display font-bold text-lg text-neutral-900 flex items-center gap-2">
              <Palette size={20} className="text-forest-500" />
              Color Configuration
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div className="space-y-4">
                 <p className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest">Primary Card Color</p>
                 <div className="flex items-center gap-4">
                    <input 
                      type="color" 
                      value={config.primaryColor}
                      onChange={(e) => setConfig({ ...config, primaryColor: e.target.value })}
                      className="w-12 h-12 rounded-xl border-none p-0 cursor-pointer overflow-hidden shadow-subtle"
                    />
                    <div className="flex-1">
                       <input 
                         type="text" 
                         value={config.primaryColor.toUpperCase()}
                         onChange={(e) => setConfig({ ...config, primaryColor: e.target.value })}
                         className="w-full bg-neutral-50 border border-neutral-100 rounded-lg px-3 py-2 text-xs font-mono font-bold outline-none"
                       />
                    </div>
                 </div>
              </div>
              <div className="space-y-4">
                 <p className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest">Accessibility Check</p>
                 <div className={`p-4 rounded-xl flex items-center gap-3 ${config.textColor === 'white' ? 'bg-neutral-900 text-white' : 'bg-neutral-50 text-neutral-900'}`}>
                    <ShieldCheck size={18} className="text-emerald-500" />
                    <div>
                      <p className="text-xs font-bold">Contrast: 4.5:1</p>
                      <p className="text-[10px] opacity-60">Automatic {config.textColor} text chosen</p>
                    </div>
                 </div>
              </div>
            </div>
         </div>

         <div className="bg-white rounded-2xl border border-neutral-100 shadow-subtle p-8 space-y-6">
            <div className="flex justify-between items-center">
               <h4 className="font-display font-bold text-lg text-neutral-900 flex items-center gap-2">
                <GripVertical size={20} className="text-forest-500" />
                Card Information Fields
              </h4>
              <button className="flex items-center gap-1.5 text-[10px] font-bold text-forest-600 bg-forest-50 px-3 py-1.5 rounded-lg hover:bg-forest-100 transition-colors uppercase tracking-widest">
                <Plus size={14} /> Add Field
              </button>
            </div>
            <div className="space-y-2">
               {config.fields.map((field) => (
                 <div key={field.id} className={`flex items-center gap-4 p-4 rounded-xl border transition-all ${field.enabled ? 'bg-white border-neutral-100 shadow-sm' : 'bg-neutral-50 border-neutral-50 opacity-60'}`}>
                    <div className="cursor-grab text-neutral-300 hover:text-neutral-600"><GripVertical size={16} /></div>
                    <div className="flex-1">
                       <p className="text-xs font-bold text-neutral-900 leading-none">{field.label}</p>
                       <p className="text-[10px] text-neutral-400 mt-1 font-medium">{field.value || 'Dynamically mapped'}</p>
                    </div>
                    <div className="flex items-center gap-3">
                       {field.isLocked ? (
                         <span className="p-2 text-neutral-300" title="Fixed field"><ShieldCheck size={16} /></span>
                       ) : (
                         <div onClick={() => toggleField(field.id)} className={`w-10 h-5 rounded-full relative cursor-pointer transition-all ${field.enabled ? 'bg-forest-500' : 'bg-neutral-300'}`}>
                            <div className={`absolute top-0.5 w-4 h-4 bg-white rounded-full transition-all ${field.enabled ? 'left-[22px]' : 'left-0.5'}`} />
                         </div>
                       )}
                       {!field.isLocked && <button className="p-2 text-neutral-300 hover:text-rose-500 transition-colors"><Trash2 size={16} /></button>}
                    </div>
                 </div>
               ))}
            </div>
         </div>
      </div>

      <div className="lg:col-span-6 flex flex-col items-center">
         <div className="sticky top-24 w-full max-w-[400px] space-y-8">
            <div className="w-full flex justify-between items-center bg-white border border-neutral-100 rounded-2xl p-2 shadow-subtle">
               <div className="flex gap-1">
                  <button onClick={() => setPreviewPlatform('ios')} className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${previewPlatform === 'ios' ? 'bg-neutral-900 text-white' : 'text-neutral-400 hover:text-neutral-900'}`}><Apple size={16} /> iOS</button>
                  <button onClick={() => setPreviewPlatform('android')} className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${previewPlatform === 'android' ? 'bg-neutral-900 text-white' : 'text-neutral-400 hover:text-neutral-900'}`}><Chrome size={16} /> Android</button>
               </div>
               {previewPlatform === 'ios' && (
                 <div className="flex bg-neutral-100 rounded-lg p-1">
                    <button onClick={() => setPassSide('front')} className={`px-3 py-1 text-[10px] font-bold uppercase tracking-widest rounded-md transition-all ${passSide === 'front' ? 'bg-white shadow-sm text-neutral-900' : 'text-neutral-400'}`}>Front</button>
                    <button onClick={() => setPassSide('back')} className={`px-3 py-1 text-[10px] font-bold uppercase tracking-widest rounded-md transition-all ${passSide === 'back' ? 'bg-white shadow-sm text-neutral-900' : 'text-neutral-400'}`}>Back</button>
                 </div>
               )}
            </div>
            <div className="relative mx-auto border-[10px] border-neutral-900 rounded-[3.5rem] h-[680px] w-[340px] shadow-prominent bg-black overflow-hidden group">
               <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-7 bg-black rounded-b-3xl z-30"></div>
               <div className="absolute inset-0 bg-neutral-900 z-10">
                  {previewPlatform === 'ios' ? (
                    <div className="h-full flex flex-col pt-16 px-6">
                       <div className="flex justify-between items-center mb-6 text-white px-2"><span className="text-xs font-bold">9:41</span><div className="flex gap-1"><div className="w-4 h-4 rounded-full border border-white/20"></div><div className="w-5 h-2.5 bg-white/40 rounded-sm"></div></div></div>
                       <div className="flex-1 rounded-[2rem] overflow-hidden shadow-2xl relative"><AppleWalletPass config={config} isBack={passSide === 'back'} /></div>
                       <div className="mt-8 text-center"><button className="text-[10px] font-bold text-white/40 uppercase tracking-[0.2em]">Add to Apple Wallet</button></div>
                    </div>
                  ) : <div className="h-full pt-12"><GoogleWalletPass config={config} /></div>}
               </div>
               <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-28 h-1 bg-white/30 rounded-full z-20"></div>
            </div>
            <div className="space-y-4">
               <button className="w-full flex items-center justify-center gap-3 py-4 bg-white border border-neutral-100 rounded-2xl text-sm font-bold text-neutral-700 shadow-subtle hover:bg-neutral-50 transition-all group active:scale-[0.98]"><Smartphone size={18} className="text-neutral-400 group-hover:text-forest-500" />Send Test Pass to My Device</button>
            </div>
         </div>
      </div>
    </div>
  );

  const renderLandingDesigner = () => (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start pb-24 animate-fadeIn">
      {/* Sidebar Controls */}
      <div className="lg:col-span-6 space-y-8 h-full">
         <div className="bg-white rounded-2xl border border-neutral-100 shadow-subtle p-8 space-y-6">
            <h4 className="font-display font-bold text-lg text-neutral-900 flex items-center gap-2">
              <Layout size={20} className="text-forest-500" />
              Landing Hero Configuration
            </h4>
            <div className="space-y-4">
               <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest">Hero Background URL</label>
                  <input 
                    type="text" 
                    value={landingConfig.heroImageUrl}
                    onChange={(e) => setLandingConfig({ ...landingConfig, heroImageUrl: e.target.value })}
                    className="w-full bg-neutral-50 border border-neutral-100 rounded-xl px-4 py-3 text-xs font-bold outline-none focus:bg-white transition-all"
                  />
               </div>
               <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest">Welcome Title</label>
                  <textarea 
                    rows={2}
                    value={landingConfig.welcomeTitle}
                    onChange={(e) => setLandingConfig({ ...landingConfig, welcomeTitle: e.target.value })}
                    className="w-full bg-neutral-50 border border-neutral-100 rounded-xl px-4 py-3 text-xs font-bold outline-none focus:bg-white transition-all resize-none"
                  />
               </div>
               <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest">Welcome Subtitle</label>
                  <textarea 
                    rows={2}
                    value={landingConfig.welcomeSubtitle}
                    onChange={(e) => setLandingConfig({ ...landingConfig, welcomeSubtitle: e.target.value })}
                    className="w-full bg-neutral-50 border border-neutral-100 rounded-xl px-4 py-3 text-xs font-medium outline-none focus:bg-white transition-all resize-none"
                  />
               </div>
            </div>
         </div>

         <div className="bg-white rounded-2xl border border-neutral-100 shadow-subtle p-8 space-y-6">
            <h4 className="font-display font-bold text-lg text-neutral-900 flex items-center gap-2">
              <Star size={20} className="text-forest-500" />
              Onboarding Benefits
            </h4>
            <div className="space-y-4">
               {landingConfig.benefits.map((benefit) => (
                 <div key={benefit.id} className="flex gap-4 p-4 bg-neutral-50 rounded-xl border border-neutral-100">
                    <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-forest-600 shadow-sm border border-neutral-100">
                       {benefit.icon === 'star' && <Star size={18} />}
                       {benefit.icon === 'credit' && <CreditCard size={18} />}
                       {benefit.icon === 'bell' && <Bell size={18} />}
                       {benefit.icon === 'phone' && <Smartphone size={18} />}
                    </div>
                    <textarea 
                      rows={2}
                      value={benefit.text}
                      onChange={(e) => handleLandingBenefitChange(benefit.id, e.target.value)}
                      className="flex-1 bg-transparent text-xs font-medium outline-none resize-none"
                    />
                 </div>
               ))}
            </div>
         </div>

         <div className="bg-white rounded-2xl border border-neutral-100 shadow-subtle p-8 space-y-4">
            <h4 className="font-display font-bold text-lg text-neutral-900 flex items-center gap-2">
              <Zap size={20} className="text-forest-500" />
              Call to Action
            </h4>
            <div className="space-y-1.5">
               <label className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest">Primary Button Text</label>
               <input 
                 type="text" 
                 value={landingConfig.primaryButtonText}
                 onChange={(e) => setLandingConfig({ ...landingConfig, primaryButtonText: e.target.value })}
                 className="w-full bg-neutral-50 border border-neutral-100 rounded-xl px-4 py-3 text-xs font-bold outline-none focus:bg-white transition-all"
               />
            </div>
         </div>
      </div>

      {/* Live Preview Container */}
      <div className="lg:col-span-6 flex flex-col items-center">
         <div className="sticky top-24 w-full max-w-[400px] space-y-8">
            <div className="w-full flex justify-between items-center bg-white border border-neutral-100 rounded-2xl p-4 shadow-subtle">
               <span className="text-xs font-bold text-neutral-900 uppercase tracking-widest">Live Mobile Preview</span>
               <div className="flex gap-2">
                  <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
                  <span className="text-[10px] font-bold text-neutral-400">SYNCED</span>
               </div>
            </div>
            
            <div className="relative mx-auto border-[10px] border-neutral-900 rounded-[3.5rem] h-[680px] w-[340px] shadow-prominent bg-black overflow-hidden">
               <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-7 bg-black rounded-b-3xl z-40"></div>
               <div className="absolute inset-0 z-30 pointer-events-none">
                  <div className="absolute top-2 left-10 text-[10px] font-bold text-white/80">9:41</div>
                  <div className="absolute top-2 right-10 flex gap-1">
                     <div className="w-3 h-3 bg-white/20 rounded-full border border-white/40"></div>
                     <div className="w-4 h-2 bg-white/40 rounded-sm"></div>
                  </div>
               </div>
               
               {/* Using MemberLandingView in preview mode */}
               <MemberLandingView config={landingConfig} isPreview />
               
               <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-32 h-1 bg-black/20 rounded-full z-40"></div>
            </div>
            
            <p className="text-center text-[10px] text-neutral-400 font-bold uppercase tracking-widest px-8">
               Preview is rendered using a standard iPhone 14 viewport. Final appearance may vary across different mobile platforms.
            </p>
         </div>
      </div>
    </div>
  );

  return (
    <div className="animate-fadeIn h-full flex flex-col">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        <div>
          <h2 className="text-3xl font-display font-extrabold text-neutral-900 tracking-tight">Digital Lifecycle Assets</h2>
          <p className="text-sm text-neutral-500 font-medium">Control the digital lifecycle and aesthetic of your club membership cards.</p>
        </div>
        <div className="flex bg-white border border-neutral-100 rounded-xl p-1 shadow-subtle">
           {[
             { id: 'distribution', label: 'Distribution & Insights' },
             { id: 'design', label: 'Card Customizer' },
             { id: 'landing', label: 'Landing Designer' },
             { id: 'settings', label: 'Alert Settings' }
           ].map(t => (
             <button 
               key={t.id}
               onClick={() => setActiveTab(t.id as any)}
               className={`px-5 py-2 rounded-lg text-xs font-bold transition-all ${activeTab === t.id ? 'bg-neutral-900 text-white' : 'text-neutral-400 hover:text-neutral-900'}`}
             >
               {t.label}
             </button>
           ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto min-h-0 pb-32 scrollbar-hide">
        {activeTab === 'distribution' && renderDistribution()}
        {activeTab === 'design' && renderCustomization()}
        {activeTab === 'landing' && renderLandingDesigner()}
        {activeTab === 'settings' && (
          <div className="bg-white border border-neutral-100 rounded-3xl p-12 text-center text-neutral-400 italic">
            Advanced settings for wallet pass metadata and push certificates are being managed via the secure vault.
          </div>
        )}
      </div>

      {/* FIXED BOTTOM ACTION BAR (Customizers Only) */}
      {(activeTab === 'design' || activeTab === 'landing') && (
        <div className="fixed bottom-0 left-0 right-0 z-[100] px-6 py-4 bg-white/80 backdrop-blur-xl border-t border-neutral-100 animate-slideUp">
           <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                 <div className="flex flex-col">
                    <p className="text-sm font-bold text-neutral-900 leading-none">
                       {activeTab === 'design' ? 'Card Template: Royal County GC (V2.4)' : 'Landing Page: Welcome Flow (V1.1)'}
                    </p>
                    <p className="text-[10px] text-neutral-400 font-bold uppercase tracking-widest mt-1">Last edited Today by Arthur Morgan</p>
                 </div>
                 <div className="h-6 w-px bg-neutral-200 hidden sm:block"></div>
                 <button className="flex items-center gap-2 text-xs font-bold text-forest-600 hover:text-forest-800 transition-all uppercase tracking-widest">
                    <History size={16} />
                    History
                 </button>
              </div>
              <div className="flex items-center gap-3 w-full sm:w-auto">
                 <button className="flex-1 sm:flex-none px-6 py-3 bg-white border border-neutral-200 text-neutral-700 rounded-xl font-bold text-sm hover:bg-neutral-50 transition-all">
                    Discard
                 </button>
                 <button className="flex-1 sm:flex-none px-8 py-3 bg-forest-500 text-white rounded-xl font-bold text-sm shadow-medium hover:bg-forest-600 transition-all flex items-center justify-center gap-2 active:scale-95">
                    <CheckCircle2 size={18} />
                    Publish Live
                 </button>
              </div>
           </div>
        </div>
      )}
    </div>
  );
};
