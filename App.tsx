
import React, { useState, createContext, useContext, useEffect } from 'react';
import { 
  LayoutDashboard, 
  Users, 
  BarChart3, 
  Bell, 
  Wallet, 
  Settings, 
  Menu, 
  X, 
  ChevronDown, 
  ChevronRight, 
  Search, 
  Smartphone,
  MoreHorizontal,
  BookOpen
} from 'lucide-react';
import { DashboardView } from './components/views/DashboardView';
import { SettingsView } from './components/views/SettingsView';
import { MembersView } from './components/views/MembersView';
import { WalletView } from './components/views/WalletView';
import { AnalyticsView } from './components/views/AnalyticsView';
import { MemberProfileView } from './components/views/MemberProfileView';
import { CampaignsView } from './components/views/CampaignsView';
import { MemberLandingView } from './components/views/MemberLandingView';
import { DesignSystemView } from './components/views/DesignSystemView';

export type NavItem = 'dashboard' | 'members' | 'analytics' | 'campaigns' | 'wallet' | 'settings' | 'landing-preview' | 'design-system';

interface AccessibilityState {
  highContrast: boolean;
  reducedMotion: boolean;
  largeText: boolean;
  setHighContrast: (v: boolean) => void;
  setReducedMotion: (v: boolean) => void;
  setLargeText: (v: boolean) => void;
}

