
import React from 'react';
import { Users, CreditCard, Calendar, TrendingUp } from 'lucide-react';

const StatCard: React.FC<{ title: string; value: string; trend: string; icon: React.ReactNode }> = ({ title, value, trend, icon }) => (
  <div className="bg-white p-6 rounded-xl border border-neutral-100 shadow-subtle hover:shadow-medium transition-shadow duration-300">
    <div className="flex justify-between items-start mb-4">
      <div className="p-3 bg-forest-50 rounded-lg text-forest-600">
        {icon}
      </div>
      <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded">
        {trend}
      </span>
    </div>
    <h4 className="text-neutral-500 text-xs font-bold uppercase tracking-widest mb-1">{title}</h4>
    <p className="text-2xl font-display font-extrabold text-neutral-900 tracking-tight">{value}</p>
  </div>
);

export const CardShowcase: React.FC = () => {
  return (
    <div className="space-y-12 animate-fadeIn">
      {/* Elevation Levels */}
      <section>
        <h3 className="text-xl font-display font-bold text-neutral-900 mb-8 tracking-tight">Shadow Elevation System</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-xl border border-neutral-100 shadow-subtle">
            <span className="text-[10px] font-bold text-neutral-400 mb-2 block uppercase tracking-widest">Level 1: Subtle</span>
            <p className="text-sm text-neutral-600 leading-relaxed">Used for low-importance items like static list cards.</p>
          </div>
          <div className="bg-white p-8 rounded-xl border border-neutral-50 shadow-medium">
            <span className="text-[10px] font-bold text-neutral-400 mb-2 block uppercase tracking-widest">Level 2: Medium</span>
            <p className="text-sm text-neutral-600 leading-relaxed">Standard for dashboards, hovering states, and primary containers.</p>
          </div>
          <div className="bg-white p-8 rounded-xl shadow-prominent">
            <span className="text-[10px] font-bold text-neutral-400 mb-2 block uppercase tracking-widest">Level 3: Prominent</span>
            <p className="text-sm text-neutral-600 leading-relaxed">Reserved for modals, dropdowns, and high-impact calls to action.</p>
          </div>
        </div>
      </section>

      {/* Practical Examples */}
      <section>
        <h3 className="text-xl font-display font-bold text-neutral-900 mb-8 tracking-tight">Practical Components</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard title="Active Members" value="1,284" trend="+12.5%" icon={<Users size={24} />} />
          <StatCard title="Monthly Revenue" value="$42,500" trend="+4.2%" icon={<CreditCard size={24} />} />
          <StatCard title="Tee Bookings" value="342" trend="+18.1%" icon={<Calendar size={24} />} />
          <StatCard title="Pro Shop Sales" value="$8,920" trend="-2.4%" icon={<TrendingUp size={24} />} />
        </div>

        <div className="bg-white rounded-2xl border border-neutral-100 shadow-medium overflow-hidden">
          <div className="p-6 border-b border-neutral-100 flex items-center justify-between bg-neutral-50/30">
            <div>
              <h4 className="font-display font-bold text-lg text-neutral-900 tracking-tight">Recent Club Activity</h4>
              <p className="text-xs text-neutral-500 font-semibold uppercase tracking-wider">Real-time updates across the facility</p>
            </div>
            <button className="text-xs font-bold text-forest-600 uppercase tracking-widest hover:underline">View All</button>
          </div>
          <div className="divide-y divide-neutral-100">
            {[1, 2, 3].map((i) => (
              <div key={i} className="p-6 flex items-center gap-4 hover:bg-neutral-50 transition-colors cursor-pointer">
                <div className="w-10 h-10 rounded-full bg-luxe-100 flex items-center justify-center text-luxe-700">
                  <span className="font-bold text-sm">JD</span>
                </div>
                <div className="flex-1">
                  <p className="text-sm font-bold text-neutral-900">Jameson Duffey checked in for a round</p>
                  <p className="text-xs text-neutral-400 font-medium">Premium Member • 12 mins ago</p>
                </div>
                <div className="text-right">
                   <span className="text-[10px] font-bold text-neutral-500 bg-neutral-100 px-2 py-1 rounded uppercase tracking-wider">Tee Time A14</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
