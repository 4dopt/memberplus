
import React from 'react';
import { ArrowRight, Plus, Download, Mail } from 'lucide-react';

export const ButtonShowcase: React.FC = () => {
  return (
    <div className="space-y-12 animate-fadeIn">
      {/* Primary Variants */}
      <section>
        <h3 className="text-xl font-display font-bold text-neutral-900 mb-8 flex items-center gap-3 tracking-tight">
          <span className="w-1.5 h-6 bg-forest-500 rounded-full"></span>
          Primary Action Buttons
        </h3>
        <div className="flex flex-wrap items-center gap-6">
          <button className="bg-forest-500 hover:bg-forest-600 active:scale-95 text-white px-8 py-3.5 rounded-lg font-bold shadow-medium transition-all duration-200 flex items-center gap-2">
            Create Member
            <Plus size={18} />
          </button>
          
          <button className="bg-forest-500 hover:bg-forest-600 text-white px-8 py-3.5 rounded-lg font-bold shadow-medium transition-all duration-200 flex items-center gap-2">
            Proceed to Payment
            <ArrowRight size={18} />
          </button>

          <button disabled className="bg-forest-200 text-white px-8 py-3.5 rounded-lg font-bold cursor-not-allowed flex items-center gap-2">
            Saving Changes...
          </button>
        </div>
      </section>

      {/* Secondary Variants */}
      <section>
        <h3 className="text-xl font-display font-bold text-neutral-900 mb-8 flex items-center gap-3 tracking-tight">
          <span className="w-1.5 h-6 bg-luxe-500 rounded-full"></span>
          Secondary & Accent Buttons
        </h3>
        <div className="flex flex-wrap items-center gap-6">
          <button className="bg-white border-2 border-luxe-500 text-luxe-600 hover:bg-luxe-50 px-8 py-3 rounded-lg font-bold transition-all duration-200">
            View Statement
          </button>
          
          <button className="bg-luxe-500 hover:bg-luxe-600 text-white px-8 py-3.5 rounded-lg font-bold shadow-subtle transition-all duration-200 flex items-center gap-2">
            Upgrade Tier
            <Plus size={18} />
          </button>

          <button className="text-neutral-600 hover:text-forest-600 bg-neutral-100 hover:bg-forest-50 px-6 py-3 rounded-lg font-bold transition-all duration-200 flex items-center gap-2">
            <Download size={18} />
            Export CSV
          </button>
        </div>
      </section>

      {/* Ghost / Tertiary */}
      <section>
        <h3 className="text-xl font-display font-bold text-neutral-900 mb-8 flex items-center gap-3 tracking-tight">
          <span className="w-1.5 h-6 bg-neutral-300 rounded-full"></span>
          Tertiary Actions
        </h3>
        <div className="flex flex-wrap items-center gap-8">
          <button className="text-neutral-500 hover:text-neutral-900 font-bold flex items-center gap-2 transition-colors">
            Cancel Operation
          </button>

          <button className="text-forest-600 hover:text-forest-700 font-bold border-b-2 border-forest-100 hover:border-forest-500 pb-0.5 transition-all">
            Manage Tee Times
          </button>

          <button className="w-12 h-12 flex items-center justify-center rounded-full bg-white border border-neutral-200 text-neutral-500 hover:bg-neutral-50 hover:text-neutral-900 transition-all shadow-subtle">
            <Mail size={20} />
          </button>
        </div>
      </section>
    </div>
  );
};
