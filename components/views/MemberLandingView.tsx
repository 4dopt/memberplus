
import React, { useState, useEffect } from 'react';
import { 
  Check, 
  ChevronRight, 
  ChevronLeft, 
  Smartphone, 
  CreditCard, 
  Bell, 
  Calendar, 
  ArrowRight, 
  Star, 
  ShieldCheck, 
  Apple, 
  Chrome, 
  PartyPopper,
  Info,
  QrCode
} from 'lucide-react';

// --- Types ---
export type OnboardingStep = 'welcome' | 'form' | 'wallet' | 'success';

export interface LandingBenefit {
  id: string;
  icon: 'star' | 'credit' | 'bell' | 'phone';
  text: string;
}

export interface LandingPageConfig {
  heroImageUrl: string;
  clubName: string;
  welcomeTitle: string;
  welcomeSubtitle: string;
  primaryButtonText: string;
  benefits: LandingBenefit[];
}

export const DEFAULT_LANDING_CONFIG: LandingPageConfig = {
  heroImageUrl: 'https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?q=80&w=2070&auto=format&fit=crop',
  clubName: 'Royal County Golf Club',
  welcomeTitle: 'Welcome to Royal County Golf Club',
  welcomeSubtitle: 'Join free today and unlock exclusive member-only rewards.',
  primaryButtonText: 'Join Free Now',
  benefits: [
    { id: '1', icon: 'star', text: 'Exclusive access to seasonal tournaments and private events.' },
    { id: '2', icon: 'credit', text: '20% discount at the Pro Shop and Dining Suite.' },
    { id: '3', icon: 'bell', text: 'Instant course updates and frost delays on your lock screen.' },
    { id: '4', icon: 'phone', text: 'Your digital membership card, always in your phone\'s wallet.' },
  ]
};

// --- Sub-components ---

const ProgressDots: React.FC<{ current: number; total: number }> = ({ current, total }) => (
  <div className="flex gap-1.5 justify-center">
    {Array.from({ length: total }).map((_, i) => (
      <div 
        key={i} 
        className={`h-1 rounded-full transition-all duration-300 ${i < current ? 'bg-forest-500 w-6' : 'bg-neutral-200 w-2'}`}
      />
    ))}
  </div>
);

const BenefitItem: React.FC<{ iconType: LandingBenefit['icon']; text: string }> = ({ iconType, text }) => {
  const getIcon = () => {
    switch(iconType) {
      case 'star': return <Star size={20} />;
      case 'credit': return <CreditCard size={20} />;
      case 'bell': return <Bell size={20} />;
      case 'phone': return <Smartphone size={20} />;
      default: return <Star size={20} />;
    }
  };

  return (
    <div className="flex items-start gap-4 p-4 bg-white/50 backdrop-blur-sm rounded-2xl border border-white/20">
      <div className="w-10 h-10 rounded-xl bg-forest-50 flex items-center justify-center text-forest-600 shrink-0">
        {getIcon()}
      </div>
      <p className="text-sm font-medium text-neutral-700 leading-snug">{text}</p>
    </div>
  );
};

// --- Main View ---

interface MemberLandingViewProps {
  config?: LandingPageConfig;
  isPreview?: boolean;
}

