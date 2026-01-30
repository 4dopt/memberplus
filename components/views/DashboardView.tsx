
import React, { useState, useEffect } from 'react';
import { 
  Users, 
  UserPlus, 
  Target, 
  CreditCard, 
  MoreHorizontal, 
  Eye, 
  Send, 
  QrCode, 
  Download, 
  Smartphone,
  CheckCircle2,
  ArrowUpRight,
  TrendingUp,
  ExternalLink,
  Plus,
  Bell,
  RefreshCcw
} from 'lucide-react';
import { MetricSkeleton } from '../ui/States';

// --- Components ---

const MetricCard: React.FC<{ 
  title: string; 
  value: string; 
  label: string; 
  trend: string; 
  isPositive: boolean; 
  icon: React.ReactNode;
  children?: React.ReactNode;
}> = ({ title, value, label, trend, isPositive, icon, children }) => (
  <div className="bg-white p-6 rounded-2xl border border-neutral-100 shadow-subtle hover:shadow-medium transition-all group cursor-default flex flex-col h-full animate-fadeIn">
    <div className="flex justify-between items-start mb-4">
      <div className="p-3 bg-forest-50 rounded-xl text-forest-600 transition-colors group-hover:bg-forest-100">
        {icon}
      </div>
      <div className={`flex items-center gap-1 text-[11px] font-bold px-2 py-1 rounded-full ${isPositive ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'}`}>
        {trend}
      </div>
    </div>
    <div className="flex-1">
      <h4 className="text-[32px] md:text-[48px] font-display font-extrabold text-neutral-900 leading-none mb-2 tracking-tighter">{value}</h4>
      <p className="text-neutral-500 text-[10px] md:text-xs font-bold uppercase tracking-widest">{title}</p>
      <p className="text-neutral-400 text-[9px] md:text-[10px] mt-1 font-medium">{label}</p>
    </div>
    <div className="mt-4 pt-4 border-t border-neutral-50">
      {children}
    </div>
  </div>
);

const StatusBadge: React.FC<{ status: 'active' | 'pending' }> = ({ status }) => (
  <span className={`
    inline-flex items-center px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider
    ${status === 'active' ? 'bg-emerald-50 text-emerald-700 border border-emerald-100' : 'bg-amber-50 text-amber-700 border border-amber-100'}
  `}>
    <span className={`w-1 h-1 rounded-full mr-1 ${status === 'active' ? 'bg-emerald-500' : 'bg-amber-500'}`} />
    {status}
  </span>
);

// --- Main View ---