export const AccessibilityContext = createContext<AccessibilityState>({
  highContrast: false,
  reducedMotion: false,
  largeText: false,
  setHighContrast: () => {},
  setReducedMotion: () => {},
  setLargeText: () => {},
});

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<NavItem>('dashboard');
  const [selectedMemberId, setSelectedMemberId] = useState<string | null>(null);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Accessibility State
  const [highContrast, setHighContrast] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [largeText, setLargeText] = useState(false);

  useEffect(() => {
    if (highContrast) document.body.classList.add('high-contrast');
    else document.body.classList.remove('high-contrast');
    
    if (reducedMotion) document.body.classList.add('reduced-motion');
    else document.body.classList.remove('reduced-motion');

    if (largeText) document.documentElement.style.fontSize = '120%';
    else document.documentElement.style.fontSize = '100%';
  }, [highContrast, reducedMotion, largeText]);

  const navItems = [
    { id: 'dashboard' as NavItem, label: 'Dashboard', icon: LayoutDashboard, ariaLabel: 'Go to Dashboard' },
    { id: 'members' as NavItem, label: 'Members', icon: Users, ariaLabel: 'Manage Members' },
    { id: 'analytics' as NavItem, label: 'Analytics', icon: BarChart3, ariaLabel: 'View Analytics' },
    { id: 'campaigns' as NavItem, label: 'Campaigns & Alerts', icon: Bell, ariaLabel: 'Create Campaigns' },
    { id: 'wallet' as NavItem, label: 'Digital Cards', icon: Wallet, ariaLabel: 'Manage Digital Passes' },
    { id: 'landing-preview' as NavItem, label: 'Landing Preview', icon: Smartphone, ariaLabel: 'Preview Member Onboarding' },
    { id: 'design-system' as NavItem, label: 'Design System', icon: BookOpen, ariaLabel: 'Design System Documentation' },
    { id: 'settings' as NavItem, label: 'Settings', icon: Settings, ariaLabel: 'System Settings' },
  ];

  const handleMemberClick = (id: string) => {
    setSelectedMemberId(id);
    setActiveTab('members');
  };

  const renderContent = () => {
    if (activeTab === 'members' && selectedMemberId) {
      return <MemberProfileView memberId={selectedMemberId} onBack={() => setSelectedMemberId(null)} />;
    }

    switch (activeTab) {
      case 'dashboard': return <DashboardView />;
      case 'members': return <MembersView onMemberClick={handleMemberClick} />;
      case 'analytics': return <AnalyticsView />;
      case 'campaigns': return <CampaignsView />;
      case 'wallet': return <WalletView />;
      case 'landing-preview': return <MemberLandingView />;
      case 'design-system': return <DesignSystemView />;
      case 'settings': return <SettingsView />;
      default: return (
        <div className="flex flex-col items-center justify-center h-[60vh] text-neutral-400">
          <p className="font-display font-bold text-xl uppercase tracking-widest opacity-50">Content coming soon</p>
          <p className="text-sm">The {activeTab} module is currently under construction.</p>
        </div>
      );
    }
  };

  return (
    <AccessibilityContext.Provider value={{ highContrast, reducedMotion, largeText, setHighContrast, setReducedMotion, setLargeText }}>
      <div className={`min-h-screen bg-[#FDFDFD] flex overflow-hidden ${highContrast ? 'high-contrast' : ''}`}>
        <a href="#main-content" className="skip-link">Skip to main content</a>
        
        {/* Sidebar Navigation */}
        <aside 
          role="navigation"
          aria-label="Main sidebar navigation"
          className={`
            fixed md:relative z-50 bg-white border-r border-neutral-100 transition-all duration-300 ease-in-out h-screen flex flex-col
            ${isSidebarCollapsed ? 'w-20' : 'w-[280px]'}
            ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
          `}
        >
          <div className="p-6 flex items-center justify-between">
            <div className={`flex items-center gap-3 ${isSidebarCollapsed ? 'justify-center w-full' : ''}`}>
              <button 
                aria-label="MemberPlus+ Home"
                className="w-10 h-10 bg-forest-500 rounded-lg flex-shrink-0 flex items-center justify-center shadow-lg cursor-pointer" 
                onClick={() => {setActiveTab('dashboard'); setSelectedMemberId(null); setIsMobileMenuOpen(false);}}
              >
                <span className="text-white font-display font-extrabold text-xl">M</span>
              </button>
              {!isSidebarCollapsed && (
                <div className="overflow-hidden whitespace-nowrap">
                  <h1 className="font-display font-bold text-lg text-forest-900 leading-none">MemberPlus+</h1>
                  <span className="text-[10px] text-luxe-600 font-bold uppercase tracking-widest">Management v1.0</span>
                </div>
              )}
            </div>
            <button 
              onClick={() => setIsMobileMenuOpen(false)} 
              className="md:hidden p-2 text-neutral-400"
              aria-label="Close menu"
            >
              <X size={24} />
            </button>
          </div>

          <nav className="flex-1 px-4 space-y-1 mt-2 overflow-y-auto scrollbar-hide pb-20">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id && !selectedMemberId;
              return (
                <button
                  key={item.id}
                  aria-label={item.ariaLabel}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={() => {
                    setActiveTab(item.id);
                    setSelectedMemberId(null);
                    setIsMobileMenuOpen(false);
                  }}
                  className={`
                    w-full flex items-center gap-4 px-4 py-3.5 rounded-xl transition-all duration-200 group
                    ${isActive 
                      ? 'bg-forest-50 text-forest-600 font-bold border border-forest-100 shadow-sm' 
                      : 'text-neutral-500 hover:bg-neutral-50 hover:text-neutral-900'}
                    ${isSidebarCollapsed ? 'justify-center' : ''}
                  `}
                >
                  <Icon size={20} className={`${isActive ? 'text-forest-500' : 'text-neutral-400 group-hover:text-neutral-600'} flex-shrink-0`} aria-hidden="true" />
                  {!isSidebarCollapsed && <span className="text-sm tracking-tight">{item.label}</span>}
                  {!isSidebarCollapsed && isActive && <div className="ml-auto w-1.5 h-1.5 bg-luxe-500 rounded-full" />}
                </button>
              );
            })}
          </nav>
        </aside>

        {/* Main Container */}
        <div className="flex-1 flex flex-col relative h-screen overflow-hidden">
          <header className="h-[72px] bg-white border-b border-neutral-100 px-4 md:px-6 flex items-center justify-between flex-shrink-0 sticky top-0 z-30">
            <div className="flex items-center gap-4">
               <button 
                 onClick={() => setIsMobileMenuOpen(true)} 
                 className="md:hidden p-2 text-neutral-500"
                 aria-label="Open sidebar menu"
               >
                  <Menu size={20} />
               </button>
               <div className="hidden sm:flex items-center gap-2 text-xs font-bold text-neutral-400 uppercase tracking-widest">
                  <span>Royal County</span>
                  <ChevronRight size={12} />
                  <span className="text-neutral-900">{navItems.find(n => n.id === activeTab)?.label}</span>
               </div>
            </div>

            <div className="hidden md:flex items-center gap-4 flex-1 max-w-lg mx-6">
               <div className="relative w-full group">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400 group-focus-within:text-forest-500 transition-colors" size={16} aria-hidden="true" />
                  <input 
                    type="text" 
                    placeholder="Search members, events, or reports..."
                    aria-label="Search members or events"
                    className="w-full bg-neutral-50 border border-neutral-100 rounded-full py-2 pl-10 pr-4 text-sm outline-none focus:bg-white focus:border-forest-200 focus:ring-4 focus:ring-forest-500/5 transition-all"
                  />
               </div>
            </div>

            <div className="flex items-center gap-1 md:gap-3">
               <button 
                 className="relative p-2 md:p-2.5 text-neutral-500 hover:bg-neutral-50 rounded-full transition-all"
                 aria-label="Notifications"
               >
                  <Bell size={20} />
                  <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 border-2 border-white rounded-full"></span>
               </button>
               <div className="w-8 h-8 rounded-full bg-neutral-200 border border-neutral-100 shadow-sm hidden md:block"></div>
            </div>
          </header>

          <main id="main-content" className="flex-1 overflow-y-auto bg-[#FDFDFD] p-4 md:p-8 pb-24 md:pb-8 scrollbar-hide">
             <div className="max-w-7xl mx-auto h-full">
                {renderContent()}
             </div>
          </main>
        </div>
      </div>
    </AccessibilityContext.Provider>
  );
};

export default App;