export const MemberLandingView: React.FC<MemberLandingViewProps> = ({ 
  config = DEFAULT_LANDING_CONFIG,
  isPreview = false
}) => {
  const [step, setStep] = useState<OnboardingStep>('welcome');
  const [formData, setFormData] = useState({ firstName: '', lastName: '', email: '', phone: '', birthday: '', agreed: false });
  const [isValid, setIsValid] = useState(false);

  useEffect(() => {
    const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email);
    const isPhoneValid = formData.phone.length >= 10;
    setIsValid(!!(formData.firstName && formData.lastName && isEmailValid && isPhoneValid && formData.agreed));
  }, [formData]);

  // Screen 1: Welcome/Landing
  const renderWelcome = () => (
    <div className="flex flex-col h-full animate-fadeIn">
      {/* Hero Header */}
      <div className="relative h-[45%] bg-forest-900 overflow-hidden flex flex-col items-center justify-center p-8 text-center">
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-40 transition-all duration-500"
          style={{ backgroundImage: `url(${config.heroImageUrl})` }}
        ></div>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-forest-900/40 to-forest-900"></div>
        
        <div className="relative z-10 space-y-4">
          <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center shadow-prominent mx-auto mb-6">
            <span className="text-forest-600 font-display font-extrabold text-3xl">F</span>
          </div>
          <h1 className="text-3xl font-display font-extrabold text-white tracking-tight leading-tight whitespace-pre-line">
            {config.welcomeTitle}
          </h1>
          <p className="text-forest-100 text-sm font-medium opacity-80 whitespace-pre-line">
            {config.welcomeSubtitle}
          </p>
        </div>
      </div>

      {/* Benefits Content */}
      <div className="flex-1 bg-neutral-50 px-6 py-8 space-y-4 -mt-6 rounded-t-[2.5rem] relative z-20 shadow-prominent overflow-y-auto scrollbar-hide">
        {config.benefits.map((benefit) => (
          <BenefitItem key={benefit.id} iconType={benefit.icon} text={benefit.text} />
        ))}

        <div className="pt-6 space-y-4">
          <button 
            onClick={() => setStep('form')}
            className="w-full py-4 bg-forest-500 text-white rounded-2xl font-display font-extrabold text-lg shadow-medium hover:bg-forest-600 transition-all active:scale-[0.98] flex items-center justify-center gap-2"
          >
            {config.primaryButtonText}
            <ArrowRight size={20} />
          </button>
          <p className="text-center text-xs font-bold text-neutral-400 uppercase tracking-widest pb-8">
            Already a member? <span className="text-forest-600 underline">Sign In</span>
          </p>
        </div>
      </div>
    </div>
  );

  // Screen 2: Sign-up Form
  const renderForm = () => (
    <div className="flex flex-col h-full bg-white animate-fadeIn">
      <div className="p-6 border-b border-neutral-100 flex items-center justify-between">
        <button onClick={() => setStep('welcome')} className="p-2 -ml-2 text-neutral-400"><ChevronLeft size={24} /></button>
        <ProgressDots current={2} total={4} />
        <div className="w-10"></div>
      </div>

      <div className="flex-1 overflow-y-auto px-6 py-8 space-y-8">
        <div>
          <h2 className="text-2xl font-display font-extrabold text-neutral-900 tracking-tight">Create Your Account</h2>
          <p className="text-sm text-neutral-500 mt-1">Start your premium journey with us at {config.clubName}.</p>
        </div>

        <div className="space-y-5">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest">First Name</label>
              <input 
                autoFocus
                type="text" 
                placeholder="Arthur"
                value={formData.firstName}
                onChange={(e) => setFormData({...formData, firstName: e.target.value})}
                className="w-full bg-neutral-50 border border-neutral-100 rounded-xl px-4 py-3 text-sm font-bold outline-none focus:bg-white focus:border-forest-200 transition-all"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest">Last Name</label>
              <input 
                type="text" 
                placeholder="Morgan"
                value={formData.lastName}
                onChange={(e) => setFormData({...formData, lastName: e.target.value})}
                className="w-full bg-neutral-50 border border-neutral-100 rounded-xl px-4 py-3 text-sm font-bold outline-none focus:bg-white focus:border-forest-200 transition-all"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest">Email Address</label>
            <input 
              type="email" 
              placeholder="arthur@outlaws.com"
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
              className="w-full bg-neutral-50 border border-neutral-100 rounded-xl px-4 py-3 text-sm font-bold outline-none focus:bg-white focus:border-forest-200 transition-all"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest">Phone Number</label>
            <div className="flex gap-2">
               <div className="w-20 shrink-0 bg-neutral-50 border border-neutral-100 rounded-xl px-3 py-3 text-sm font-bold text-neutral-400">+1</div>
               <input 
                type="tel" 
                placeholder="(555) 000-0000"
                value={formData.phone}
                onChange={(e) => setFormData({...formData, phone: e.target.value})}
                className="flex-1 bg-neutral-50 border border-neutral-100 rounded-xl px-4 py-3 text-sm font-bold outline-none focus:bg-white focus:border-forest-200 transition-all"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="flex justify-between">
              <label className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest">Birthday (Optional)</label>
              <span className="text-[9px] font-bold text-forest-600 bg-forest-50 px-2 rounded-full">Unlock Perks</span>
            </div>
            <input 
              type="date" 
              value={formData.birthday}
              onChange={(e) => setFormData({...formData, birthday: e.target.value})}
              className="w-full bg-neutral-50 border border-neutral-100 rounded-xl px-4 py-3 text-sm font-bold outline-none focus:bg-white focus:border-forest-200 transition-all"
            />
          </div>

          <label className="flex items-start gap-3 cursor-pointer group">
            <div className={`mt-0.5 w-5 h-5 rounded border-2 shrink-0 flex items-center justify-center transition-all ${formData.agreed ? 'bg-forest-500 border-forest-500 text-white' : 'border-neutral-200 bg-white'}`}>
              {formData.agreed && <Check size={14} />}
            </div>
            <input type="checkbox" className="hidden" checked={formData.agreed} onChange={() => setFormData({...formData, agreed: !formData.agreed})} />
            <span className="text-[11px] text-neutral-500 leading-tight">I agree to the <span className="text-forest-600 font-bold">Terms of Service</span> and <span className="text-forest-600 font-bold">Privacy Policy</span>.</span>
          </label>
        </div>
      </div>

      <div className="p-6 bg-white border-t border-neutral-100">
        <button 
          onClick={() => setStep('wallet')}
          disabled={!isValid}
          className={`w-full py-4 rounded-2xl font-display font-extrabold text-lg shadow-medium transition-all active:scale-[0.98] ${isValid ? 'bg-forest-500 text-white hover:bg-forest-600' : 'bg-neutral-200 text-neutral-400 cursor-not-allowed shadow-none'}`}
        >
          Create Account
        </button>
      </div>
    </div>
  );

  // Screen 3: Add to Wallet Prompt
  const renderWallet = () => (
    <div className="flex flex-col h-full bg-neutral-50 animate-fadeIn overflow-hidden">
      <div className="p-6 flex items-center justify-center">
        <ProgressDots current={3} total={4} />
      </div>

      <div className="flex-1 px-8 py-4 flex flex-col items-center text-center space-y-6">
        <div className="w-20 h-20 bg-emerald-50 text-emerald-500 rounded-full flex items-center justify-center animate-scaleUp">
          <Check size={48} />
        </div>
        
        <div>
          <h2 className="text-2xl font-display font-extrabold text-neutral-900 tracking-tight leading-tight">Welcome, {formData.firstName}!</h2>
          <p className="text-sm text-neutral-500 font-medium mt-2">Your membership account for {config.clubName} is now active.</p>
        </div>

        {/* Card Mockup */}
        <div className="w-full max-w-[280px] bg-forest-600 rounded-[1.5rem] p-5 text-white text-left shadow-prominent transform -rotate-2 hover:rotate-0 transition-transform duration-500">
          <div className="flex justify-between items-center mb-10">
            <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center text-forest-600 text-sm font-display font-extrabold">F</div>
            <span className="text-[8px] font-bold uppercase tracking-[0.3em] opacity-60">Digital Member</span>
          </div>
          <div className="space-y-4">
            <div>
              <p className="text-[8px] font-bold uppercase opacity-50 mb-0.5">{formData.firstName} {formData.lastName}</p>
              <p className="text-base font-display font-extrabold leading-tight">ROYAL PRIVILEGE</p>
            </div>
            <div className="flex items-center gap-6">
               <div className="bg-white p-1 rounded-lg"><QrCode size={60} className="text-neutral-900" /></div>
               <div className="space-y-1">
                  <p className="text-[7px] font-bold opacity-40 uppercase">Status</p>
                  <p className="text-[10px] font-bold">ACTIVE</p>
                  <p className="text-[7px] font-bold opacity-40 uppercase mt-2">Exp</p>
                  <p className="text-[10px] font-bold">10/25</p>
               </div>
            </div>
          </div>
        </div>

        <div className="space-y-4 px-2">
          <p className="text-sm text-neutral-600 font-medium leading-relaxed">
            Add your card to your digital wallet to get exclusive 1-tap entry and receive important alerts on your lock screen.
          </p>
          <div className="pt-4 space-y-3">
            <button 
              onClick={() => setStep('success')}
              className="w-full py-4 bg-black text-white rounded-2xl font-bold flex items-center justify-center gap-3 shadow-medium hover:bg-neutral-900 transition-all"
            >
              <Apple size={22} className="mb-0.5" />
              Add to Apple Wallet
            </button>
            <button 
              onClick={() => setStep('success')}
              className="w-full py-4 bg-white border border-neutral-200 text-neutral-900 rounded-2xl font-bold flex items-center justify-center gap-3 shadow-subtle hover:bg-neutral-50 transition-all"
            >
              <Chrome size={22} className="text-blue-500" />
              Add to Google Wallet
            </button>
            <button onClick={() => setStep('success')} className="text-xs font-bold text-neutral-400 uppercase tracking-widest hover:text-neutral-600 transition-colors py-2">I'll do this later</button>
          </div>
        </div>
      </div>
    </div>
  );

  // Screen 4: Confirmation & Next Steps
  const renderSuccess = () => (
    <div className="flex flex-col h-full bg-white animate-fadeIn">
      <div className="p-6 flex items-center justify-center">
        <ProgressDots current={4} total={4} />
      </div>

      <div className="flex-1 px-8 py-6 flex flex-col items-center text-center space-y-8">
        <div className="relative">
           <div className="w-24 h-24 bg-forest-50 text-forest-500 rounded-full flex items-center justify-center animate-bounce-slow">
             <PartyPopper size={48} />
           </div>
           <div className="absolute -top-1 -right-1 w-8 h-8 bg-luxe-500 text-white rounded-full flex items-center justify-center animate-pulse">
             <Star size={16} fill="currentColor" />
           </div>
        </div>

        <div className="space-y-2">
          <h2 className="text-3xl font-display font-extrabold text-neutral-900 tracking-tight">You're All Set! 🎉</h2>
          <p className="text-sm text-neutral-500 font-medium px-4">Your premium membership at {config.clubName} is now fully configured.</p>
        </div>

        <div className="w-full space-y-3">
          <div className="p-5 bg-neutral-50 rounded-[2rem] border border-neutral-100 flex items-center gap-4 text-left group">
             <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center text-forest-600 shadow-sm border border-neutral-100 group-hover:scale-110 transition-transform">
                <Bell size={24} />
             </div>
             <div>
                <p className="text-xs font-bold text-neutral-900">Push Updates Enabled</p>
                <p className="text-[11px] text-neutral-400 font-medium">Get live frost delay & event alerts.</p>
             </div>
          </div>
          <div className="p-5 bg-neutral-50 rounded-[2rem] border border-neutral-100 flex items-center gap-4 text-left group">
             <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center text-luxe-600 shadow-sm border border-neutral-100 group-hover:scale-110 transition-transform">
                <ShieldCheck size={24} />
             </div>
             <div>
                <p className="text-xs font-bold text-neutral-900">Member Discounts Active</p>
                <p className="text-[11px] text-neutral-400 font-medium">Show your pass at any club terminal.</p>
             </div>
          </div>
        </div>

        <div className="w-full pt-8 space-y-4">
           <button className="w-full py-4 bg-forest-500 text-white rounded-2xl font-display font-extrabold text-lg shadow-medium hover:bg-forest-600 transition-all flex items-center justify-center gap-2">
              Explore Benefits
              <ArrowRight size={18} />
           </button>
           <button onClick={() => setStep('welcome')} className="text-xs font-bold text-forest-600 uppercase tracking-widest hover:text-forest-800 transition-colors">Return to Homepage</button>
        </div>
      </div>
      
      <div className="p-8 mt-auto flex justify-center">
         <p className="text-[10px] font-bold text-neutral-300 uppercase tracking-[0.3em] flex items-center gap-2">
            <Info size={10} />
            {config.clubName} • 2024
         </p>
      </div>
    </div>
  );

  const mainContent = (
    <div className="h-full relative z-10">
      {step === 'welcome' && renderWelcome()}
      {step === 'form' && renderForm()}
      {step === 'wallet' && renderWallet()}
      {step === 'success' && renderSuccess()}
    </div>
  );

  if (isPreview) {
    return (
      <div className="h-full relative flex flex-col bg-white">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-7 bg-black rounded-b-3xl z-40"></div>
        <div className="absolute inset-0 z-30 pointer-events-none">
           <div className="absolute top-2 left-10 text-[10px] font-bold text-white/80">9:41</div>
           <div className="absolute top-2 right-10 flex gap-1">
              <div className="w-3 h-3 bg-white/20 rounded-full border border-white/40"></div>
              <div className="w-4 h-2 bg-white/40 rounded-sm"></div>
           </div>
        </div>
        {mainContent}
        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-32 h-1 bg-black/20 rounded-full z-40"></div>
      </div>
    );
  }

  return (
    <div className="h-full flex items-center justify-center bg-neutral-100/50">
      {/* Mobile Frame Container */}
      <div className="relative w-[375px] h-[812px] bg-white rounded-[3.5rem] shadow-prominent border-[10px] border-neutral-900 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-7 bg-black rounded-b-3xl z-40"></div>
        <div className="absolute inset-0 z-30 pointer-events-none">
           <div className="absolute top-2 left-10 text-[10px] font-bold text-white/80">9:41</div>
           <div className="absolute top-2 right-10 flex gap-1">
              <div className="w-3 h-3 bg-white/20 rounded-full border border-white/40"></div>
              <div className="w-4 h-2 bg-white/40 rounded-sm"></div>
           </div>
        </div>

        {mainContent}

        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-32 h-1 bg-black/20 rounded-full z-40"></div>
      </div>
      
      {/* Annotations for Developer/User */}
      <div className="hidden xl:flex flex-col gap-6 ml-12 max-w-sm">
         <div className="bg-white p-6 rounded-3xl border border-neutral-100 shadow-medium">
            <h4 className="font-display font-bold text-lg text-neutral-900 mb-2">Customer Experience Flow</h4>
            <p className="text-xs text-neutral-500 leading-relaxed">
              This flow is triggered by a QR scan. It uses optimized touch targets and sequential logic to maximize conversion from physical check-in to digital wallet installation.
            </p>
         </div>
         <div className="bg-forest-50 p-6 rounded-3xl border border-forest-100">
            <p className="text-[10px] font-bold text-forest-600 uppercase tracking-widest mb-4">Screen Breakdown</p>
            <ul className="space-y-3">
               {['Welcome Landing', 'Sign-up Form', 'Wallet Installation', 'Onboarding Complete'].map((s, i) => (
                 <li key={i} className="flex items-center gap-3 text-sm font-bold text-forest-900">
                    <div className="w-5 h-5 rounded-full bg-white text-forest-600 flex items-center justify-center text-[10px]">{i + 1}</div>
                    {s}
                 </li>
               ))}
            </ul>
         </div>
      </div>
    </div>
  );
};
