
import React, { useState, useEffect, useContext } from 'react';
import { 
  Info, 
  Palette, 
  MapPin, 
  Clock, 
  Share2, 
  Users, 
  Shield, 
  Bell, 
  QrCode, 
  Package, 
  Lock, 
  CreditCard, 
  History,
  Save,
  RotateCcw,
  ExternalLink,
  Plus,
  CheckCircle2,
  AlertTriangle,
  Eye,
  Type,
  MousePointer2,
  Smartphone
} from 'lucide-react';
import { ColorPalette } from '../sections/ColorPalette';
import { TypographyScale } from '../sections/TypographyScale';
import { ButtonShowcase } from '../sections/ButtonShowcase';
import { CardShowcase } from '../sections/CardShowcase';
import { InputShowcase } from '../sections/InputShowcase';
import { AIIntegration } from '../sections/AIIntegration';
import { AccessibilityAudit } from '../sections/AccessibilityAudit';
import { AccessibilityContext } from '../../App';

type SettingsTabId = 
  | 'general' | 'branding' | 'locations' | 'perks'
  | 'signup' | 'tiers' | 'autoresponses' | 'privacy'
  | 'templates' | 'limits' | 'notifications' | 'alerts'
  | 'qr' | 'api' | 'integrations' | 'export'
  | 'admins' | 'billing' | 'security' | 'audit' | 'accessibility';

interface SettingsGroup {
  label: string;
  items: { id: SettingsTabId; label: string; icon: React.FC<{ size?: number; className?: string }> }[];
}

