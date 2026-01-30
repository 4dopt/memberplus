
import React from 'react';

const TypeRow: React.FC<{ tag: string; label: string; className: string; specs: string }> = ({ tag, label, className, specs }) => (
  <div className="grid grid-cols-1 md:grid-cols-4 items-baseline py-8 border-b border-neutral-100 gap-4">
    <div className="text-neutral-400 text-xs font-mono uppercase tracking-widest">{tag}</div>
    <div className="md:col-span-2">
      <div className={className}>{label}</div>
    </div>
    <div className="text-right">
      <span className="text-[10px] text-luxe-700 font-bold bg-luxe-100 px-2 py-1 rounded uppercase tracking-wider whitespace-nowrap">{specs}</span>
    </div>
  </div>
);

export const TypographyScale: React.FC = () => {
  return (
    <div className="animate-fadeIn">
      <div className="bg-forest-50 p-8 rounded-2xl mb-12 border border-forest-100">
        <h3 className="font-display font-bold text-xl text-forest-900 mb-4">The Premium Pairing</h3>
        <div className="flex flex-col md:flex-row gap-8">
          <div className="flex-1">
            <span className="text-[10px] uppercase font-bold text-forest-600 tracking-widest block mb-2">Display & Headings</span>
            <p className="font-display text-3xl font-extrabold text-neutral-900">Plus Jakarta Sans</p>
            <p className="text-neutral-500 text-sm mt-2 leading-relaxed">
              A modern geometric sans with high-impact character. Replaces traditional serifs to convey contemporary luxury and digital precision.
            </p>
          </div>
          <div className="flex-1">
            <span className="text-[10px] uppercase font-bold text-forest-600 tracking-widest block mb-2">Body & UI Elements</span>
            <p className="font-sans text-3xl font-medium text-neutral-900">Manrope</p>
            <p className="text-neutral-500 text-sm mt-2 leading-relaxed">
              A clean, functional typeface that balances the bold energy of Jakarta Sans. Optimized for readability in high-density SaaS environments.
            </p>
          </div>
        </div>
      </div>

      <div className="space-y-2">
        <TypeRow 
          tag="h1" 
          label="The Quintessential Golf Club Experience" 
          className="font-display text-5xl font-extrabold text-neutral-900 tracking-tight" 
          specs="48px / Extrabold / Plus Jakarta"
        />
        <TypeRow 
          tag="h2" 
          label="Elevate Your Membership Standards" 
          className="font-display text-4xl font-bold text-neutral-900 tracking-tight" 
          specs="36px / Bold / Plus Jakarta"
        />
        <TypeRow 
          tag="h3" 
          label="Member Management Dashboard" 
          className="font-display text-2xl font-bold text-neutral-900 tracking-tight" 
          specs="24px / Bold / Plus Jakarta"
        />
        <TypeRow 
          tag="body-lg" 
          label="MemberPlus+ provides a comprehensive end-to-end solution for modern golf club management, combining traditional values with digital excellence." 
          className="font-sans text-lg text-neutral-600 leading-relaxed font-medium" 
          specs="18px / Medium / Manrope"
        />
        <TypeRow 
          tag="body-md" 
          label="Easily track guest rounds, membership dues, and event schedules from any device. Our platform ensures that every touchpoint with your members is polished and professional." 
          className="font-sans text-base text-neutral-500 leading-relaxed" 
          specs="16px / Regular / Manrope"
        />
        <TypeRow 
          tag="caption" 
          label="Last synchronized: Today at 09:41 AM (GMT+0)" 
          className="font-sans text-xs font-bold text-neutral-400 uppercase tracking-[0.15em]" 
          specs="12px / Bold / Manrope"
        />
      </div>
    </div>
  );
};
