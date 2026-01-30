
import React, { useState, useEffect } from 'react';
import { 
  Users, 
  Search, 
  Filter, 
  Plus, 
  Download, 
  MoreVertical, 
  CheckCircle2, 
  AlertCircle, 
  ChevronLeft, 
  ChevronRight,
  UserPlus,
  ArrowUpDown,
  Trash2,
  Mail,
  Send,
  X,
  Smartphone
} from 'lucide-react';
import { TableSkeleton, EmptyState, Toast } from '../ui/States';

// --- Types ---
export interface Member {
  id: string;
  name: string;
  email: string;
  joinDate: string;
  walletStatus: 'installed' | 'not-installed';
  status: 'active' | 'inactive';
  lastActive: string;
  engagement: 'high' | 'medium' | 'low';
  avatar: string;
  initials: string;
}

// --- Mock Data ---
export const MOCK_MEMBERS: Member[] = [
  { id: 'MEM-8821', name: 'Sebastian Vasseur', email: 's.vasseur@example.com', joinDate: 'Jan 15, 2024', walletStatus: 'installed', status: 'active', lastActive: '2 days ago', engagement: 'high', avatar: '', initials: 'SV' },
  { id: 'MEM-4412', name: 'Marcus Sterling', email: 'm.sterling@example.com', joinDate: 'Feb 02, 2024', walletStatus: 'not-installed', status: 'active', lastActive: '5 hours ago', engagement: 'medium', avatar: '', initials: 'MS' },
  { id: 'MEM-9903', name: 'Eleanor Rigby', email: 'e.rigby@golf.net', joinDate: 'Mar 11, 2023', walletStatus: 'installed', status: 'active', lastActive: 'Just now', engagement: 'high', avatar: '', initials: 'ER' },
  { id: 'MEM-2210', name: 'Theodore Wright', email: 't.wright@pga.com', joinDate: 'Dec 05, 2023', walletStatus: 'installed', status: 'inactive', lastActive: '1 week ago', engagement: 'low', avatar: '', initials: 'TW' },
  { id: 'MEM-7754', name: 'Diana Prince', email: 'diana@themyscira.com', joinDate: 'Aug 20, 2023', walletStatus: 'not-installed', status: 'active', lastActive: '3 days ago', engagement: 'medium', avatar: '', initials: 'DP' },
  { id: 'MEM-1123', name: 'Arthur Penhaligon', email: 'arthur@house.com', joinDate: 'Jan 10, 2024', walletStatus: 'installed', status: 'active', lastActive: '2 weeks ago', engagement: 'high', avatar: '', initials: 'AP' },
];

const FilterChip: React.FC<{ label: string; active?: boolean; onClick?: () => void }> = ({ label, active, onClick }) => (
  <button 
    onClick={onClick}
    className={`px-4 py-1.5 rounded-full text-[10px] md:text-xs font-bold transition-all border whitespace-nowrap
      ${active ? 'bg-forest-500 border-forest-500 text-white shadow-subtle' : 'bg-white border-neutral-200 text-neutral-500 hover:border-neutral-300'}
    `}
  >
    {label}
  </button>
);

const EngagementBar: React.FC<{ level: Member['engagement'] }> = ({ level }) => {
  const colors = { high: 'bg-emerald-500', medium: 'bg-luxe-500', low: 'bg-rose-400' };
  const widths = { high: '100%', medium: '65%', low: '30%' };
  return (
    <div className="flex flex-col gap-1 w-20 md:w-24">
      <div className="h-1 md:h-1.5 w-full bg-neutral-100 rounded-full overflow-hidden">
        <div className={`h-full rounded-full ${colors[level]} transition-all duration-1000`} style={{ width: widths[level] }} />
      </div>
      <span className="text-[9px] md:text-[10px] font-bold text-neutral-400 uppercase tracking-tighter">{level}</span>
    </div>
  );
};