export const SettingsView: React.FC = () => {
  const [activeTab, setActiveTab] = useState<SettingsTabId>('general');
  const [isDirty, setIsDirty] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [showResetModal, setShowResetModal] = useState(false);

  const { highContrast, reducedMotion, largeText, setHighContrast, setReducedMotion, setLargeText } = useContext(AccessibilityContext);

  // Form State (General Info)
  const [formData, setFormData] = useState({
    clubName: 'Royal County Golf Club',
    description: 'A prestigious 18-hole championship course nestled in the heart of the countryside, offering world-class amenities and an unparalleled membership experience.',
    email: 'management@royalcounty.golf',
    phone: '+1 (555) 123-4567',
    website: 'https://www.royalcounty.golf',
    address: '100 Fairway Lane',
    city: 'Pinehurst',
    state: 'North Carolina',
    zip: '28374',
    country: 'United States',
    social: {
      facebook: 'https://facebook.com/royalcountygc',
      instagram: 'https://instagram.com/royalcountygc',
      twitter: '',
      linkedin: ''
    }
  });

  const settingsMenu: SettingsGroup[] = [
    {
      label: 'Golf Club Settings',
      items: [
        { id: 'general', label: 'General Information', icon: Info },
        { id: 'branding', label: 'Branding & Appearance', icon: Palette },
        { id: 'locations', label: 'Locations & Hours', icon: MapPin },
        { id: 'perks', label: 'Perks & Benefits', icon: Shield },
      ]
    },
    {
      label: 'Member Settings',
      items: [
        { id: 'signup', label: 'Sign-up Form Fields', icon: Users },
        { id: 'tiers', label: 'Membership Tiers', icon: Package },
        { id: 'autoresponses', label: 'Auto-responses', icon: History },
        { id: 'privacy', label: 'Privacy & Data', icon: Lock },
      ]
    },
    {
      label: 'Notification Settings',
      items: [
        { id: 'templates', label: 'Default Templates', icon: Bell },
        { id: 'limits', label: 'Sending Limits', icon: AlertTriangle },
        { id: 'notifications', label: 'Preferences', icon: Shield },
        { id: 'alerts', label: 'Lock Screen Defaults', icon: SmartphoneIcon },
      ]
    },
    {
      label: 'Integration & Tools',
      items: [
        { id: 'qr', label: 'QR Code Management', icon: QrCode },
        { id: 'api', label: 'API Access', icon: Lock },
        { id: 'integrations', label: 'Third-party Apps', icon: ExternalLink },
        { id: 'export', label: 'Export & Import', icon: History },
      ]
    },
    {
      label: 'Inclusion & Experience',
      items: [
        { id: 'accessibility', label: 'Accessibility & Audit', icon: Eye },
      ]
    },
    {
      label: 'Account & Security',
      items: [
        { id: 'admins', label: 'Admins & Permissions', icon: Users },
        { id: 'billing', label: 'Billing & Subscription', icon: CreditCard },
        { id: 'security', label: 'Security Settings', icon: Lock },
        { id: 'audit', label: 'Activity Log', icon: History },
      ]
    }
  ];

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    setIsDirty(true);
  };

  const handleSave = () => {
    setIsDirty(false);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  const renderAccessibility = () => (
    <div className="space-y-12 max-w-5xl animate-fadeIn">
      <div className="bg-white rounded-3xl border border-neutral-100 shadow-medium p-8">
        <div className="flex items-center gap-3 border-b border-neutral-50 pb-6 mb-8">
          <div className="w-10 h-10 bg-forest-50 rounded-xl flex items-center justify-center text-forest-600">
            <Shield size={20} />
          </div>
          <div>
            <h4 className="font-display font-bold text-lg text-neutral-900 leading-none">Inclusion Settings</h4>
            <p className="text-xs text-neutral-400 font-medium mt-1">Personalize your dashboard experience for maximum clarity.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Toggle Card 1: High Contrast */}
          <button 
            onClick={() => setHighContrast(!highContrast)}
            className={`p-6 rounded-2xl border transition-all text-left group ${highContrast ? 'border-forest-500 bg-forest-50 shadow-sm' : 'border-neutral-100 bg-white hover:border-neutral-200'}`}
          >
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-4 transition-colors ${highContrast ? 'bg-forest-500 text-white' : 'bg-neutral-50 text-neutral-400 group-hover:bg-neutral-100'}`}>
              <Eye size={20} />
            </div>
            <h5 className="font-bold text-sm text-neutral-900 mb-1">High Contrast</h5>
            <p className="text-[11px] text-neutral-500 leading-relaxed mb-6">Enhance readability with stronger color boundaries and darkened text.</p>
            <div className="flex items-center justify-between pt-4 border-t border-neutral-100">
               <span className="text-[10px] font-extrabold uppercase tracking-widest text-neutral-400">{highContrast ? 'Enabled' : 'Disabled'}</span>
               <div className={`w-8 h-4 rounded-full relative transition-colors ${highContrast ? 'bg-forest-500' : 'bg-neutral-200'}`}>
                  <div className={`absolute top-0.5 w-3 h-3 bg-white rounded-full transition-all ${highContrast ? 'left-4.5' : 'left-0.5'}`} style={{ left: highContrast ? '18px' : '2px' }} />
               </div>
            </div>
          </button>

          {/* Toggle Card 2: Reduced Motion */}
          <button 
            onClick={() => setReducedMotion(!reducedMotion)}
            className={`p-6 rounded-2xl border transition-all text-left group ${reducedMotion ? 'border-forest-500 bg-forest-50 shadow-sm' : 'border-neutral-100 bg-white hover:border-neutral-200'}`}
          >
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-4 transition-colors ${reducedMotion ? 'bg-forest-500 text-white' : 'bg-neutral-50 text-neutral-400 group-hover:bg-neutral-100'}`}>
              <MousePointer2 size={20} />
            </div>
            <h5 className="font-bold text-sm text-neutral-900 mb-1">Reduced Motion</h5>
            <p className="text-[11px] text-neutral-500 leading-relaxed mb-6">Disable dashboard transitions and decorative micro-animations.</p>
            <div className="flex items-center justify-between pt-4 border-t border-neutral-100">
               <span className="text-[10px] font-extrabold uppercase tracking-widest text-neutral-400">{reducedMotion ? 'Enabled' : 'Disabled'}</span>
               <div className={`w-8 h-4 rounded-full relative transition-colors ${reducedMotion ? 'bg-forest-500' : 'bg-neutral-200'}`}>
                  <div className={`absolute top-0.5 w-3 h-3 bg-white rounded-full transition-all ${reducedMotion ? 'left-4.5' : 'left-0.5'}`} style={{ left: reducedMotion ? '18px' : '2px' }} />
               </div>
            </div>
          </button>

          {/* Toggle Card 3: Large Text */}
          <button 
            onClick={() => setLargeText(!largeText)}
            className={`p-6 rounded-2xl border transition-all text-left group ${largeText ? 'border-forest-500 bg-forest-50 shadow-sm' : 'border-neutral-100 bg-white hover:border-neutral-200'}`}
          >
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-4 transition-colors ${largeText ? 'bg-forest-500 text-white' : 'bg-neutral-50 text-neutral-400 group-hover:bg-neutral-100'}`}>
              <Type size={20} />
            </div>
            <h5 className="font-bold text-sm text-neutral-900 mb-1">Large Text Mode</h5>
            <p className="text-[11px] text-neutral-500 leading-relaxed mb-6">Increase base font size by 20% for improved visual accessibility.</p>
            <div className="flex items-center justify-between pt-4 border-t border-neutral-100">
               <span className="text-[10px] font-extrabold uppercase tracking-widest text-neutral-400">{largeText ? 'Enabled' : 'Disabled'}</span>
               <div className={`w-8 h-4 rounded-full relative transition-colors ${largeText ? 'bg-forest-500' : 'bg-neutral-200'}`}>
                  <div className={`absolute top-0.5 w-3 h-3 bg-white rounded-full transition-all ${largeText ? 'left-4.5' : 'left-0.5'}`} style={{ left: largeText ? '18px' : '2px' }} />
               </div>
            </div>
          </button>
        </div>
      </div>

      <AccessibilityAudit />
    </div>
  );

  const renderGeneralInfo = () => (
    <div className="space-y-6 max-w-4xl pb-32">
      <div className="bg-white rounded-2xl border border-neutral-100 shadow-medium p-8 space-y-8">
        <div className="flex items-center gap-3 border-b border-neutral-50 pb-4">
          <div className="w-10 h-10 bg-forest-50 rounded-xl flex items-center justify-center text-forest-600">
            <Info size={20} />
          </div>
          <div>
            <h4 className="font-display font-bold text-lg text-neutral-900 leading-none">Basic Information</h4>
            <p className="text-xs text-neutral-400 font-medium mt-1">Foundational details for your club's public profile.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
          <div className="md:col-span-2">
            <label className="block text-[10px] font-bold text-neutral-400 uppercase tracking-widest mb-2">Club Name <span className="text-rose-500">*</span></label>
            <input 
              type="text" 
              value={formData.clubName}
              onChange={(e) => handleInputChange('clubName', e.target.value)}
              className="w-full bg-neutral-50 border border-neutral-100 rounded-xl px-4 py-3 text-sm font-bold outline-none focus:ring-4 focus:ring-forest-500/5 focus:bg-white focus:border-forest-200 transition-all"
            />
          </div>

          <div className="md:col-span-2">
            <label className="block text-[10px] font-bold text-neutral-400 uppercase tracking-widest mb-2">Club Description</label>
            <textarea 
              rows={3}
              value={formData.description}
              onChange={(e) => handleInputChange('description', e.target.value)}
              className="w-full bg-neutral-50 border border-neutral-100 rounded-xl px-4 py-3 text-sm font-medium outline-none focus:ring-4 focus:ring-forest-500/5 focus:bg-white focus:border-forest-200 transition-all resize-none"
            />
          </div>

          <div>
            <label className="block text-[10px] font-bold text-neutral-400 uppercase tracking-widest mb-2">Primary Email <span className="text-rose-500">*</span></label>
            <input 
              type="email" 
              value={formData.email}
              onChange={(e) => handleInputChange('email', e.target.value)}
              className="w-full bg-neutral-50 border border-neutral-100 rounded-xl px-4 py-3 text-sm font-bold outline-none focus:ring-4 focus:ring-forest-500/5 focus:bg-white focus:border-forest-200 transition-all"
            />
          </div>
        </div>
      </div>
    </div>
  );

  const renderContent = () => {
    switch (activeTab) {
      case 'general': return renderGeneralInfo();
      case 'branding': return (
        <div className="space-y-8 animate-fadeIn">
          <ColorPalette />
          <TypographyScale />
        </div>
      );
      case 'qr': return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 animate-fadeIn">
          <CardShowcase />
          <InputShowcase />
        </div>
      );
      case 'accessibility': return renderAccessibility();
      default: return (
        <div className="bg-white border border-neutral-100 rounded-3xl p-12 text-center text-neutral-400 italic">
          The <span className="font-bold text-neutral-900">"{settingsMenu.find(g => g.items.some(i => i.id === activeTab))?.items.find(i => i.id === activeTab)?.label}"</span> panel is currently being localized for your region.
        </div>
      );
    }
  };

  return (
    <div className="animate-fadeIn h-screen flex overflow-hidden">
      {/* Sidebar Navigation */}
      <aside className="w-[280px] border-r border-neutral-100 bg-white overflow-y-auto scrollbar-hide hidden xl:block flex-shrink-0">
        <div className="p-8 space-y-8">
          {settingsMenu.map((group, idx) => (
            <div key={idx} className="space-y-2">
              <h5 className="text-[10px] font-bold text-neutral-400 uppercase tracking-[0.2em] px-4 mb-4">{group.label}</h5>
              <div className="space-y-1">
                {group.items.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id)}
                    className={`
                      w-full flex items-center gap-3 px-4 py-2.5 rounded-xl transition-all text-left group
                      ${activeTab === item.id 
                        ? 'bg-forest-50 text-forest-700 font-bold' 
                        : 'text-neutral-500 hover:bg-neutral-50 hover:text-neutral-900'}
                    `}
                  >
                    <item.icon size={18} className={`${activeTab === item.id ? 'text-forest-600' : 'text-neutral-300 group-hover:text-neutral-500'}`} />
                    <span className="text-[13px] tracking-tight">{item.label}</span>
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col bg-neutral-50/30 overflow-hidden relative">
        <header className="bg-white border-b border-neutral-100 p-8 flex-shrink-0">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h2 className="text-3xl font-display font-extrabold text-neutral-900 tracking-tight">
                {settingsMenu.flatMap(g => g.items).find(i => i.id === activeTab)?.label || 'Settings'}
              </h2>
              <p className="text-xs text-neutral-400 font-medium mt-1 uppercase tracking-widest">Last saved: Today at 09:41 AM</p>
            </div>
            <div className="flex items-center gap-3">
               <button 
                 onClick={handleSave}
                 disabled={!isDirty}
                 className={`
                    px-6 py-3 rounded-xl font-bold text-xs uppercase tracking-widest flex items-center gap-2 transition-all shadow-medium
                    ${isDirty ? 'bg-forest-500 text-white hover:bg-forest-600 active:scale-95' : 'bg-neutral-100 text-neutral-400 cursor-not-allowed shadow-none'}
                 `}
               >
                 <Save size={16} />
                 Save Changes
               </button>
            </div>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-8 scrollbar-hide">
          <div className="max-w-7xl mx-auto">
            {renderContent()}
          </div>
        </div>

        {/* Toast Notification */}
        {showToast && (
          <div className="fixed top-24 left-1/2 -translate-x-1/2 z-[150] animate-slideDown">
             <div className="bg-emerald-500 text-white rounded-full px-6 py-3 flex items-center gap-3 shadow-prominent border border-emerald-400">
                <CheckCircle2 size={18} />
                <p className="text-sm font-bold">Settings synchronized successfully!</p>
             </div>
          </div>
        )}

        {/* Reset Confirmation Modal */}
        {showResetModal && (
          <div className="fixed inset-0 z-[200] flex items-center justify-center p-6 animate-fadeIn">
            <div className="absolute inset-0 bg-neutral-900/60 backdrop-blur-sm" onClick={() => setShowResetModal(false)}></div>
            <div className="relative bg-white rounded-[2rem] p-10 max-w-md w-full shadow-prominent animate-scaleUp text-center">
              <div className="w-20 h-20 bg-rose-50 text-rose-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <RotateCcw size={32} />
              </div>
              <h3 className="text-2xl font-display font-extrabold text-neutral-900 mb-2">Reset Changes?</h3>
              <p className="text-sm text-neutral-500 mb-8">This will revert all unsaved modifications in the current tab to their last synchronized state.</p>
              <div className="flex gap-4">
                <button 
                  onClick={() => setShowResetModal(false)}
                  className="flex-1 py-4 bg-neutral-100 text-neutral-700 rounded-2xl font-bold uppercase tracking-widest hover:bg-neutral-200 transition-all"
                >
                  Cancel
                </button>
                <button 
                  onClick={() => { setIsDirty(false); setShowResetModal(false); }}
                  className="flex-1 py-4 bg-rose-500 text-white rounded-2xl font-bold uppercase tracking-widest hover:bg-rose-600 shadow-medium transition-all"
                >
                  Reset Tab
                </button>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

// Internal Smartphone Icon since it might not be exported from all lucide versions
const SmartphoneIcon = ({ size, className }: { size?: number, className?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <rect width="14" height="20" x="5" y="2" rx="2" ry="2" />
    <path d="M12 18h.01" />
  </svg>
);
