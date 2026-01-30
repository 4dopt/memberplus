
import React, { useState } from 'react';
import { 
  BarChart3, 
  TrendingUp, 
  Users, 
  Smartphone, 
  Calendar, 
  ChevronDown, 
  Download, 
  ArrowUpRight, 
  ArrowDownRight, 
  MoreHorizontal, 
  PieChart, 
  Bell,
  Search,
  CheckCircle2,
  Clock,
  Filter,
  Maximize2,
  Info
} from 'lucide-react';

// --- Shared Components ---

const ChartCard: React.FC<{ title: string; subtitle?: string; children: React.ReactNode; footer?: React.ReactNode }> = ({ title, subtitle, children, footer }) => (
  <div className="bg-white rounded-[2rem] border border-neutral-100 shadow-subtle flex flex-col h-full overflow-hidden transition-all hover:shadow-medium group">
    <div className="p-6 md:p-8 flex-1">
      <div className="flex justify-between items-start mb-6">
        <div>
          <h3 className="font-display font-extrabold text-lg text-neutral-900 tracking-tight leading-tight">{title}</h3>
          {subtitle && <p className="text-[10px] md:text-xs text-neutral-400 font-bold uppercase tracking-widest mt-1">{subtitle}</p>}
        </div>
        <div className="flex gap-2">
          <button className="p-2 text-neutral-300 hover:text-forest-600 transition-colors bg-neutral-50 rounded-lg group-hover:bg-forest-50"><Download size={14} /></button>
          <button className="p-2 text-neutral-300 hover:text-neutral-900 transition-colors"><MoreHorizontal size={14} /></button>
        </div>
      </div>
      <div className="h-full min-h-[240px]">
        {children}
      </div>
    </div>
    {footer && (
      <div className="px-8 py-4 bg-neutral-50/50 border-t border-neutral-100 flex items-center justify-between">
        {footer}
      </div>
    )}
  </div>
);

// --- 1. Growth Line Chart ---

