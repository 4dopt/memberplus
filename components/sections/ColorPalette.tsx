
import React from 'react';

const ColorBlock: React.FC<{ hex: string; name: string; label: string; light?: boolean }> = ({ hex, name, label, light }) => (
  <div className="flex flex-col gap-2">
    <div 
      className="h-32 w-full rounded-xl shadow-subtle border border-neutral-100 flex items-end p-4 transition-transform hover:scale-[1.02] cursor-pointer"
      style={{ backgroundColor: hex }}
    >
      <span className={`text-xs font-mono font-bold ${light ? 'text-neutral-900' : 'text-white'} opacity-80`}>
        {hex.toUpperCase()}
      </span>
    </div>
    <div>
      <h4 className="font-bold text-neutral-900 text-sm tracking-tight">{name}</h4>
      <p className="text-neutral-500 text-xs">{label}</p>
    </div>
  </div>
);

export const ColorPalette: React.FC = () => {
  return (
    <div className="space-y-16 animate-fadeIn">
      {/* Primary Section */}
      <section>
        <h3 className="text-xl font-display font-bold text-neutral-900 mb-6 border-b border-neutral-100 pb-2 tracking-tight">Primary & Secondary</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          <ColorBlock hex="#2D5016" name="Forest Green" label="Primary Action & Brand Identity" />
          <ColorBlock hex="#D4AF37" name="Luxe Gold" label="Accents & Premium Highlights" />
          <ColorBlock hex="#1B300D" name="Deep Moss" label="Dark Variations for Text/Background" />
        </div>
      </section>

      {/* Neutrals Section */}
      <section>
        <h3 className="text-xl font-display font-bold text-neutral-900 mb-6 border-b border-neutral-100 pb-2 tracking-tight">Neutral Tones</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
          <ColorBlock hex="#FDFDFD" name="Paper White" label="Main Page Background" light />
          <ColorBlock hex="#F3F4F6" name="Cloud Gray" label="Subtle Containers" light />
          <ColorBlock hex="#9CA3AF" name="Stone Gray" label="Secondary Labels" light />
          <ColorBlock hex="#374151" name="Charcoal" label="Body Text" />
          <ColorBlock hex="#111827" name="Rich Obsidian" label="Heading Text" />
        </div>
      </section>

      {/* Data Vis Section */}
      <section>
        <h3 className="text-xl font-display font-bold text-neutral-900 mb-6 border-b border-neutral-100 pb-2 tracking-tight">Data Visualization</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <ColorBlock hex="#3B82F6" name="Fairway Blue" label="Activity Trends" />
          <ColorBlock hex="#10B981" name="Growth Teal" label="Revenue Performance" />
          <ColorBlock hex="#F59E0B" name="Warm Amber" label="Alerts & Reminders" />
          <ColorBlock hex="#EF4444" name="Alert Red" label="Critical Membership Issues" />
        </div>
      </section>
    </div>
  );
};
