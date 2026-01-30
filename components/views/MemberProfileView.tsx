
import React, { useState } from 'react';
import { 
  ArrowLeft, 
  Bell, 
  Edit3, 
  MoreHorizontal, 
  CheckCircle2, 
  Mail, 
  Phone, 
  Calendar, 
  Gift, 
  Smartphone, 
  QrCode, 
  TrendingUp, 
  Activity, 
  ChevronRight,
  ShieldCheck,
  Send,
  Zap,
  Filter,
  Download,
  AlertCircle
} from 'lucide-react';
import { MOCK_MEMBERS, Member } from './MembersView';

interface MemberProfileViewProps {
  memberId: string;
  onBack: () => void;
}

export const MemberProfileView: React.FC<MemberProfileViewProps> = ({ memberId, onBack }) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'alerts' | 'activity'>('overview');
  const [logFilter, setLogFilter] = useState('All');
  const member = MOCK_MEMBERS.find(m => m.id === memberId) || MOCK_MEMBERS[0];

  const renderOverview = () => (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start animate-fadeIn">
      {/* Cards 1 & 2 - Personal & Wallet (8 columns on large) */}
      <div className="lg:col-span-8 space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Card 1: Personal Information */}
          <div className="bg-white rounded-3xl border border-neutral-100 shadow-subtle p-6 space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="font-display font-bold text-lg text-neutral-900 tracking-tight">Personal Information</h3>
              <button className="p-2 text-neutral-400 hover:text-forest-600 transition-colors"><Edit3 size={16} /></button>
            </div>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-neutral-50 rounded-lg text-neutral-400"><Mail size={16} /></div>
                <div className="overflow-hidden">
                  <p className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest">Email Address</p>
                  <p className="text-sm font-bold text-neutral-700 flex items-center gap-2 truncate">
                    {member.email}
                    <span className="bg-emerald-50 text-emerald-600 text-[8px] px-1.5 py-0.5 rounded uppercase font-bold flex-shrink-0">Verified</span>
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="p-2 bg-neutral-50 rounded-lg text-neutral-400"><Phone size={16} /></div>
                <div>
                  <p className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest">Phone Number</p>
                  <p className="text-sm font-bold text-neutral-700">+1 (555) 012-3456</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="p-2 bg-neutral-50 rounded-lg text-neutral-400"><Calendar size={16} /></div>
                <div>
                  <p className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest">Join Date</p>
                  <p className="text-sm font-bold text-neutral-700">{member.joinDate}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="p-2 bg-neutral-50 rounded-lg text-neutral-400"><Gift size={16} /></div>
                <div>
                  <p className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest">Birthday</p>
                  <p className="text-sm font-bold text-neutral-700">October 12, 1988</p>
                </div>
              </div>
            </div>
            <div className="pt-4 border-t border-neutral-50">
               <p className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest mb-2">Preferred Contact Method</p>
               <div className="flex gap-2">
                  <span className="px-3 py-1 bg-forest-50 text-forest-600 rounded-full text-[10px] font-bold">Email</span>
                  <span className="px-3 py-1 bg-neutral-50 text-neutral-400 rounded-full text-[10px] font-bold">SMS</span>
               </div>
            </div>
          </div>

          {/* Card 2: Engagement Metrics */}
          <div className="bg-white rounded-3xl border border-neutral-100 shadow-subtle p-6 space-y-6">
            <h3 className="font-display font-bold text-lg text-neutral-900 tracking-tight">Engagement Metrics</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-neutral-50 rounded-2xl">
                <p className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest mb-1">Total Visits</p>
                <p className="text-2xl font-display font-extrabold text-neutral-900 leading-none">142</p>
              </div>
              <div className="p-4 bg-neutral-50 rounded-2xl">
                <p className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest mb-1">Perks Redeemed</p>
                <p className="text-2xl font-display font-extrabold text-neutral-900 leading-none">12</p>
              </div>
            </div>
            <div className="space-y-4">
               <div>
                  <div className="flex justify-between items-end mb-2">
                     <p className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest">Engagement Score</p>
                     <span className="text-sm font-extrabold text-forest-600">88/100</span>
                  </div>
                  <div className="w-full bg-neutral-100 h-2 rounded-full overflow-hidden">
                    <div className="bg-gradient-to-r from-luxe-400 to-forest-500 h-full rounded-full" style={{ width: '88%' }} />
                  </div>
               </div>
               <div className="pt-2 flex items-center justify-between">
                  <div>
                    <p className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest mb-1">Avg Rounds / Month</p>
                    <p className="text-lg font-bold text-neutral-700 flex items-center gap-1.5">
                      8.4
                      <span className="text-emerald-500 text-[10px] font-bold flex items-center"><TrendingUp size={10} className="mr-0.5" /> +2.1</span>
                    </p>
                  </div>
                  <div className="h-10 flex items-end gap-1">
                     {[20, 35, 15, 45, 30, 60].map((h, i) => (
                       <div key={i} className="w-2 bg-forest-100 rounded-t-sm" style={{ height: `${h}%` }} />
                     ))}
                  </div>
               </div>
            </div>
          </div>
        </div>

        {/* Card 3: Wallet Pass Status */}
        <div className="bg-white rounded-3xl border border-neutral-100 shadow-subtle p-8 flex flex-col md:flex-row gap-8 items-center">
          <div className="w-[200px] flex-shrink-0">
             <div className="rounded-2xl bg-forest-600 aspect-[1/1.6] p-4 text-white relative shadow-medium overflow-hidden scale-90">
                <div className="flex justify-between items-center mb-6">
                   <div className="w-5 h-5 bg-white rounded flex items-center justify-center text-forest-600 text-[10px] font-bold">F</div>
                   <span className="text-[8px] opacity-60 font-bold uppercase tracking-widest">Gold</span>
                </div>
                <div className="space-y-4 mb-6">
                   <div>
                      <p className="text-[7px] opacity-60 uppercase mb-0.5">{member.name}</p>
                      <p className="text-[10px] font-bold truncate">PLATINUM EQUITY</p>
                   </div>
                   <div className="grid grid-cols-2 gap-2">
                      <div><p className="text-[6px] opacity-60">Handicap</p><p className="text-[9px] font-bold">8.4</p></div>
                      <div><p className="text-[6px] opacity-60">Since</p><p className="text-[9px] font-bold">JAN '24</p></div>
                   </div>
                </div>
                <div className="absolute bottom-4 left-4 right-4 flex flex-col items-center gap-2">
                   <div className="bg-white p-1 rounded-lg"><QrCode size={50} className="text-neutral-900" /></div>
                   <p className="text-[6px] opacity-50 font-mono">RC-{member.id}</p>
                </div>
             </div>
          </div>
          <div className="flex-1 space-y-6">
             <div className="flex items-center justify-between">
                <div>
                   <h3 className="font-display font-bold text-xl text-neutral-900">Digital Wallet Pass</h3>
                   <div className="flex items-center gap-2 mt-1">
                      <span className={`w-2 h-2 rounded-full ${member.walletStatus === 'installed' ? 'bg-emerald-500' : 'bg-neutral-300'}`}></span>
                      <p className="text-xs font-bold text-neutral-500 uppercase tracking-widest">
                        {member.walletStatus === 'installed' ? 'Installed & Active' : 'Pending Installation'}
                      </p>
                   </div>
                </div>
                {member.walletStatus === 'installed' && (
                  <div className="text-right">
                     <p className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest">Last Synced</p>
                     <p className="text-xs font-bold text-neutral-700">Oct 24, 02:15 PM</p>
                  </div>
                )}
             </div>
             
             <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 border border-neutral-100 rounded-2xl flex items-center gap-3">
                   <Smartphone className="text-neutral-400" size={20} />
                   <div>
                      <p className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest">Platform</p>
                      <p className="text-xs font-bold text-neutral-700">Apple Wallet</p>
                   </div>
                </div>
                <div className="p-4 border border-neutral-100 rounded-2xl flex items-center gap-3">
                   <ShieldCheck className="text-neutral-400" size={20} />
                   <div>
                      <p className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest">Security</p>
                      <p className="text-xs font-bold text-emerald-600">Dynamic QR Enabled</p>
                   </div>
                </div>
             </div>

             <div className="flex gap-3">
                {member.walletStatus === 'installed' ? (
                  <button className="flex-1 bg-forest-500 text-white py-3 rounded-xl font-bold text-sm hover:bg-forest-600 shadow-medium transition-all active:scale-[0.98]">Push Force Sync</button>
                ) : (
                  <button className="flex-1 bg-forest-500 text-white py-3 rounded-xl font-bold text-sm hover:bg-forest-600 shadow-medium transition-all active:scale-[0.98]">Send Reinstall Link</button>
                )}
                <button className="flex-1 bg-white border border-neutral-200 text-neutral-700 py-3 rounded-xl font-bold text-sm hover:bg-neutral-50 transition-all">Revoke Access</button>
             </div>
          </div>
        </div>
      </div>

      {/* Right Column (Timeline) */}
      <div className="lg:col-span-4 space-y-8">
        <div className="bg-white rounded-3xl border border-neutral-100 shadow-subtle p-6 space-y-6">
          <div className="flex items-center justify-between">
             <h3 className="font-display font-bold text-lg text-neutral-900 tracking-tight">Recent Activity</h3>
             <Activity size={18} className="text-neutral-400" />
          </div>
          <div className="space-y-8 relative">
            <div className="absolute left-4 top-2 bottom-2 w-px bg-neutral-100"></div>
            {[
              { event: 'Round Started: 18 Holes', time: '2 days ago', icon: <CheckCircle2 size={12} />, color: 'bg-emerald-500' },
              { event: 'Pro Shop Purchase', time: 'Oct 18, 10:45 AM', icon: <Zap size={12} />, color: 'bg-luxe-500' },
              { event: 'Pass Re-installed', time: 'Oct 12, 09:12 AM', icon: <Smartphone size={12} />, color: 'bg-forest-500' },
              { event: 'Profile Updated', time: 'Oct 05, 03:00 PM', icon: <Edit3 size={12} />, color: 'bg-blue-500' },
            ].map((item, i) => (
              <div key={i} className="flex gap-4 relative z-10">
                <div className={`w-8 h-8 rounded-full ${item.color} text-white flex items-center justify-center flex-shrink-0 shadow-sm ring-4 ring-white`}>
                   {item.icon}
                </div>
                <div>
                   <p className="text-xs font-bold text-neutral-900 leading-tight">{item.event}</p>
                   <p className="text-[10px] text-neutral-400 font-medium mt-0.5">{item.time}</p>
                </div>
              </div>
            ))}
          </div>
          <button onClick={() => setActiveTab('activity')} className="w-full text-[10px] font-bold text-neutral-400 uppercase tracking-widest hover:text-forest-600 pt-4 border-t border-neutral-50">View Full History</button>
        </div>

        <div className="bg-neutral-900 rounded-3xl p-8 text-white relative overflow-hidden">
           <div className="relative z-10">
              <p className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest mb-4">Internal Notes</p>
              <p className="text-sm italic text-neutral-300 leading-relaxed mb-6">
                "Prefer morning tee times. High sensitivity to slow play. VIP cart preference."
              </p>
              <button className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-luxe-400">
                 Update Note
                 <ChevronRight size={14} />
              </button>
           </div>
        </div>
      </div>
    </div>
  );

  const renderAlerts = () => (
    <div className="bg-white rounded-3xl border border-neutral-100 shadow-subtle p-8 space-y-8 animate-fadeIn">
      <div className="flex justify-between items-center">
        <div>
          <h3 className="font-display font-bold text-xl text-neutral-900">Communication History</h3>
          <p className="text-sm text-neutral-500 font-medium">History of push notifications and lock-screen alerts.</p>
        </div>
        <button className="px-5 py-2.5 bg-forest-500 text-white text-sm font-bold rounded-xl hover:bg-forest-600 shadow-medium transition-all flex items-center gap-2">
           <Bell size={18} />
           Send New Alert
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left">
           <thead>
              <tr className="bg-neutral-50 border-y border-neutral-100">
                 <th className="px-6 py-4 text-[10px] font-bold text-neutral-400 uppercase tracking-widest">Sent Date</th>
                 <th className="px-6 py-4 text-[10px] font-bold text-neutral-400 uppercase tracking-widest">Title / Content</th>
                 <th className="px-6 py-4 text-[10px] font-bold text-neutral-400 uppercase tracking-widest">Status</th>
                 <th className="px-6 py-4 text-[10px] font-bold text-neutral-400 uppercase tracking-widest text-right">Interaction</th>
              </tr>
           </thead>
           <tbody className="divide-y divide-neutral-50">
              {[
                { date: 'Oct 24, 09:12 AM', title: 'Frost Delay: Course Open at 10:00', status: 'Delivered', open: true },
                { date: 'Oct 20, 02:45 PM', title: 'New Member Perks are here!', status: 'Delivered', open: true },
                { date: 'Oct 15, 08:30 AM', title: 'Invitational Tournament Registration', status: 'Delivered', open: false },
                { date: 'Oct 02, 11:15 AM', title: 'Pro Shop Flash Sale', status: 'Expired', open: true },
              ].map((alert, i) => (
                <tr key={i} className="hover:bg-neutral-50/50 transition-colors">
                  <td className="px-6 py-4 text-xs font-bold text-neutral-700">{alert.date}</td>
                  <td className="px-6 py-4 max-w-xs">
                     <p className="text-xs font-bold text-neutral-800 truncate">{alert.title}</p>
                     <p className="text-[10px] text-neutral-400 truncate mt-0.5">Please check the app for full details regarding today's schedule.</p>
                  </td>
                  <td className="px-6 py-4">
                     <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-widest ${alert.status === 'Delivered' ? 'bg-emerald-50 text-emerald-600' : 'bg-neutral-100 text-neutral-400'}`}>
                        {alert.status}
                     </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                     <span className={`text-[10px] font-bold uppercase tracking-widest ${alert.open ? 'text-forest-600' : 'text-neutral-300'}`}>
                        {alert.open ? 'Opened (42s)' : 'Not Opened'}
                     </span>
                  </td>
                </tr>
              ))}
           </tbody>
        </table>
      </div>
    </div>
  );

  const renderActivityLog = () => (
    <div className="bg-white rounded-3xl border border-neutral-100 shadow-subtle flex flex-col h-full animate-fadeIn min-h-[500px]">
      <div className="p-8 border-b border-neutral-100 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <h3 className="font-display font-bold text-xl text-neutral-900">Member Audit Trail</h3>
          <p className="text-sm text-neutral-500 font-medium">Detailed history of actions and automated lifecycle events.</p>
        </div>
        <div className="flex items-center gap-3 w-full md:w-auto">
          <div className="relative flex-1 md:w-64">
             <Filter className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" size={14} />
             <select 
               value={logFilter}
               onChange={(e) => setLogFilter(e.target.value)}
               className="w-full bg-neutral-50 border border-neutral-100 rounded-xl pl-9 pr-4 py-2 text-xs font-bold outline-none focus:ring-2 focus:ring-forest-500/10 appearance-none"
             >
                <option>All Activities</option>
                <option>Check-ins</option>
                <option>Wallet Events</option>
                <option>Financials</option>
             </select>
          </div>
          <button className="p-2 border border-neutral-100 rounded-xl hover:bg-neutral-50 text-neutral-400 hover:text-neutral-600 transition-colors">
             <Download size={18} />
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-x-auto">
         <table className="w-full text-left">
            <thead>
               <tr className="bg-neutral-50/50">
                  <th className="px-8 py-4 text-[10px] font-bold text-neutral-400 uppercase tracking-[0.2em]">Timestamp</th>
                  <th className="px-8 py-4 text-[10px] font-bold text-neutral-400 uppercase tracking-[0.2em]">Action Type</th>
                  <th className="px-8 py-4 text-[10px] font-bold text-neutral-400 uppercase tracking-[0.2em]">Source</th>
                  <th className="px-8 py-4 text-[10px] font-bold text-neutral-400 uppercase tracking-[0.2em]">Details</th>
               </tr>
            </thead>
            <tbody className="divide-y divide-neutral-50">
               {[
                 { time: 'Oct 24, 02:15 PM', type: 'Wallet Pass Sync', source: 'Apple Wallet', detail: 'Update handicap index to 8.4', color: 'text-forest-600' },
                 { time: 'Oct 24, 01:42 PM', type: 'Course Entry', source: 'Clubhouse NFC', detail: 'Verified at Front Desk', color: 'text-neutral-900' },
                 { time: 'Oct 23, 11:20 AM', type: 'Account Update', source: 'Admin Console', detail: 'Email address verified', color: 'text-blue-600' },
                 { time: 'Oct 22, 05:30 PM', type: 'Notification Delivery', source: 'Cloud Engine', detail: 'Alert "Invitational registration" delivered', color: 'text-neutral-500' },
                 { time: 'Oct 18, 09:00 AM', type: 'Check-in', source: 'Pro Shop Terminal', detail: 'Tee Time #A14 started', color: 'text-emerald-600' },
                 { time: 'Oct 15, 03:12 PM', type: 'Financial', source: 'Stripe Billing', detail: 'Monthly dues $350.00 processed', color: 'text-neutral-900' },
               ].map((log, i) => (
                 <tr key={i} className="hover:bg-neutral-50/30 transition-colors">
                    <td className="px-8 py-5 text-xs font-medium text-neutral-400">{log.time}</td>
                    <td className="px-8 py-5">
                       <span className={`text-[10px] font-extrabold uppercase tracking-widest ${log.color}`}>
                          {log.type}
                       </span>
                    </td>
                    <td className="px-8 py-5 text-xs font-bold text-neutral-600">{log.source}</td>
                    <td className="px-8 py-5 text-xs font-medium text-neutral-500">{log.detail}</td>
                 </tr>
               ))}
            </tbody>
         </table>
      </div>
      
      <div className="p-6 bg-neutral-50/30 text-center border-t border-neutral-50">
         <p className="text-[10px] font-bold text-neutral-300 uppercase tracking-widest italic">Viewing last 24 entries from full audit trail</p>
      </div>
    </div>
  );

  return (
    <div className="animate-fadeIn space-y-8 pb-12 h-full flex flex-col">
      {/* 1. Header Section */}
      <div className="relative rounded-[2.5rem] bg-gradient-to-r from-forest-600 to-forest-800 p-8 md:p-12 text-white overflow-hidden shadow-prominent flex-shrink-0">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-white/5 rounded-full -mr-32 -mt-32 blur-3xl"></div>
        <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-end gap-8">
          <div className="flex flex-col md:flex-row items-center gap-8 text-center md:text-left">
            <div className="w-32 h-32 rounded-full border-4 border-white/20 bg-forest-100 flex items-center justify-center text-forest-700 text-4xl font-display font-extrabold shadow-medium relative group">
               {member.initials}
            </div>
            <div className="space-y-2">
              <div className="flex flex-wrap items-center justify-center md:justify-start gap-3">
                <h2 className="text-4xl font-display font-extrabold tracking-tight">{member.name}</h2>
                <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest border border-white/30 ${member.status === 'active' ? 'bg-emerald-500/20 text-emerald-300' : 'bg-rose-500/20 text-rose-300'}`}>
                   {member.status}
                </span>
              </div>
              <div className="flex flex-wrap items-center justify-center md:justify-start gap-x-6 gap-y-2 text-forest-100 text-sm font-medium">
                <p className="flex items-center gap-2">
                   <span className="opacity-60 text-[10px] font-bold uppercase tracking-widest">ID</span>
                   <span className="font-mono">{member.id}</span>
                </p>
                <p className="flex items-center gap-2">
                   <span className="opacity-60 text-[10px] font-bold uppercase tracking-widest">Since</span>
                   <span>{member.joinDate}</span>
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
             <button className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-6 py-3.5 bg-luxe-500 text-white rounded-xl font-bold text-sm shadow-medium hover:bg-luxe-600 active:scale-[0.98] transition-all">
                <Send size={18} />
                Send Alert to Lock Screen
             </button>
             <button className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-6 py-3.5 bg-white/10 text-white border border-white/20 rounded-xl font-bold text-sm hover:bg-white/20 transition-all">
                <Edit3 size={18} />
                Edit Member
             </button>
             <button className="flex-1 sm:flex-none p-3.5 bg-white/10 text-white border border-white/20 rounded-xl hover:bg-white/20 transition-all">
                <MoreHorizontal size={20} />
             </button>
          </div>
        </div>
      </div>

      {/* 2. Navigation Tabs */}
      <div className="flex items-center gap-2 border-b border-neutral-100 flex-shrink-0">
         <button onClick={onBack} className="p-3 text-neutral-400 hover:text-neutral-900 transition-all mr-2">
            <ArrowLeft size={20} />
         </button>
         {[
           { id: 'overview', label: 'Overview', icon: LayoutDashboard },
           { id: 'alerts', label: 'Alerts & Notifications', icon: Bell },
           { id: 'activity', label: 'Activity Log', icon: Activity },
         ].map(tab => (
           <button 
             key={tab.id}
             onClick={() => setActiveTab(tab.id as any)}
             className={`
                px-6 py-4 text-xs font-bold uppercase tracking-widest flex items-center gap-2 transition-all relative
                ${activeTab === tab.id ? 'text-forest-600' : 'text-neutral-400 hover:text-neutral-600'}
             `}
           >
             {activeTab === tab.id && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-forest-500 animate-slideRight"></div>}
             {tab.label}
           </button>
         ))}
      </div>

      {/* 3. Content Area */}
      <div className="flex-1 overflow-y-auto min-h-0">
        {activeTab === 'overview' && renderOverview()}
        {activeTab === 'alerts' && renderAlerts()}
        {activeTab === 'activity' && renderActivityLog()}
      </div>
    </div>
  );
};

const LayoutDashboard = ({ size, className }: { size: number, className?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <rect width="7" height="9" x="3" y="3" rx="1" />
    <rect width="7" height="5" x="14" y="3" rx="1" />
    <rect width="7" height="9" x="14" y="12" rx="1" />
    <rect width="7" height="5" x="3" y="16" rx="1" />
  </svg>
);
