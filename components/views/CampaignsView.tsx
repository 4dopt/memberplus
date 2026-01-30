
import React, { useState, useEffect } from 'react';
import { 
  Send, 
  History, 
  Users, 
  ChevronRight, 
  Smartphone, 
  Clock, 
  Zap, 
  CheckCircle2, 
  AlertCircle,
  // Added missing Bell import
  Bell,
  Link as LinkIcon,
  Smile,
  X,
  Undo2,
  Filter,
  Search,
  MoreVertical,
  BarChart3,
  Copy,
  Trash2,
  TrendingUp,
  ExternalLink,
  Download,
  Calendar,
  ChevronDown,
  RefreshCw,
  SearchCode,
  ArrowUpDown,
  FileText,
  Mail,
  Plus
} from 'lucide-react';
import { ConfirmationModal, Toast, EmptyState } from '../ui/States';

// --- Types ---

interface Campaign {
  id: string;
  title: string;
  message: string;
  status: 'sent' | 'scheduled' | 'draft' | 'failed';
  timestamp: string;
  metrics: {
    sent: number;
    delivered: number;
    opened: number;
    clicked: number;
  };
  hasCTA: boolean;
  audience: string;
}

// --- Mock Data ---

const MOCK_CAMPAIGNS: Campaign[] = [
  {
    id: 'CAM-001',
    title: 'Frost Delay: Course Schedule',
    message: 'Due to early morning frost, the course will now open at 10:00 AM. All morning tee times are shifted accordingly. Please check the clubhouse for your new slot.',
    status: 'sent',
    timestamp: 'Today, 09:12 AM',
    metrics: { sent: 1284, delivered: 1278, opened: 1150, clicked: 840 },
    hasCTA: true,
    audience: 'All Active Members'
  },
  {
    id: 'CAM-002',
    title: 'Happy Hour: 20% Off Drinks',
    message: 'Join us at the 19th Hole today from 5 PM to 7 PM for exclusive member discounts on all draft beers and house wines!',
    status: 'sent',
    timestamp: 'Yesterday, 03:30 PM',
    metrics: { sent: 1284, delivered: 1280, opened: 642, clicked: 120 },
    hasCTA: false,
    audience: 'All Active Members'
  },
  {
    id: 'CAM-004',
    title: 'Pro Shop Seasonal Clearance',
    message: 'Final days of our autumn sale. All golf apparel is now 40% off for members only. Visit us this weekend.',
    status: 'draft',
    timestamp: 'Last edited 2h ago',
    metrics: { sent: 0, delivered: 0, opened: 0, clicked: 0 },
    hasCTA: false,
    audience: 'All Active Members'
  },
];

// --- Components ---