export const DashboardView: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  const handleRefresh = () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1000);
  };

  const recentActivity = [
    { name: 'Sebastian Vasseur', email: 's.vasseur@example.com', date: 'Oct 24, 11:20 AM', status: 'active', initials: 'SV' },
    { name: 'Marcus Sterling', email: 'm.sterling@example.com', date: 'Oct 24, 09:45 AM', status: 'pending', initials: 'MS' },
    { name: 'Eleanor Rigby', email: 'e.rigby@golf.net', date: 'Oct 23, 04:15 PM', status: 'active', initials: 'ER' },
    { name: 'Theodore Wright', email: 't.wright@pga.com', date: 'Oct 23, 02:30 PM', status: 'active', initials: 'TW' },
    { name: 'Diana Prince', email: 'diana@themyscira.com', date: 'Oct 23, 11:05 AM', status: 'pending', initials: 'DP' },
    { name: 'Arthur Penhaligon', email: 'arthur@house.com', date: 'Oct 22, 05:50 PM', status: 'active', initials: 'AP' },
  ];

  return (
    <div className="space-y-6 md:space-y-8 animate-fadeIn pb-12 relative">
      {/* Header Info */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div className="flex items-center gap-4">
          <div>
            <h2 className="text-2xl md:text-3xl font-display font-extrabold text-neutral-900 tracking-tight">Manager Command Center</h2>
            <p className="text-xs md:text-sm text-neutral-500 font-medium">Real-time overview of Royal County Golf Club operations.</p>
          </div>
          <button 
            onClick={handleRefresh}
            className={`p-2 rounded-full hover:bg-neutral-50 transition-all ${refreshing ? 'animate-spin text-forest-500' : 'text-neutral-400'}`}
          >
            <RefreshCcw size={20} />
          </button>
        </div>
        <div className="flex items-center gap-2 text-[10px] md:text-xs font-bold text-neutral-400 bg-neutral-50 px-3 py-1.5 rounded-lg border border-neutral-100">
           <span className={`w-1.5 h-1.5 md:w-2 md:h-2 rounded-full ${refreshing ? 'bg-amber-500' : 'bg-emerald-500 animate-pulse'}`} />
           {refreshing ? 'SYNCING DATA...' : 'LIVE UPDATES ENABLED'}
        </div>
      </div>

      {/* 1. Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 md:gap-6">
        {loading ? (
          Array.from({ length: 4 }).map((_, i) => <MetricSkeleton key={i} />)
        ) : (
          <>
            <MetricCard 
              title="Active Members" 
              value="1,284" 
              label="Total club capacity: 1,500" 
              trend="+3.2%" 
              isPositive 
              icon={<Users size={22} />}
            >
              <div className="flex items-center justify-between">
                <div className="flex -space-x-2">
                  {[1,2,3,4].map(i => (
                    <div key={i} className="w-5 h-5 md:w-6 md:h-6 rounded-full border-2 border-white bg-neutral-200" />
                  ))}
                  <div className="w-5 h-5 md:w-6 md:h-6 rounded-full border-2 border-white bg-forest-500 flex items-center justify-center text-[7px] md:text-[8px] text-white font-bold">+12</div>
                </div>
                <span className="text-[9px] md:text-[10px] font-bold text-forest-600">85% Capacity</span>
              </div>
            </MetricCard>

            <MetricCard 
              title="New Sign-ups" 
              value="24" 
              label="October 2024 performance" 
              trend="+12%" 
              isPositive 
              icon={<UserPlus size={22} />}
            >
              <div className="h-4 md:h-6 flex items-end gap-1">
                {[30, 45, 25, 60, 40, 75, 50, 90].map((h, i) => (
                  <div key={i} style={{ height: `${h}%` }} className="flex-1 bg-forest-200 rounded-t-[1px] group-hover:bg-forest-400 transition-colors" />
                ))}
              </div>
            </MetricCard>

            <MetricCard 
              title="Engagement" 
              value="78%" 
              label="Average weekly visit rate" 
              trend="+5.4%" 
              isPositive 
              icon={<Target size={22} />}
            >
              <div className="w-full bg-neutral-100 h-1 md:h-1.5 rounded-full overflow-hidden">
                <div className="bg-luxe-500 h-full rounded-full transition-all duration-1000" style={{ width: '78%' }} />
              </div>
            </MetricCard>

            <MetricCard 
              title="Wallet Passes" 
              value="912" 
              label="71% of total membership" 
              trend="+8.1%" 
              isPositive 
              icon={<Smartphone size={22} />}
            >
              <div className="flex items-center gap-2">
                <TrendingUp size={14} className="text-emerald-500" />
                <span className="text-[9px] md:text-[10px] font-bold text-neutral-500 uppercase tracking-wider">Growth Lead</span>
              </div>
            </MetricCard>
          </>
        )}
      </div>

      {/* 2. Main Content Grid */}
      <div className="grid grid-cols-12 gap-6 md:gap-8">
        
        {/* Activity Table/List */}
        <div className="col-span-12 lg:col-span-8">
          <div className="bg-white rounded-2xl border border-neutral-100 shadow-subtle overflow-hidden flex flex-col h-full">
            <div className="p-4 md:p-6 border-b border-neutral-50 flex items-center justify-between">
              <div>
                <h3 className="font-display font-bold text-base md:text-lg text-neutral-900 tracking-tight leading-tight">Recent Member Activity</h3>
                <p className="text-[10px] md:text-xs text-neutral-500 font-medium">Monitoring latest lifecycle events</p>
              </div>
              <button className="hidden sm:block text-[10px] font-bold text-forest-600 bg-forest-50 px-3 py-1.5 rounded-lg hover:bg-forest-100 transition-colors uppercase tracking-widest">
                Export Log
              </button>
            </div>
            
            {loading ? (
              <div className="p-12 text-center flex flex-col items-center gap-4">
                <RefreshCcw size={40} className="text-neutral-100 animate-spin" />
                <p className="text-xs font-bold text-neutral-400 uppercase tracking-widest">Fetching latest records...</p>
              </div>
            ) : (
              <>
                {/* Desktop Table */}
                <div className="hidden md:block overflow-x-auto">
                  <table className="w-full text-left">
                    <thead>
                      <tr className="bg-neutral-50/50 border-b border-neutral-50">
                        <th className="px-6 py-4 text-[10px] font-bold text-neutral-400 uppercase tracking-widest">Member</th>
                        <th className="px-6 py-4 text-[10px] font-bold text-neutral-400 uppercase tracking-widest">Signed Up</th>
                        <th className="px-6 py-4 text-[10px] font-bold text-neutral-400 uppercase tracking-widest">Status</th>
                        <th className="px-6 py-4 text-[10px] font-bold text-neutral-400 uppercase tracking-widest text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-neutral-50">
                      {recentActivity.map((member, idx) => (
                        <tr key={idx} className="hover:bg-neutral-50/50 transition-colors group">
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-3">
                              <div className="w-9 h-9 rounded-full bg-luxe-50 flex items-center justify-center text-luxe-700 font-bold text-xs border border-luxe-100 shadow-sm">
                                {member.initials}
                              </div>
                              <div>
                                <p className="text-sm font-bold text-neutral-900 leading-tight">{member.name}</p>
                                <p className="text-[10px] text-neutral-400 font-medium">{member.email}</p>
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4 text-xs font-semibold text-neutral-600">{member.date}</td>
                          <td className="px-6 py-4"><StatusBadge status={member.status as any} /></td>
                          <td className="px-6 py-4 text-right">
                            <div className="flex items-center justify-end gap-2">
                               <button className="p-2 text-neutral-300 hover:text-forest-600 hover:bg-forest-50 rounded-lg transition-all"><Eye size={16} /></button>
                               <button className="p-2 text-neutral-300 hover:text-forest-600 hover:bg-forest-50 rounded-lg transition-all"><Send size={16} /></button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Mobile List Version */}
                <div className="md:hidden divide-y divide-neutral-50">
                  {recentActivity.map((member, idx) => (
                    <div key={idx} className="p-4 flex items-center justify-between hover:bg-neutral-50 active:bg-neutral-100 transition-colors">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-luxe-50 flex items-center justify-center text-luxe-700 font-bold text-xs border border-luxe-100 shadow-sm">
                          {member.initials}
                        </div>
                        <div className="overflow-hidden">
                          <p className="text-sm font-bold text-neutral-900 leading-tight truncate">{member.name}</p>
                          <p className="text-[10px] text-neutral-400 font-medium truncate">{member.date}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <StatusBadge status={member.status as any} />
                        <button className="p-2 text-neutral-300"><MoreHorizontal size={18} /></button>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}

            <div className="mt-auto p-4 border-t border-neutral-50 bg-neutral-50/30 flex items-center justify-between">
              <p className="text-[9px] md:text-[10px] text-neutral-400 font-bold uppercase tracking-widest">Showing 6 records</p>
              <button className="text-[9px] md:text-[10px] font-bold text-forest-600 uppercase tracking-widest">View Full Log</button>
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className="col-span-12 lg:col-span-4 space-y-6 md:space-y-8">
          <div className="bg-white rounded-2xl border border-neutral-100 shadow-subtle p-6 space-y-6">
            <h3 className="font-display font-bold text-base md:text-lg text-neutral-900 tracking-tight">Quick Tools</h3>
            <div className="grid grid-cols-2 md:grid-cols-1 gap-3">
              <button className="flex flex-col md:flex-row items-center justify-center md:justify-start gap-2 md:gap-3 p-4 bg-forest-500 text-white rounded-xl font-bold text-xs md:text-sm shadow-medium hover:bg-forest-600 active:scale-[0.98] transition-all">
                <Bell size={18} />
                <span>Send Alert</span>
              </button>
              <button className="flex flex-col md:flex-row items-center justify-center md:justify-start gap-2 md:gap-3 p-4 bg-white border border-neutral-200 text-neutral-700 rounded-xl font-bold text-xs md:text-sm hover:border-forest-300 hover:text-forest-600 transition-all">
                <QrCode size={18} />
                <span>QR Sign-up</span>
              </button>
              <button className="flex flex-col md:flex-row items-center justify-center md:justify-start gap-2 md:gap-3 p-4 bg-white border border-neutral-200 text-neutral-700 rounded-xl font-bold text-xs md:text-sm hover:border-forest-300 hover:text-forest-600 transition-all">
                <Download size={18} />
                <span>Export List</span>
              </button>
              <button className="flex flex-col md:flex-row items-center justify-center md:justify-start gap-2 md:gap-3 p-4 bg-luxe-50 text-luxe-700 rounded-xl font-bold text-xs md:text-sm border border-luxe-100">
                <CreditCard size={18} />
                <span>Pass Tiers</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Action Button - Mobile Only */}
      <button className="md:hidden fixed bottom-24 right-6 w-14 h-14 bg-forest-500 text-white rounded-full flex items-center justify-center shadow-prominent active:scale-90 transition-transform z-30">
        <Plus size={24} />
      </button>
    </div>
  );
};
