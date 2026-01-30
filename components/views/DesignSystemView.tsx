
import React, { useState, useMemo } from 'react';
import { 
  Palette, 
  Type, 
  Layers, 
  Component, 
  Layout, 
  MousePointer2, 
  ShieldCheck, 
  Smartphone, 
  BarChart3, 
  MessageSquare,
  Search,
  ChevronDown,
  Info,
  CheckCircle2,
  AlertCircle,
  Maximize2,
  Monitor,
  Tablet,
  Grid,
  Zap,
  HelpCircle,
  FileText,
  ExternalLink,
  ChevronRight,
  Filter,
  MoreVertical,
  ArrowRight,
  Plus,
  Download,
  Mail,
  Smartphone as PhoneIcon,
  Search as SearchIcon,
  CreditCard,
  User,
  Clock,
  ArrowLeft,
  X,
  // Fix: Added missing icon imports to resolve build errors
  Check,
  Users,
  Bell
} from 'lucide-react';
import { ColorPalette } from '../sections/ColorPalette';
import { TypographyScale } from '../sections/TypographyScale';
import { ButtonShowcase } from '../sections/ButtonShowcase';
import { CardShowcase } from '../sections/CardShowcase';
import { InputShowcase } from '../sections/InputShowcase';
import { AccessibilityAudit } from '../sections/AccessibilityAudit';

// --- Documentation Components ---

interface DesignSectionProps {
  id: string;
  title: string;
  icon: React.ElementType;
  children: React.ReactNode;
  description?: string;
}

const DesignSection: React.FC<DesignSectionProps> = ({ id, title, icon: Icon, children, description }) => (
  <section id={id} className="scroll-mt-32 mb-32 animate-fadeIn">
    <div className="flex items-center gap-4 mb-8 border-b border-neutral-100 pb-6">
      <div className="w-14 h-14 bg-forest-50 rounded-[1.25rem] flex items-center justify-center text-forest-600 shadow-sm">
        <Icon size={28} />
      </div>
      <div>
        <h2 className="text-4xl font-display font-extrabold text-neutral-900 tracking-tight">{title}</h2>
        {description && <p className="text-sm text-neutral-500 font-medium mt-1">{description}</p>}
      </div>
    </div>
    <div className="bg-white rounded-[2.5rem] border border-neutral-100 shadow-subtle p-8 md:p-12">
      {children}
    </div>
  </section>
);

const AnatomyLabel: React.FC<{ number: number; label: string; position: string }> = ({ number, label, position }) => (
  <div className={`absolute ${position} flex items-center gap-2 group z-20`}>
    <div className="w-6 h-6 rounded-full bg-luxe-500 text-white flex items-center justify-center text-[10px] font-bold shadow-md ring-4 ring-white group-hover:scale-110 transition-transform cursor-help">
      {number}
    </div>
    <div className="bg-neutral-900 text-white px-2 py-1 rounded text-[9px] font-bold uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none shadow-xl">
      {label}
    </div>
  </div>
);

const SpecRow: React.FC<{ property: string; value: string }> = ({ property, value }) => (
  <div className="flex items-center justify-between py-2 border-b border-neutral-50 last:border-0">
    <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest">{property}</span>
    <span className="text-xs font-mono font-bold text-neutral-700">{value}</span>
  </div>
);

// --- Main Design System View ---

