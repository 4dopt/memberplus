
import React from 'react';
import { Search, Info } from 'lucide-react';

export const InputShowcase: React.FC = () => {
  return (
    <div className="space-y-12 animate-fadeIn">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Standard Inputs */}
        <section className="space-y-8">
          <div>
            <label className="block text-sm font-bold text-neutral-700 mb-2">Member Full Name</label>
            <input 
              type="text" 
              placeholder="e.g. Robert Trent Jones"
              className="w-full bg-white border border-neutral-200 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-forest-500/20 focus:border-forest-500 transition-all text-neutral-900 placeholder:text-neutral-400"
            />
          </div>

          <div>
            <label className="block text-sm font-bold text-neutral-700 mb-2">Membership ID</label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400">#</span>
              <input 
                type="text" 
                placeholder="0000"
                className="w-full bg-white border border-neutral-200 rounded-lg pl-8 pr-4 py-3 outline-none focus:ring-2 focus:ring-forest-500/20 focus:border-forest-500 transition-all text-neutral-900 placeholder:text-neutral-400"
              />
            </div>
          </div>

          <div>
             <label className="block text-sm font-bold text-neutral-700 mb-2">Account Email</label>
             <input 
              type="email" 
              value="invalid.email@club"
              className="w-full bg-white border border-red-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-red-500/20 text-red-600"
            />
            <p className="mt-2 text-xs text-red-500 flex items-center gap-1 font-medium">
              <Info size={12} />
              Please enter a valid membership email address.
            </p>
          </div>
        </section>

        {/* Specialized Controls */}
        <section className="space-y-8">
           <div>
            <label className="block text-sm font-bold text-neutral-700 mb-2">Search Directory</label>
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400" size={18} />
              <input 
                type="text" 
                placeholder="Search by name, handicap, or status..."
                className="w-full bg-neutral-100 border-none rounded-lg pl-12 pr-4 py-3 outline-none focus:ring-2 focus:ring-forest-500/20 focus:bg-white transition-all text-neutral-900"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-bold text-neutral-700 mb-2">Membership Category</label>
            <select className="w-full bg-white border border-neutral-200 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-forest-500/20 focus:border-forest-500 transition-all text-neutral-900 appearance-none cursor-pointer">
              <option>Platinum Full Equity</option>
              <option>Executive Professional</option>
              <option>Social & Dining</option>
              <option>Junior Development</option>
            </select>
          </div>

          <div className="flex items-start gap-3 p-4 bg-forest-50 rounded-xl border border-forest-100">
            <input type="checkbox" className="mt-1 w-4 h-4 rounded text-forest-600 focus:ring-forest-500 border-neutral-300" defaultChecked />
            <div>
              <p className="text-sm font-bold text-forest-900">Auto-billing Enabled</p>
              <p className="text-xs text-forest-600">Dues will be automatically deducted on the 1st of each month.</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