const StatusBadge: React.FC<{ status: Campaign['status'] }> = ({ status }) => {
  const configs = {
    sent: { label: 'Sent', icon: CheckCircle2, color: 'bg-emerald-50 text-emerald-600 border-emerald-100' },
    scheduled: { label: 'Scheduled', icon: Clock, color: 'bg-blue-50 text-blue-600 border-blue-100' },
    draft: { label: 'Draft', icon: FileText, color: 'bg-neutral-100 text-neutral-500 border-neutral-200' },
    failed: { label: 'Failed', icon: AlertCircle, color: 'bg-rose-50 text-rose-600 border-rose-100' }
  };
  const config = configs[status];
  const Icon = config.icon;
  return (
    <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider flex items-center gap-1 border ${config.color}`}>
      <Icon size={10} />
      {config.label}
    </span>
  );
};

const CampaignCard: React.FC<{ campaign: Campaign; onClick: () => void }> = ({ campaign, onClick }) => {
  return (
    <div 
      onClick={onClick}
      className="bg-white rounded-2xl border border-neutral-100 shadow-subtle hover:border-forest-200 transition-all cursor-pointer flex flex-col h-full overflow-hidden animate-fadeIn"
    >
      <div className="p-5 flex-1 space-y-4">
        <div className="flex justify-between items-start">
          <div className="flex-1 pr-4">
            <h4 className="text-base font-display font-bold text-neutral-900 leading-tight line-clamp-2">{campaign.title}</h4>
            <p className="text-[9px] text-neutral-400 font-bold uppercase tracking-widest mt-1">{campaign.timestamp}</p>
          </div>
          <StatusBadge status={campaign.status} />
        </div>
        <div className="bg-neutral-50 rounded-xl p-3 border border-neutral-50">
          <p className="text-xs text-neutral-500 line-clamp-3 leading-relaxed">"{campaign.message}"</p>
        </div>
        {campaign.status === 'sent' && (
          <div className="flex justify-between items-center text-[10px] font-bold">
             <div className="text-neutral-400 uppercase tracking-widest">Engagement Rate</div>
             <div className="text-forest-600">{Math.round((campaign.metrics.opened / campaign.metrics.sent) * 100)}% Opened</div>
          </div>
        )}
      </div>
      <div className="px-5 py-3 bg-neutral-50/50 border-t border-neutral-50 flex items-center justify-between">
         <button className="text-[9px] font-bold text-neutral-400 hover:text-forest-600 uppercase tracking-[0.15em] flex items-center gap-1">View Analytics <ChevronRight size={10} /></button>
         <button className="p-1.5 text-neutral-300 hover:text-neutral-600 transition-colors"><MoreVertical size={16} /></button>
      </div>
    </div>
  );
};

// --- Main View ---

export const CampaignsView: React.FC = () => {
  const [view, setView] = useState<'composer' | 'history'>('history');
  const [selectedCampaign, setSelectedCampaign] = useState<Campaign | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [isConfirming, setIsConfirming] = useState(false);
  const [isDeploying, setIsDeploying] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  
  // Form State
  const [title, setTitle] = useState('');
  const [message, setMessage] = useState('');
  const [showPreview, setShowPreview] = useState(false);

  const filteredCampaigns = MOCK_CAMPAIGNS.filter(c => 
    c.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleDeploy = () => {
    setIsDeploying(true);
    setTimeout(() => {
      setIsDeploying(false);
      setToast('Campaign deployed successfully to 1,284 members!');
      setTitle('');
      setMessage('');
      setView('history');
      setTimeout(() => setToast(null), 3000);
    }, 2000);
  };

  const renderComposer = () => (
    <div className="flex flex-col gap-6 animate-fadeIn h-full pb-20 md:pb-0">
        <div className="space-y-6 flex-1">
          {/* Section 1: Target */}
          <div className="bg-white rounded-2xl border border-neutral-100 p-5 space-y-4 shadow-subtle">
             <h3 className="text-xs font-bold text-neutral-400 uppercase tracking-widest flex items-center gap-2">
                <Users size={14} className="text-forest-500" /> Target Audience
             </h3>
             <select className="w-full bg-neutral-50 border border-neutral-100 rounded-xl px-4 py-3 text-xs font-bold outline-none">
                <option>All Active Wallet Holders</option>
                <option>Platinum Members Only</option>
                <option>Not Checked-In Today</option>
             </select>
          </div>

          {/* Section 2: Content */}
          <div className="bg-white rounded-2xl border border-neutral-100 p-5 space-y-5 shadow-subtle">
             <h3 className="text-xs font-bold text-neutral-400 uppercase tracking-widest flex items-center gap-2">
                <FileText size={14} className="text-forest-500" /> Message Content
             </h3>
             <div className="space-y-4">
                <div className="space-y-1.5">
                   <label className="text-[9px] font-bold text-neutral-400 uppercase tracking-widest ml-1">Title</label>
                   <input 
                    type="text" 
                    placeholder="Alert Title..."
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="w-full bg-neutral-50 border border-neutral-100 rounded-xl px-4 py-3 text-xs font-bold outline-none focus:bg-white transition-all" 
                   />
                </div>
                <div className="space-y-1.5">
                   <label className="text-[9px] font-bold text-neutral-400 uppercase tracking-widest ml-1">Body</label>
                   <textarea 
                    rows={4} 
                    placeholder="Message..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full bg-neutral-50 border border-neutral-100 rounded-xl px-4 py-3 text-xs font-medium outline-none focus:bg-white transition-all resize-none" 
                   />
                </div>
             </div>
          </div>

          {/* Section 3: Device Preview Accordion */}
          <div className="bg-white rounded-2xl border border-neutral-100 overflow-hidden shadow-subtle">
             <button 
               onClick={() => setShowPreview(!showPreview)}
               className="w-full flex items-center justify-between p-5 text-left active:bg-neutral-50 transition-colors"
             >
                <span className="text-xs font-bold text-neutral-400 uppercase tracking-widest flex items-center gap-2">
                  <Smartphone size={14} className="text-forest-500" /> Device Preview
                </span>
                <ChevronDown size={16} className={`text-neutral-400 transition-transform ${showPreview ? 'rotate-180' : ''}`} />
             </button>
             {showPreview && (
               <div className="p-6 pt-0 animate-slideDown flex justify-center bg-neutral-50/50">
                  <div className="w-[280px] bg-white rounded-xl p-4 shadow-medium border border-neutral-100">
                     <div className="flex items-center gap-2 mb-2">
                        <div className="w-5 h-5 bg-forest-500 rounded text-[9px] text-white font-extrabold flex items-center justify-center">M</div>
                        <span className="text-[9px] font-bold text-neutral-900 uppercase flex-1">MemberPlus+ Alert</span>
                        <span className="text-[8px] text-neutral-400 font-bold">NOW</span>
                     </div>
                     <p className="text-[11px] font-bold text-neutral-900 leading-tight mb-1 truncate">{title || 'Your Alert Title'}</p>
                     <p className="text-[10px] text-neutral-600 line-clamp-2 leading-relaxed">{message || 'Your message preview will appear here as you type.'}</p>
                  </div>
               </div>
             )}
          </div>
        </div>

        {/* Sticky Mobile Send Button */}
        <div className="md:relative md:pt-4 fixed bottom-24 md:bottom-0 left-0 right-0 p-4 bg-white/80 backdrop-blur-md border-t border-neutral-100 md:bg-transparent md:border-0 md:p-0 z-30">
           <button 
             onClick={() => setIsConfirming(true)}
             disabled={!title || !message || isDeploying}
             className={`w-full py-4 rounded-2xl font-display font-extrabold text-white text-base shadow-medium flex items-center justify-center gap-3 transition-all active:scale-[0.98] ${(!title || !message || isDeploying) ? 'bg-neutral-300' : 'bg-forest-500 hover:bg-forest-600'}`}
           >
              {/* Fix: Use RefreshCw instead of RefreshCcw */}
              {isDeploying ? <RefreshCw className="animate-spin" /> : <Send size={20} />}
              {isDeploying ? 'Deploying...' : 'Deploy Alert'}
           </button>
        </div>
    </div>
  );

  const renderHistory = () => (
    <div className="space-y-6 animate-fadeIn pb-24 md:pb-0">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <h2 className="text-2xl md:text-3xl font-display font-extrabold text-neutral-900 tracking-tight">Campaign History</h2>
        <button onClick={() => setView('composer')} className="w-full md:w-auto px-6 py-2.5 bg-forest-500 text-white rounded-xl text-xs font-bold shadow-medium hover:bg-forest-600 transition-all flex items-center justify-center gap-2">
          <Plus size={18} /> New Campaign
        </button>
      </div>

      <div className="relative group sticky top-0 z-20 md:relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400 group-focus-within:text-forest-500" size={16} />
        <input 
          type="text" 
          placeholder="Filter campaigns..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full bg-white border border-neutral-200 rounded-xl py-2.5 pl-11 pr-4 text-xs md:text-sm outline-none shadow-subtle"
        />
      </div>

      {filteredCampaigns.length === 0 ? (
        <EmptyState 
          icon={Bell} 
          title="No campaigns found" 
          description="You haven't sent any alerts yet, or no campaigns match your current search."
          actionLabel="Clear Search"
          onAction={() => setSearchQuery('')}
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8">
          {filteredCampaigns.map(campaign => (
            <CampaignCard key={campaign.id} campaign={campaign} onClick={() => setSelectedCampaign(campaign)} />
          ))}
        </div>
      )}
    </div>
  );

  const handleCampaignClick = (campaign: Campaign) => {
    setSelectedCampaign(campaign);
  };

  return (
    <div className="h-full flex flex-col overflow-hidden">
      {toast && <Toast message={toast} onClose={() => setToast(null)} />}
      <ConfirmationModal 
        isOpen={isConfirming}
        onClose={() => setIsConfirming(false)}
        onConfirm={handleDeploy}
        title="Deploy Lock-Screen Alert?"
        description={`This will send your notification to 1,284 active wallet holders immediately. This action cannot be undone.`}
        confirmLabel="Confirm & Deploy"
      />

      <div className="flex items-center gap-1 border-b border-neutral-100 mb-6 flex-shrink-0 sticky top-0 bg-white md:relative z-20">
         <button onClick={() => setView('composer')} className={`px-4 md:px-6 py-4 text-[10px] md:text-xs font-bold uppercase tracking-widest flex items-center gap-2 transition-all relative ${view === 'composer' ? 'text-forest-600 font-extrabold' : 'text-neutral-400'}`}>
           {view === 'composer' && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-forest-500"></div>}
           <Send size={14} /> Composer
         </button>
         <button onClick={() => setView('history')} className={`px-4 md:px-6 py-4 text-[10px] md:text-xs font-bold uppercase tracking-widest flex items-center gap-2 transition-all relative ${view === 'history' ? 'text-forest-600 font-extrabold' : 'text-neutral-400'}`}>
           {view === 'history' && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-forest-500"></div>}
           <History size={14} /> History
         </button>
      </div>

      <div className="flex-1 overflow-y-auto scrollbar-hide">
        {view === 'composer' ? renderComposer() : renderHistory()}
      </div>
    </div>
  );
};