const GrowthLineChart: React.FC = () => {
  const [activeSeries, setActiveSeries] = useState(['total', 'active', 'wallet']);
  const toggleSeries = (id: string) => {
    setActiveSeries(prev => prev.includes(id) ? prev.filter(s => s !== id) : [...prev, id]);
  };

  return (
    <div className="bg-white rounded-[2.5rem] border border-neutral-100 shadow-subtle p-8 md:p-10 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-forest-50/30 rounded-full blur-3xl -mr-48 -mt-48 pointer-events-none"></div>
      
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-10 relative z-10">
        <div>
          <h3 className="font-display font-extrabold text-2xl md:text-3xl text-neutral-900 tracking-tighter mb-2">Member Growth Velocity</h3>
          <p className="text-sm text-neutral-500 font-medium">Monitoring the exponential scaling of your golf community.</p>
        </div>
        <div className="flex flex-wrap gap-4">
          {[
            { id: 'total', label: 'Total Members', color: 'bg-forest-500', value: '1,284' },
            { id: 'active', label: 'Active (30d)', color: 'bg-emerald-400', value: '942' },
            { id: 'wallet', label: 'Wallet Passes', color: 'bg-luxe-500', value: '812' },
          ].map(s => (
            <button 
              key={s.id}
              onClick={() => toggleSeries(s.id)}
              className={`px-4 py-3 rounded-2xl border transition-all flex flex-col items-start gap-1 min-w-[140px]
                ${activeSeries.includes(s.id) ? 'bg-white border-neutral-200 shadow-sm' : 'bg-neutral-50/50 border-transparent opacity-40'}
              `}
            >
              <div className="flex items-center gap-2">
                <div className={`w-2 h-2 rounded-full ${s.color}`}></div>
                <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest leading-none">{s.label}</span>
              </div>
              <span className="text-xl font-display font-extrabold text-neutral-900 leading-none">{s.value}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="h-[350px] w-full relative">
        <svg className="w-full h-full overflow-visible" viewBox="0 0 1000 350" preserveAspectRatio="none">
          {/* Grid lines */}
          {[0, 1, 2, 3, 4].map(i => (
            <line key={i} x1="0" y1={350 - i * 87.5} x2="1000" y2={350 - i * 87.5} stroke="#F3F4F6" strokeWidth="1" />
          ))}

          {/* Series lines (Bezier) */}
          {activeSeries.includes('total') && (
            <g>
              <path 
                d="M0,320 C150,300 300,340 450,220 C600,240 750,140 900,100 L1000,80" 
                fill="none" stroke="#2D5016" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" 
                className="animate-dash"
              />
              <path d="M0,320 C150,300 300,340 450,220 C600,240 750,140 900,100 L1000,80 L1000,350 L0,350 Z" fill="url(#forestGrad)" opacity="0.08" />
            </g>
          )}
          {activeSeries.includes('active') && (
            <path d="M0,335 C150,315 300,330 450,260 C600,280 750,190 900,150 L1000,130" fill="none" stroke="#34D399" strokeWidth="3" strokeDasharray="8 8" strokeLinecap="round" />
          )}
          {activeSeries.includes('wallet') && (
            <path d="M0,345 C150,335 300,345 450,310 C600,320 750,240 900,200 L1000,190" fill="none" stroke="#D4AF37" strokeWidth="3" strokeDasharray="2 6" strokeLinecap="round" />
          )}

          <defs>
            <linearGradient id="forestGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#2D5016" />
              <stop offset="100%" stopColor="#fff" />
            </linearGradient>
          </defs>
        </svg>

        {/* Labels */}
        <div className="flex justify-between mt-6 px-2">
          {['Oct 23', 'Jan 24', 'Apr 24', 'Jul 24', 'Oct 24'].map(m => (
            <span key={m} className="text-[9px] font-bold text-neutral-400 uppercase tracking-widest">{m}</span>
          ))}
        </div>

        {/* Campaign Annotation */}
        <div className="absolute top-[220px] left-[450px] -translate-x-1/2 flex flex-col items-center">
          <div className="h-20 w-px bg-forest-200 border-dashed border-l"></div>
          <div className="bg-white border border-neutral-100 px-3 py-2 rounded-xl shadow-medium text-center -mt-2">
            <p className="text-[8px] font-bold text-forest-600 uppercase tracking-widest mb-1">Spring Classic</p>
            <p className="text-[10px] font-extrabold text-neutral-900">+112 Members</p>
          </div>
        </div>
      </div>
    </div>
  );
};

// --- 2. Engagement Heatmap ---

const HeatmapCalendar: React.FC = () => {
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const intensities = ['bg-neutral-50', 'bg-forest-50', 'bg-forest-100', 'bg-forest-300', 'bg-forest-500', 'bg-forest-700'];

  return (
    <ChartCard title="Facility Engagement Heatmap" subtitle="Active check-ins by frequency and volume">
      <div className="flex flex-col gap-4">
        <div className="flex justify-end gap-4 mb-4">
          <div className="flex items-center gap-2">
            <span className="text-[8px] font-bold text-neutral-400 uppercase">Less</span>
            <div className="flex gap-0.5">
              {intensities.map((color, i) => <div key={i} className={`w-3 h-3 rounded-sm ${color}`}></div>)}
            </div>
            <span className="text-[8px] font-bold text-neutral-400 uppercase">More</span>
          </div>
        </div>
        <div className="grid grid-cols-[30px_1fr] gap-4 overflow-x-auto pb-4 scrollbar-hide">
          <div className="space-y-1.5 pt-1">
            {months.map(m => <div key={m} className="h-4 text-[8px] font-bold text-neutral-300 uppercase leading-none flex items-center">{m}</div>)}
          </div>
          <div className="space-y-1.5">
            {Array.from({ length: 12 }).map((_, mIdx) => (
              <div key={mIdx} className="flex gap-1">
                {Array.from({ length: 31 }).map((_, dIdx) => {
                  const intensity = Math.floor(Math.random() * 6);
                  return (
                    <div 
                      key={dIdx} 
                      className={`w-4 h-4 rounded-[3px] shrink-0 transition-all hover:ring-2 hover:ring-forest-200 cursor-help ${intensities[intensity]}`}
                      title={`${months[mIdx]} ${dIdx + 1}: ${intensity * 4} check-ins`}
                    ></div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </div>
    </ChartCard>
  );
};

// --- 3. Demographic Distribution ---

const AgeBarChart: React.FC = () => {
  const data = [
    { label: '18-25', value: 12, color: 'bg-neutral-200' },
    { label: '26-35', value: 28, color: 'bg-forest-300' },
    { label: '36-45', value: 42, color: 'bg-forest-500' },
    { label: '46-55', value: 15, color: 'bg-neutral-200' },
    { label: '56-65', value: 8, color: 'bg-neutral-200' },
    { label: '66+', value: 5, color: 'bg-neutral-200' },
  ];

  return (
    <div className="space-y-5">
      {data.map(item => (
        <div key={item.label} className="space-y-1.5">
          <div className="flex justify-between items-end">
            <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest">{item.label}</span>
            <span className={`text-xs font-bold ${item.value > 30 ? 'text-forest-600' : 'text-neutral-500'}`}>{item.value}%</span>
          </div>
          <div className="h-2 w-full bg-neutral-50 rounded-full overflow-hidden">
            <div 
              className={`h-full rounded-full ${item.color} transition-all duration-1000`} 
              style={{ width: `${item.value}%` }}
            />
          </div>
        </div>
      ))}
    </div>
  );
};

const TenureDonut: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center h-full relative">
      <div className="w-48 h-48 relative">
        <svg className="w-full h-full transform -rotate-90">
          <circle cx="96" cy="96" r="80" fill="none" stroke="#F3F4F6" strokeWidth="20" />
          {/* New */}
          <circle cx="96" cy="96" r="80" fill="none" stroke="#D4AF37" strokeWidth="20" strokeDasharray="502.4" strokeDashoffset="420" />
          {/* Recent */}
          <circle cx="96" cy="96" r="80" fill="none" stroke="#2D5016" strokeWidth="20" strokeDasharray="502.4" strokeDashoffset="380" className="transform rotate-60" />
          {/* Established */}
          <circle cx="96" cy="96" r="80" fill="none" stroke="#A5BC99" strokeWidth="20" strokeDasharray="502.4" strokeDashoffset="300" className="transform rotate-140" />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <p className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest leading-none">Total</p>
          <p className="text-3xl font-display font-extrabold text-neutral-900 leading-tight">1,284</p>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-x-8 gap-y-2 mt-8 w-full">
         {[
           { label: 'New (<3m)', value: '15%', color: 'bg-luxe-500' },
           { label: 'Recent (3-12m)', value: '25%', color: 'bg-forest-500' },
           { label: 'Established (1-3y)', value: '40%', color: 'bg-forest-200' },
           { label: 'Loyal (3y+)', value: '20%', color: 'bg-neutral-200' },
         ].map(s => (
           <div key={s.label} className="flex items-center gap-2">
             <div className={`w-2 h-2 rounded-full ${s.color}`}></div>
             <div className="flex-1 overflow-hidden">
               <p className="text-[8px] font-bold text-neutral-400 uppercase truncate">{s.label}</p>
               <p className="text-[11px] font-extrabold text-neutral-900 leading-none">{s.value}</p>
             </div>
           </div>
         ))}
      </div>
    </div>
  );
};

// --- 4. Performance Funnel ---

const DeliveryFunnel: React.FC = () => {
  const stages = [
    { label: 'Alerts Sent', value: '1,284', percentage: 100, color: 'bg-neutral-100', dropoff: '0%' },
    { label: 'Delivered', value: '1,272', percentage: 99, color: 'bg-forest-200', dropoff: '1.2%' },
    { label: 'Seen/Opened', value: '984', percentage: 76, color: 'bg-forest-400', dropoff: '23%' },
    { label: 'CTA Tapped', value: '342', percentage: 26, color: 'bg-forest-600', dropoff: '65%' },
  ];

  return (
    <div className="space-y-4 py-4">
      {stages.map((s, i) => (
        <div key={s.label} className="relative">
          <div className="flex justify-between items-center mb-2 px-2">
            <div>
              <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest">{s.label}</span>
              <p className="text-sm font-extrabold text-neutral-900">{s.value}</p>
            </div>
            <div className="text-right">
              <span className="text-[10px] font-bold text-forest-600 bg-forest-50 px-2 py-0.5 rounded-full">{s.percentage}%</span>
              {i > 0 && <p className="text-[8px] font-bold text-rose-400 uppercase mt-0.5">-{s.dropoff} drop</p>}
            </div>
          </div>
          <div className="h-10 w-full relative">
            <div 
              className={`h-full rounded-r-xl ${s.color} transition-all duration-1000 shadow-sm`}
              style={{ width: `${s.percentage}%` }}
            />
          </div>
        </div>
      ))}
    </div>
  );
};

// --- 5. Gauges ---

const EngagementGauge: React.FC = () => (
  <div className="flex flex-col items-center justify-center h-full space-y-6">
    <div className="relative w-64 h-32 overflow-hidden">
      <svg className="w-full h-full transform translate-y-4">
        <path d="M 10 120 A 110 110 0 0 1 246 120" fill="none" stroke="#F3F4F6" strokeWidth="24" strokeLinecap="round" />
        <path d="M 10 120 A 110 110 0 0 1 246 120" fill="none" stroke="url(#gaugeGrad)" strokeWidth="24" strokeLinecap="round" strokeDasharray="370" strokeDashoffset="81" className="transition-all duration-1000 ease-out" />
        <defs>
          <linearGradient id="gaugeGrad">
            <stop offset="0%" stopColor="#FB7185" />
            <stop offset="50%" stopColor="#D4AF37" />
            <stop offset="100%" stopColor="#10B981" />
          </linearGradient>
        </defs>
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-end pb-2">
        <p className="text-4xl font-display font-extrabold text-neutral-900 leading-none">78</p>
        <p className="text-[10px] font-bold text-emerald-500 uppercase tracking-widest mt-1">Excellent Score</p>
      </div>
    </div>
    <div className="w-full grid grid-cols-3 gap-2 px-8">
       {['Health', 'Activity', 'Loyalty'].map(m => (
         <div key={m} className="text-center">
            <p className="text-[8px] font-bold text-neutral-400 uppercase tracking-widest">{m}</p>
            <p className="text-xs font-bold text-neutral-700">92%</p>
         </div>
       ))}
    </div>
  </div>
);

// --- Main Page Component ---

export const AnalyticsView: React.FC = () => {
  const [dateRange, setDateRange] = useState('30D');

  return (
    <div className="animate-fadeIn space-y-10 pb-24 h-full overflow-y-auto pr-2 scrollbar-hide">
      {/* Header & Controls */}
      <div className="flex flex-col xl:flex-row justify-between items-start xl:items-center gap-6">
        <div>
          <h2 className="text-3xl font-display font-extrabold text-neutral-900 tracking-tight leading-tight">Intelligence Dashboard</h2>
          <p className="text-sm text-neutral-500 font-medium mt-1">Real-time member lifecycle and facility performance analytics.</p>
        </div>

        <div className="flex flex-wrap items-center gap-3 w-full xl:w-auto">
          <div className="flex bg-white border border-neutral-100 rounded-2xl p-1.5 shadow-subtle overflow-hidden">
            {['7D', '30D', '3M', '1Y', 'ALL'].map((preset) => (
              <button
                key={preset}
                onClick={() => setDateRange(preset)}
                className={`px-4 py-2 rounded-xl text-[10px] font-bold uppercase tracking-[0.15em] transition-all
                  ${dateRange === preset ? 'bg-neutral-900 text-white shadow-medium' : 'text-neutral-400 hover:text-neutral-600'}
                `}
              >
                {preset}
              </button>
            ))}
          </div>
          <button className="flex items-center justify-center gap-2 px-6 py-3.5 bg-white border border-neutral-100 rounded-2xl text-[10px] font-extrabold text-neutral-700 shadow-subtle hover:bg-neutral-50 transition-all uppercase tracking-widest">
            <Calendar size={14} className="text-forest-500" />
            Oct Range
            <ChevronDown size={14} />
          </button>
        </div>
      </div>

      {/* Primary Line Chart */}
      <GrowthLineChart />

      {/* Multi-grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        
        {/* Row 1, Left: Heatmap */}
        <div className="lg:col-span-8">
          <HeatmapCalendar />
        </div>

        {/* Row 1, Right: Engagement Gauge */}
        <div className="lg:col-span-4">
          <ChartCard title="Overall Wellness" subtitle="Community health score">
            <EngagementGauge />
          </ChartCard>
        </div>

        {/* Row 2, Left: Tenure Donut */}
        <div className="lg:col-span-4">
          <ChartCard title="Membership Tenure" subtitle="Retention distribution">
             <TenureDonut />
          </ChartCard>
        </div>

        {/* Row 2, Center: Age Distribution */}
        <div className="lg:col-span-4">
          <ChartCard title="Age Demographics" subtitle="Segmented member profiles">
             <AgeBarChart />
          </ChartCard>
        </div>

        {/* Row 2, Right: Delivery Funnel */}
        <div className="lg:col-span-4">
          <ChartCard title="Notification Funnel" subtitle="Push conversion tracking">
             <DeliveryFunnel />
          </ChartCard>
        </div>

      </div>

      {/* Comparative View Footer */}
      <div className="bg-neutral-900 rounded-[2.5rem] p-10 text-white flex flex-col md:flex-row items-center justify-between gap-10 overflow-hidden relative shadow-prominent">
        <div className="absolute top-0 left-0 w-64 h-64 bg-luxe-500/20 rounded-full blur-3xl -ml-32 -mt-32"></div>
        <div className="relative z-10">
          <h4 className="text-xl font-display font-extrabold tracking-tight mb-2">Month-over-Month Performance</h4>
          <p className="text-sm text-neutral-400 max-w-md leading-relaxed">Your club is currently performing <span className="text-emerald-400 font-extrabold">14.2% better</span> than the historical October average. Wallet pass adoption is leading as your primary retention driver.</p>
        </div>
        <div className="flex gap-8 relative z-10">
           <div className="text-center">
             <p className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest mb-1">New Sign-ups</p>
             <div className="flex items-center gap-2">
                <span className="text-3xl font-display font-extrabold text-white">+24</span>
                <ArrowUpRight size={20} className="text-emerald-500" />
             </div>
           </div>
           <div className="w-px h-12 bg-white/10 hidden md:block"></div>
           <div className="text-center">
             <p className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest mb-1">Installs</p>
             <div className="flex items-center gap-2">
                <span className="text-3xl font-display font-extrabold text-white">+82</span>
                <ArrowUpRight size={20} className="text-emerald-500" />
             </div>
           </div>
        </div>
        <button className="relative z-10 px-8 py-4 bg-white text-neutral-900 rounded-2xl font-bold text-xs uppercase tracking-widest hover:bg-neutral-100 transition-all active:scale-95 shadow-lg">
           Generate Full Audit Report
        </button>
      </div>
    </div>
  );
};