export const MembersView: React.FC<{ onMemberClick?: (id: string) => void }> = ({ onMemberClick }) => {
  const [loading, setLoading] = useState(true);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [activeFilter, setActiveFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [showAdvancedFilters, setShowAdvancedFilters] = useState(false);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);

  // Simulate Data Loading
  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1200);
    return () => clearTimeout(timer);
  }, []);

  const filteredMembers = MOCK_MEMBERS.filter(member => {
    const matchesSearch = member.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         member.id.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = activeFilter === 'All' || member.status === activeFilter.toLowerCase();
    return matchesSearch && matchesFilter;
  });

  const toggleSelectMember = (id: string) => {
    const next = new Set(selectedIds);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    setSelectedIds(next);
  };

  const handleExport = () => {
    setToast({ message: 'Exporting member list... Download will start soon.', type: 'success' });
    setTimeout(() => setToast(null), 3000);
  };

  return (
    <div className="animate-fadeIn pb-12 h-full flex flex-col relative">
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}

      {/* 1. Top Section */}
      <div className="flex flex-col gap-4 md:gap-6 mb-6 md:mb-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div className="flex items-center gap-3">
            <h2 className="text-2xl md:text-3xl font-display font-extrabold text-neutral-900 tracking-tight">Members</h2>
            <span className="bg-forest-50 text-forest-600 font-bold text-xs px-2 py-0.5 rounded-full border border-forest-100">{filteredMembers.length}</span>
          </div>
          <div className="flex items-center gap-2 w-full md:w-auto">
            <button 
              onClick={handleExport}
              className="flex-1 md:flex-none flex items-center justify-center gap-2 px-4 py-2 bg-white border border-neutral-200 text-xs font-bold rounded-xl hover:bg-neutral-50 shadow-subtle transition-all"
            >
              <Download size={14} />
              Export
            </button>
            <button className="flex-1 md:flex-none flex items-center justify-center gap-2 px-4 py-2 bg-forest-500 text-white text-xs font-bold rounded-xl hover:bg-forest-600 shadow-medium transition-all active:scale-[0.98]">
              <UserPlus size={14} />
              Add Member
            </button>
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <div className="relative group w-full sticky top-0 z-20 md:relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400 group-focus-within:text-forest-500" size={16} />
            <input 
              type="text" 
              placeholder="Search by name, ID, or status..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white border border-neutral-200 rounded-xl py-2.5 pl-11 pr-4 text-xs md:text-sm outline-none focus:ring-4 focus:ring-forest-500/5 focus:border-forest-200 shadow-subtle"
            />
          </div>
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-hide">
            <button onClick={() => setShowAdvancedFilters(!showAdvancedFilters)} className={`p-2 rounded-xl border transition-all ${showAdvancedFilters ? 'bg-forest-50 border-forest-200 text-forest-600' : 'bg-white border-neutral-200 text-neutral-400'}`}>
              <Filter size={16} />
            </button>
            {['All', 'Active', 'Inactive'].map(label => (
              <FilterChip key={label} label={label} active={activeFilter === label} onClick={() => setActiveFilter(label)} />
            ))}
          </div>
        </div>
      </div>

      {/* 2. Main Content */}
      <div className="bg-white rounded-2xl border border-neutral-100 shadow-subtle flex-1 flex flex-col min-h-0 overflow-hidden relative">
        {loading ? (
          <TableSkeleton rows={6} />
        ) : filteredMembers.length === 0 ? (
          <EmptyState 
            icon={Search} 
            title="No matching members" 
            description={`We couldn't find any members matching "${searchQuery}". Try a different search term or clear your filters.`}
            actionLabel="Clear Search"
            onAction={() => setSearchQuery('')}
          />
        ) : (
          <>
            {/* Desktop View */}
            <div className="hidden md:block overflow-x-auto flex-1 scrollbar-hide">
              <table className="w-full text-left border-collapse min-w-[900px]">
                <thead className="sticky top-0 z-20 bg-neutral-50/80 backdrop-blur-md border-b border-neutral-100">
                  <tr>
                    <th className="w-16 px-6 py-4">
                       <input type="checkbox" className="w-4 h-4 rounded text-forest-600 focus:ring-forest-500 border-neutral-300 cursor-pointer" />
                    </th>
                    <th className="px-6 py-4 text-[10px] font-bold text-neutral-400 uppercase tracking-widest">Member</th>
                    <th className="px-6 py-4 text-[10px] font-bold text-neutral-400 uppercase tracking-widest">Join Date</th>
                    <th className="px-6 py-4 text-[10px] font-bold text-neutral-400 uppercase tracking-widest">Wallet</th>
                    <th className="px-6 py-4 text-[10px] font-bold text-neutral-400 uppercase tracking-widest">Engagement</th>
                    <th className="px-6 py-4 text-right"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-50">
                  {filteredMembers.map((member) => (
                    <tr key={member.id} className="h-16 hover:bg-neutral-50/50 transition-all cursor-pointer group" onClick={() => onMemberClick?.(member.id)}>
                      <td className="px-6 py-4" onClick={(e) => e.stopPropagation()}>
                        <input type="checkbox" className="w-4 h-4 rounded border-neutral-300" checked={selectedIds.has(member.id)} onChange={() => toggleSelectMember(member.id)} />
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 rounded-full bg-luxe-50 flex items-center justify-center text-luxe-700 font-bold text-xs border border-luxe-100 group-hover:scale-105 transition-transform">{member.initials}</div>
                          <div>
                            <p className="text-sm font-bold text-neutral-900 leading-tight truncate">{member.name}</p>
                            <p className="text-[10px] text-neutral-400 font-medium truncate">{member.id}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-xs font-semibold text-neutral-600">{member.joinDate}</td>
                      <td className="px-6 py-4">
                        <div className={`flex items-center gap-1.5 text-[9px] font-bold uppercase tracking-wider ${member.walletStatus === 'installed' ? 'text-emerald-600' : 'text-neutral-400'}`}>
                           {member.walletStatus === 'installed' ? <CheckCircle2 size={10} /> : <AlertCircle size={10} />}
                           {member.walletStatus === 'installed' ? 'Installed' : 'Missing'}
                        </div>
                      </td>
                      <td className="px-6 py-4"><EngagementBar level={member.engagement} /></td>
                      <td className="px-6 py-4 text-right"><MoreVertical size={18} className="text-neutral-300 ml-auto" /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile View - Cards */}
            <div className="md:hidden flex-1 overflow-y-auto p-4 space-y-4 scrollbar-hide">
              {filteredMembers.map((member) => (
                <div 
                  key={member.id} 
                  onClick={() => onMemberClick?.(member.id)}
                  className="bg-white border border-neutral-100 rounded-2xl p-4 shadow-subtle active:scale-[0.98] active:bg-neutral-50 transition-all animate-fadeIn"
                >
                  <div className="flex items-center justify-between mb-4">
                     <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-full bg-luxe-50 flex items-center justify-center text-luxe-700 font-bold text-sm border border-luxe-100 shadow-sm">{member.initials}</div>
                        <div>
                           <p className="text-base font-display font-bold text-neutral-900 leading-tight">{member.name}</p>
                           <p className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest mt-0.5">{member.id} • {member.joinDate}</p>
                        </div>
                     </div>
                     <button className="p-2 text-neutral-300"><MoreVertical size={20} /></button>
                  </div>
                  <div className="flex items-center justify-between pt-4 border-t border-neutral-50">
                     <div className="flex items-center gap-1.5">
                        <Smartphone size={14} className={member.walletStatus === 'installed' ? 'text-forest-500' : 'text-neutral-300'} />
                        <span className={`text-[10px] font-bold uppercase tracking-widest ${member.walletStatus === 'installed' ? 'text-emerald-600' : 'text-neutral-400'}`}>
                           {member.walletStatus === 'installed' ? 'Wallet Pass OK' : 'No Pass'}
                        </span>
                     </div>
                     <EngagementBar level={member.engagement} />
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>

      {/* Floating Action Button for Mobile */}
      <button className="md:hidden fixed bottom-24 right-6 w-14 h-14 bg-forest-500 text-white rounded-full flex items-center justify-center shadow-prominent active:scale-90 transition-transform z-30">
        <Plus size={24} />
      </button>

      {/* Bulk Actions */}
      {selectedIds.size > 0 && (
        <div className="fixed bottom-24 md:bottom-8 left-1/2 -translate-x-1/2 z-[45] animate-slideUp">
          <div className="bg-neutral-900 text-white rounded-full px-4 md:px-6 py-3 md:py-4 shadow-prominent border border-neutral-800 flex items-center gap-4 md:gap-8 min-w-[320px] md:min-w-[500px]">
            <div className="flex items-center gap-2 md:gap-3 border-r border-neutral-700 pr-4 md:pr-6">
               <div className="w-5 h-5 md:w-6 md:h-6 bg-forest-500 rounded-full flex items-center justify-center text-[10px] font-bold shadow-subtle">
                 {selectedIds.size}
               </div>
               <p className="text-[10px] md:text-sm font-bold tracking-tight">Selected</p>
            </div>
            <div className="flex items-center gap-4 md:gap-6 overflow-x-auto scrollbar-hide">
               <button className="flex items-center gap-1.5 text-[9px] md:text-xs font-bold uppercase tracking-widest text-neutral-400 hover:text-white transition-colors whitespace-nowrap"><Send size={14} /> Alert</button>
               <button onClick={handleExport} className="flex items-center gap-1.5 text-[9px] md:text-xs font-bold uppercase tracking-widest text-neutral-400 hover:text-white transition-colors whitespace-nowrap"><Download size={14} /> Export</button>
               <button className="flex items-center gap-1.5 text-[9px] md:text-xs font-bold uppercase tracking-widest text-rose-400 hover:text-rose-300 transition-colors whitespace-nowrap"><Trash2 size={14} /> Delete</button>
            </div>
            <button onClick={() => setSelectedIds(new Set())} className="ml-auto p-1 text-neutral-500 hover:text-white transition-colors"><X size={18} /></button>
          </div>
        </div>
      )}
    </div>
  );
};