export const DesignSystemView: React.FC = () => {
  const [activeSection, setActiveSection] = useState('brand');
  const [searchQuery, setSearchQuery] = useState('');

  const navigation = [
    { id: 'brand', label: '1. Brand Identity', icon: Palette },
    { id: 'foundation', label: '2. Foundations', icon: Layers },
    { id: 'components', label: '3. Component Library', icon: Component },
    { id: 'anatomy', label: '4. Component Anatomy', icon: Maximize2 },
    { id: 'layout', label: '5. Layout Patterns', icon: Layout },
    { id: 'templates', label: '6. Page Templates', icon: FileText },
    { id: 'interaction', label: '7. Interaction', icon: MousePointer2 },
    { id: 'accessibility', label: '8. Accessibility', icon: ShieldCheck },
    { id: 'responsive', label: '9. Responsive Design', icon: Monitor },
    { id: 'dataviz', label: '10. Data Vis Standards', icon: BarChart3 },
    { id: 'content', label: '11. Content Strategy', icon: MessageSquare },
  ];

  const filteredNav = useMemo(() => {
    if (!searchQuery) return navigation;
    return navigation.filter(n => n.label.toLowerCase().includes(searchQuery.toLowerCase()));
  }, [searchQuery]);

  return (
    <div className="flex flex-col lg:flex-row gap-12 relative h-full">
      {/* Table of Contents (Sticky Sidebar) */}
      <aside className="hidden lg:block w-80 flex-shrink-0 sticky top-0 h-fit space-y-8 pr-4">
        <div className="space-y-6">
           <div className="px-4">
              <h1 className="font-display font-extrabold text-2xl text-neutral-900 tracking-tight">Design System</h1>
              <p className="text-xs text-neutral-400 font-bold uppercase tracking-widest mt-1">Single Source of Truth</p>
           </div>

           <div className="px-4">
             <div className="relative group">
                <SearchIcon size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400 group-focus-within:text-forest-500" />
                <input 
                  type="text" 
                  placeholder="Search guidelines..." 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-neutral-100 border-none rounded-xl py-2 pl-9 pr-4 text-xs outline-none focus:ring-2 ring-forest-500/10 transition-all"
                />
             </div>
           </div>
           
           <nav className="space-y-1">
             {filteredNav.map((item) => (
               <a 
                 key={item.id}
                 href={`#${item.id}`}
                 onClick={() => setActiveSection(item.id)}
                 className={`
                    flex items-center gap-3 px-4 py-3 rounded-2xl transition-all group
                    ${activeSection === item.id ? 'bg-forest-500 text-white shadow-medium font-bold' : 'text-neutral-500 hover:bg-neutral-50 hover:text-neutral-900'}
                 `}
               >
                 <item.icon size={16} className={`${activeSection === item.id ? 'text-white' : 'text-neutral-300 group-hover:text-forest-500'}`} />
                 <span className="text-sm tracking-tight">{item.label}</span>
                 {activeSection === item.id && <ChevronRight size={14} className="ml-auto opacity-50" />}
               </a>
             ))}
           </nav>
        </div>

        <div className="bg-luxe-50 p-6 rounded-[2rem] border border-luxe-100 shadow-sm">
           <div className="flex items-center gap-2 mb-4">
              <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
              <p className="text-[10px] font-bold text-luxe-700 uppercase tracking-widest">v1.4.0-FINAL</p>
           </div>
           <p className="text-sm font-medium text-neutral-700 leading-relaxed mb-4">Last update: Oct 26, 2024</p>
           <button className="w-full py-3 bg-white border border-luxe-200 rounded-xl text-[10px] font-bold text-luxe-700 uppercase tracking-widest shadow-subtle hover:bg-luxe-100 transition-colors">Generate Dev Spec</button>
        </div>
      </aside>

      {/* Main Documentation Flow */}
      <div className="flex-1 space-y-32 max-w-5xl pb-64">
        <header className="space-y-6 pt-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-forest-50 text-forest-600 rounded-full text-[10px] font-bold uppercase tracking-widest border border-forest-100">
            Developer Handover Document
          </div>
          <h1 className="text-6xl font-display font-extrabold text-neutral-900 tracking-tighter leading-none">MemberPlus+ <br/> Architecture</h1>
          <p className="text-2xl text-neutral-500 font-medium max-w-3xl leading-relaxed">
            Consolidated design decisions, component specifications, and interaction guidelines for the development phase.
          </p>
          <div className="pt-4 flex gap-4">
             <div className="px-4 py-2 bg-neutral-50 rounded-lg border border-neutral-100 text-xs font-bold text-neutral-500 flex items-center gap-2">
                <Info size={14} /> Grid: 8px Increments
             </div>
             <div className="px-4 py-2 bg-neutral-50 rounded-lg border border-neutral-100 text-xs font-bold text-neutral-500 flex items-center gap-2">
                <CheckCircle2 size={14} className="text-emerald-500" /> WCAG 2.1 AA compliant
             </div>
          </div>
        </header>

        {/* 1. Brand Identity */}
        <DesignSection id="brand" title="Brand Identity" icon={Palette} description="Visual identity, logo usage, and semantic color theory.">
          <div className="space-y-16">
            <div className="p-8 bg-neutral-50 rounded-[2rem] border border-neutral-100 flex items-center gap-12">
               <div className="w-24 h-24 bg-forest-500 rounded-[2rem] flex items-center justify-center text-white font-display font-extrabold text-5xl shadow-prominent">M</div>
               <div className="space-y-2">
                  <h4 className="text-xl font-display font-bold text-neutral-900">Primary Mark</h4>
                  <p className="text-sm text-neutral-500 max-w-md">The 'M' mark represents the intersection of tradition and digital forwardness. It should be used at 1:1 aspect ratio with 24px internal padding.</p>
               </div>
            </div>
            <div>
              <h4 className="text-[10px] font-bold text-neutral-400 uppercase tracking-[0.3em] mb-10 border-l-4 border-luxe-500 pl-4">Color Palette Matrix</h4>
              <ColorPalette />
            </div>
            <div>
              <h4 className="text-[10px] font-bold text-neutral-400 uppercase tracking-[0.3em] mb-10 border-l-4 border-forest-500 pl-4">Typography Scaling</h4>
              <TypographyScale />
            </div>
          </div>
        </DesignSection>

        {/* 2. Foundations */}
        <DesignSection id="foundation" title="Foundation Elements" icon={Layers} description="The structural DNA of the MemberPlus+ interface.">
          <div className="space-y-20">
             <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
                <div className="space-y-6">
                  <h4 className="text-xl font-display font-bold text-neutral-900">8px Spacing System</h4>
                  <p className="text-sm text-neutral-500 leading-relaxed">All layout spacing, margins, and padding must be derived from the base unit of 8px. This ensures a consistent vertical and horizontal rhythm.</p>
                  <div className="space-y-3 pt-4">
                    {[4, 8, 16, 24, 32, 48, 64].map(px => (
                      <div key={px} className="flex items-center gap-4">
                        <div className="w-12 text-[10px] font-mono text-neutral-400 font-bold">{px}px</div>
                        <div className="h-6 bg-forest-500 rounded-sm" style={{ width: `${px * 2.5}px` }} />
                        <div className="text-[10px] font-bold text-neutral-900 uppercase opacity-30">@space-{px}</div>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="space-y-6">
                   <h4 className="text-xl font-display font-bold text-neutral-900">Radius & Border Scale</h4>
                   <p className="text-sm text-neutral-500 leading-relaxed">We use nested radius logic: children components should have a radius 4-8px smaller than their containers to maintain alignment.</p>
                   <div className="grid grid-cols-2 gap-4 pt-4">
                      {[
                        { label: 'Form Controls', val: '8px' },
                        { label: 'Standard Items', val: '12px' },
                        { label: 'Card Sections', val: '24px' },
                        { label: 'Global Shell', val: '40px' }
                      ].map(r => (
                        <div key={r.label} className="p-4 bg-neutral-50 rounded-xl border border-neutral-100 flex flex-col items-center">
                           <div className="w-10 h-10 bg-white border border-neutral-200 mb-2" style={{ borderRadius: r.val }} />
                           <p className="text-[9px] font-bold text-neutral-500 uppercase">{r.label}: {r.val}</p>
                        </div>
                      ))}
                   </div>
                </div>
             </div>
          </div>
        </DesignSection>

        {/* 3. Component Library Expansion */}
        <DesignSection id="components" title="Component Library" icon={Component} description="Core UI atoms with functional requirements.">
          <div className="space-y-24">
             <div>
                <h4 className="text-[10px] font-bold text-neutral-400 uppercase tracking-[0.3em] mb-12 border-l-4 border-forest-500 pl-4">Buttons & Interactive Atoms</h4>
                <ButtonShowcase />
                <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
                   <div className="space-y-4">
                      <p className="text-xs font-bold text-neutral-900 uppercase">Toggles & Selects</p>
                      <div className="p-6 bg-neutral-50 rounded-2xl border border-neutral-100 flex flex-col gap-6">
                         <div className="flex items-center justify-between">
                            <span className="text-xs font-bold">Switch On</span>
                            <div className="w-10 h-5 bg-forest-500 rounded-full relative">
                               <div className="absolute top-0.5 right-0.5 w-4 h-4 bg-white rounded-full shadow-sm" />
                            </div>
                         </div>
                         <div className="flex items-center justify-between">
                            <span className="text-xs font-bold">Checkbox</span>
                            <div className="w-5 h-5 bg-forest-500 rounded border border-forest-600 flex items-center justify-center text-white">
                               <Check size={14} />
                            </div>
                         </div>
                         <div className="flex items-center justify-between">
                            <span className="text-xs font-bold">Radio Active</span>
                            <div className="w-5 h-5 rounded-full border-2 border-forest-500 flex items-center justify-center">
                               <div className="w-2.5 h-2.5 bg-forest-500 rounded-full" />
                            </div>
                         </div>
                      </div>
                   </div>
                   <div className="space-y-4">
                      <p className="text-xs font-bold text-neutral-900 uppercase">Badges & Tags</p>
                      <div className="p-6 bg-neutral-50 rounded-2xl border border-neutral-100 flex flex-wrap gap-3">
                         <span className="px-2 py-1 bg-emerald-50 text-emerald-600 text-[10px] font-bold rounded uppercase border border-emerald-100">Active</span>
                         <span className="px-2 py-1 bg-rose-50 text-rose-600 text-[10px] font-bold rounded uppercase border border-rose-100">Expired</span>
                         <span className="px-2 py-1 bg-luxe-50 text-luxe-700 text-[10px] font-bold rounded uppercase border border-luxe-100">Platinum</span>
                         <span className="px-2 py-1 bg-neutral-100 text-neutral-500 text-[10px] font-bold rounded uppercase border border-neutral-200">System</span>
                      </div>
                   </div>
                   <div className="space-y-4">
                      <p className="text-xs font-bold text-neutral-900 uppercase">Avatars & Search</p>
                      <div className="p-6 bg-neutral-50 rounded-2xl border border-neutral-100 flex flex-col gap-6">
                         <div className="flex -space-x-3">
                            {[1, 2, 3, 4].map(i => <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-neutral-200 shadow-sm" />)}
                            <div className="w-10 h-10 rounded-full border-2 border-white bg-forest-500 text-white flex items-center justify-center text-xs font-bold shadow-sm">+12</div>
                         </div>
                         <div className="relative">
                            <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" size={14} />
                            <div className="w-full h-10 bg-white rounded-xl border border-neutral-200 px-10 flex items-center text-[10px] font-bold text-neutral-300">Quick Search...</div>
                         </div>
                      </div>
                   </div>
                </div>
             </div>
             <div>
                <h4 className="text-[10px] font-bold text-neutral-400 uppercase tracking-[0.3em] mb-12 border-l-4 border-luxe-500 pl-4">Standardized Form Elements</h4>
                <InputShowcase />
             </div>
          </div>
        </DesignSection>

        {/* 4. Anatomy Diagram */}
        <DesignSection id="anatomy" title="Component Anatomy" icon={Maximize2} description="A detailed look at the construction of our most used components.">
           <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
              <div className="space-y-8">
                 <h4 className="text-xl font-display font-bold text-neutral-900">Card Anatomy</h4>
                 <div className="bg-neutral-50 p-12 rounded-[2.5rem] border border-neutral-100 relative overflow-hidden flex items-center justify-center">
                    <div className="bg-white rounded-3xl border border-neutral-100 shadow-medium p-6 w-full max-w-xs space-y-4 relative">
                       {/* Label Overlays */}
                       <AnatomyLabel number={1} label="Container Radius: 24px" position="-top-4 -left-4" />
                       <AnatomyLabel number={2} label="Header Spacing: 24px" position="top-6 right-24" />
                       <AnatomyLabel number={3} label="Shadow: Level 2" position="bottom-4 -right-12" />
                       
                       <div className="flex justify-between items-start">
                          <div className="w-12 h-12 rounded-xl bg-forest-50 flex items-center justify-center text-forest-600">
                             <User size={20} />
                          </div>
                          <div className="px-2 py-1 bg-emerald-50 text-emerald-600 text-[10px] font-bold rounded">ACTIVE</div>
                       </div>
                       <div className="space-y-1">
                          <h5 className="font-display font-bold text-lg text-neutral-900">Member Status</h5>
                          <p className="text-xs text-neutral-400">Handicap Index: 8.4</p>
                       </div>
                    </div>
                 </div>
                 <div className="space-y-3">
                    <SpecRow property="Padding" value="24px (space-6)" />
                    <SpecRow property="Elevation" value="Shadow-Medium" />
                    <SpecRow property="Border" value="1px Solid #F3F4F6" />
                 </div>
              </div>

              <div className="space-y-8">
                 <h4 className="text-xl font-display font-bold text-neutral-900">Input Anatomy</h4>
                 <div className="bg-neutral-50 p-12 rounded-[2.5rem] border border-neutral-100 flex items-center justify-center">
                    <div className="w-full max-w-xs space-y-2 relative">
                       <AnatomyLabel number={4} label="Label: 10px Bold Caps" position="-top-8 left-0" />
                       <AnatomyLabel number={5} label="Focus Ring: 4px Alpha" position="bottom-2 -right-8" />
                       
                       <p className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest">Email Address</p>
                       <div className="w-full h-12 bg-white border border-forest-500 rounded-xl px-4 flex items-center ring-4 ring-forest-500/5 transition-all">
                          <Mail size={16} className="text-forest-500 mr-3" />
                          <span className="text-sm font-bold text-neutral-900">management@royalcounty.golf</span>
                       </div>
                    </div>
                 </div>
                 <div className="space-y-3">
                    <SpecRow property="Input Height" value="48px" />
                    <SpecRow property="Font Size" value="14px (Text-SM)" />
                    <SpecRow property="Focus Color" value="#2D5016 (Alpha 5%)" />
                 </div>
              </div>
           </div>
        </DesignSection>

        {/* 5. Layout Patterns */}
        <DesignSection id="layout" title="Layout Patterns" icon={Layout} description="Approved responsive structural behaviors.">
           <div className="space-y-16">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                 <div className="space-y-6">
                    <h4 className="text-xl font-display font-bold text-neutral-900">The 12-Column Grid</h4>
                    <p className="text-sm text-neutral-500 leading-relaxed">We use a fluid 12-column layout with a 24px gutter. Breakpoints are standardized for Desktop (1440px), Laptop (1280px), Tablet (768px), and Mobile (375px).</p>
                    <div className="flex gap-2 h-20 bg-neutral-50 p-2 rounded-xl border border-neutral-100">
                       {Array.from({ length: 12 }).map((_, i) => <div key={i} className="flex-1 bg-forest-100/50 rounded-sm" />)}
                    </div>
                 </div>
                 <div className="space-y-6">
                    <h4 className="text-xl font-display font-bold text-neutral-900">Navigation Shell</h4>
                    <div className="bg-neutral-100 rounded-xl p-4 border border-neutral-200 aspect-[4/3] relative overflow-hidden shadow-inner">
                       <div className="absolute left-0 top-0 bottom-0 w-8 bg-forest-900 z-10" />
                       <div className="absolute left-8 top-0 right-0 h-4 bg-white border-b border-neutral-200" />
                       <div className="absolute left-10 top-6 right-2 bottom-2 grid grid-cols-3 gap-2">
                          <div className="bg-white rounded shadow-sm" />
                          <div className="bg-white rounded shadow-sm" />
                          <div className="bg-white rounded shadow-sm" />
                          <div className="col-span-2 bg-white rounded shadow-sm" />
                          <div className="bg-white rounded shadow-sm" />
                       </div>
                    </div>
                 </div>
              </div>
           </div>
        </DesignSection>

        {/* 6. Page Templates */}
        <DesignSection id="templates" title="Standard Page Templates" icon={FileText} description="Visual reference for core application pages.">
           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                { title: 'Member List', desc: 'Dense data view with bulk actions', img: 'Users' },
                { title: 'Dashboard', desc: 'Metric clusters and recent events', img: 'Grid' },
                { title: 'Profile Detail', desc: 'Sequential timeline and data cards', img: 'User' },
                { title: 'Campaigns', desc: 'Messaging composer and history', img: 'Bell' },
                { title: 'Settings', desc: 'Nested configuration navigation', img: 'Settings' },
                { title: 'Landing Flow', desc: 'Mobile-first onboarding sequence', img: 'Smartphone' },
              ].map(t => (
                <div key={t.title} className="group cursor-pointer">
                   <div className="bg-neutral-50 rounded-[2rem] aspect-[4/3] mb-4 border border-neutral-100 flex items-center justify-center transition-all group-hover:border-forest-500 group-hover:bg-white relative shadow-sm overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-tr from-forest-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                      <div className="text-neutral-200 group-hover:text-forest-500 transition-colors">
                        {t.img === 'Users' && <Users size={48} />}
                        {t.img === 'Grid' && <Grid size={48} />}
                        {t.img === 'User' && <User size={48} />}
                        {t.img === 'Bell' && <Bell size={48} />}
                        {t.img === 'Settings' && <Layers size={48} />}
                        {t.img === 'Smartphone' && <Smartphone size={48} />}
                      </div>
                   </div>
                   <h5 className="font-display font-bold text-neutral-900 group-hover:text-forest-600 transition-colors">{t.title}</h5>
                   <p className="text-xs text-neutral-400 font-medium">{t.desc}</p>
                </div>
              ))}
           </div>
        </DesignSection>

        {/* 7. Interaction Guidelines */}
        <DesignSection id="interaction" title="Interaction Standards" icon={MousePointer2} description="The behavior of the interface during user engagement.">
           <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
              <div className="space-y-6">
                 <h4 className="text-xl font-display font-bold text-neutral-900">Transition & Motion</h4>
                 <p className="text-sm text-neutral-500 leading-relaxed">Avoid jarring "snap" changes. All hover states must use <code>duration-200 ease-out</code>. All view transitions must use <code>duration-300 ease-in-out</code>.</p>
                 <div className="p-8 bg-neutral-50 rounded-2xl flex flex-col items-center gap-6">
                    <button className="px-8 py-3 bg-forest-500 text-white rounded-xl font-bold transition-all active:scale-[0.97] hover:shadow-prominent">Test Tactile Scale (97%)</button>
                    <div className="flex gap-4">
                       <div className="w-3 h-3 bg-forest-500 rounded-full animate-bounce" style={{ animationDelay: '0s' }} />
                       <div className="w-3 h-3 bg-forest-500 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }} />
                       <div className="w-3 h-3 bg-forest-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                    </div>
                 </div>
              </div>
              <div className="space-y-6">
                 <h4 className="text-xl font-display font-bold text-neutral-900">States & Feedback</h4>
                 <div className="space-y-4">
                    <div className="p-4 bg-emerald-50 text-emerald-700 rounded-xl border border-emerald-100 flex items-center gap-3">
                       <CheckCircle2 size={18} /> <span className="text-xs font-bold uppercase">Success: Persistent Confirmation</span>
                    </div>
                    <div className="p-4 bg-amber-50 text-amber-700 rounded-xl border border-amber-100 flex items-center gap-3">
                       <Clock size={18} /> <span className="text-xs font-bold uppercase">Warning: Reversible Action</span>
                    </div>
                    <div className="p-4 bg-rose-50 text-rose-700 rounded-xl border border-rose-100 flex items-center gap-3">
                       <AlertCircle size={18} /> <span className="text-xs font-bold uppercase">Critical: Destructive Intent</span>
                    </div>
                 </div>
              </div>
           </div>
        </DesignSection>

        {/* 8. Accessibility (Nested Audit) */}
        <DesignSection id="accessibility" title="Accessibility Guidelines" icon={ShieldCheck} description="Ensuring inclusivity for all club managers and members.">
           <AccessibilityAudit />
        </DesignSection>

        {/* 9. Data Visualization */}
        <DesignSection id="dataviz" title="Data Visualization" icon={BarChart3} description="Chart design, labeling, and semantic color usage.">
           <div className="space-y-12">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
                 <div className="space-y-6">
                    <h4 className="text-xl font-display font-bold text-neutral-900">Semantic Color Logic</h4>
                    <div className="flex gap-4 flex-wrap">
                       <div className="w-12 h-12 rounded-full bg-forest-500 shadow-sm border-4 border-white" title="Primary Growth" />
                       <div className="w-12 h-12 rounded-full bg-luxe-500 shadow-sm border-4 border-white" title="Secondary Metric" />
                       <div className="w-12 h-12 rounded-full bg-blue-500 shadow-sm border-4 border-white" title="Trend Baseline" />
                       <div className="w-12 h-12 rounded-full bg-rose-400 shadow-sm border-4 border-white" title="Churn/Alert" />
                    </div>
                    <p className="text-xs text-neutral-500 leading-relaxed">Legends must always accompany charts. Use solid lines for current data and dashed lines for historical comparisons.</p>
                 </div>
                 <div className="bg-neutral-900 rounded-3xl p-8 text-white space-y-4">
                    <p className="text-[10px] font-bold text-neutral-400 uppercase tracking-[0.2em]">Live Tooltip Spec</p>
                    <div className="bg-white/10 rounded-xl p-4 border border-white/10">
                       <p className="text-[9px] font-bold text-luxe-500 uppercase mb-1">Saturday, Oct 24</p>
                       <div className="flex justify-between items-center">
                          <span className="text-xs">New Sign-ups</span>
                          <span className="text-lg font-display font-extrabold text-white">+42</span>
                       </div>
                    </div>
                 </div>
              </div>
           </div>
        </DesignSection>

        {/* 10. Content Strategy */}
        {/* Fix: Used single quotes for description to prevent JSX parsing issues with internal double quotes */}
        <DesignSection id="content" title="Voice & Tone" icon={MessageSquare} description='The "MemberPlus+" writing style for trust and sophistication.'>
           <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div className="space-y-6">
                 <h4 className="text-xl font-display font-bold text-neutral-900">Tone Principles</h4>
                 <ul className="space-y-4">
                    <li className="p-5 bg-forest-50 rounded-2xl border border-forest-100">
                       <p className="text-xs font-bold text-forest-700 uppercase mb-1">I. Sophisticated efficiency</p>
                       <p className="text-xs text-forest-900">Use full words, avoid slang. Use active verbs. "Deploy Alert" vs "Send it".</p>
                    </li>
                    <li className="p-5 bg-neutral-50 rounded-2xl border border-neutral-100">
                       <p className="text-xs font-bold text-neutral-500 uppercase mb-1">II. Transparent Precision</p>
                       <p className="text-xs text-neutral-900">Be clear about data states. "Synchronizing 1,284 records" vs "Loading...".</p>
                    </li>
                 </ul>
              </div>
              <div className="space-y-6">
                 <h4 className="text-xl font-display font-bold text-neutral-900">Button Label Conventions</h4>
                 <div className="bg-white rounded-2xl border border-neutral-100 divide-y divide-neutral-100">
                    <div className="p-4 flex justify-between items-center"><span className="text-xs font-medium italic">"Click here to save"</span> <X size={14} className="text-rose-500" /></div>
                    <div className="p-4 flex justify-between items-center"><span className="text-xs font-bold">"Save Changes"</span> <CheckCircle2 size={14} className="text-emerald-500" /></div>
                    <div className="p-4 flex justify-between items-center"><span className="text-xs font-medium italic">"Get more details"</span> <X size={14} className="text-rose-500" /></div>
                    <div className="p-4 flex justify-between items-center"><span className="text-xs font-bold">"View Member Audit"</span> <CheckCircle2 size={14} className="text-emerald-500" /></div>
                 </div>
              </div>
           </div>
        </DesignSection>

        {/* Design System Footer */}
        <footer className="pt-24 border-t border-neutral-100 flex flex-col md:flex-row justify-between items-center gap-12 opacity-60">
           <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-forest-500 rounded-xl flex items-center justify-center text-white font-extrabold text-xl">M</div>
              <div>
                 <p className="text-sm font-bold text-neutral-900">MemberPlus+ Master Spec</p>
                 <p className="text-[10px] text-neutral-400 font-bold uppercase tracking-widest">© 2024 Royal County Golf Club Systems</p>
              </div>
           </div>
           <div className="flex items-center gap-8">
              <a href="#" className="flex items-center gap-2 text-xs font-bold text-neutral-400 hover:text-forest-500 transition-all"><HelpCircle size={16} /> FAQ</a>
              <a href="#" className="flex items-center gap-2 text-xs font-bold text-neutral-400 hover:text-forest-500 transition-all"><Info size={16} /> Guidelines</a>
              <a href="#" className="flex items-center gap-2 text-xs font-bold text-forest-600 hover:text-forest-800 transition-all uppercase tracking-widest"><ExternalLink size={16} /> Figma File</a>
           </div>
        </footer>
      </div>
    </div>
  );
};
