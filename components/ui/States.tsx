
import React from 'react';
import { 
  AlertCircle, 
  CheckCircle2, 
  Search, 
  Users, 
  Bell, 
  BarChart3, 
  RefreshCcw,
  X,
  Plus
} from 'lucide-react';

// --- Loading Skeletons ---

export const MetricSkeleton = () => (
  <div className="bg-white p-6 rounded-2xl border border-neutral-100 shadow-subtle flex flex-col h-full animate-pulse" aria-hidden="true">
    <div className="flex justify-between items-start mb-4">
      <div className="w-12 h-12 bg-neutral-100 rounded-xl"></div>
      <div className="w-10 h-5 bg-neutral-50 rounded-full"></div>
    </div>
    <div className="flex-1 space-y-3">
      <div className="w-24 h-10 bg-neutral-100 rounded-lg"></div>
      <div className="w-32 h-3 bg-neutral-100 rounded-full"></div>
      <div className="w-20 h-2 bg-neutral-50 rounded-full"></div>
    </div>
  </div>
);

export const TableSkeleton = ({ rows = 5 }) => (
  <div className="bg-white rounded-2xl border border-neutral-100 shadow-subtle overflow-hidden" aria-hidden="true">
    <div className="p-6 border-b border-neutral-100 flex gap-4">
      <div className="w-24 h-4 bg-neutral-100 rounded"></div>
      <div className="w-24 h-4 bg-neutral-100 rounded"></div>
    </div>
    <div className="divide-y divide-neutral-50">
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="p-6 flex items-center justify-between animate-pulse">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-neutral-100"></div>
            <div className="space-y-2">
              <div className="w-32 h-3 bg-neutral-100 rounded"></div>
              <div className="w-24 h-2 bg-neutral-50 rounded"></div>
            </div>
          </div>
          <div className="w-24 h-3 bg-neutral-100 rounded"></div>
          <div className="w-16 h-4 bg-neutral-50 rounded-full"></div>
        </div>
      ))}
    </div>
  </div>
);

// --- Empty States ---

export const EmptyState = ({ 
  icon: Icon, 
  title, 
  description, 
  actionLabel, 
  onAction 
}: { 
  icon: any; 
  title: string; 
  description: string; 
  actionLabel?: string; 
  onAction?: () => void;
}) => (
  <div className="flex flex-col items-center justify-center py-20 px-6 text-center animate-fadeIn" role="status" aria-labelledby="empty-state-title">
    <div className="w-24 h-24 bg-neutral-50 rounded-full flex items-center justify-center text-neutral-300 mb-6">
      <Icon size={48} strokeWidth={1.5} aria-hidden="true" />
    </div>
    <h3 id="empty-state-title" className="font-display font-bold text-xl text-neutral-900 tracking-tight mb-2">{title}</h3>
    <p className="text-sm text-neutral-500 max-w-sm mb-8 leading-relaxed font-medium">{description}</p>
    {actionLabel && (
      <button 
        onClick={onAction}
        className="px-6 py-3 bg-forest-500 text-white rounded-xl font-bold text-sm shadow-medium hover:bg-forest-600 transition-all active:scale-95 flex items-center gap-2"
      >
        <Plus size={18} aria-hidden="true" />
        {actionLabel}
      </button>
    )}
  </div>
);

// --- Feedback Components ---

export const Toast = ({ 
  message, 
  type = 'success', 
  onClose 
}: { 
  message: string; 
  type?: 'success' | 'error'; 
  onClose: () => void;
}) => (
  <div 
    className="fixed top-8 left-1/2 -translate-x-1/2 z-[200] animate-slideUp"
    role="alert"
    aria-live="assertive"
  >
    <div className={`
      flex items-center gap-3 px-6 py-3 rounded-full shadow-prominent border min-w-[300px]
      ${type === 'success' ? 'bg-emerald-500 text-white border-emerald-400' : 'bg-rose-500 text-white border-rose-400'}
    `}>
      {type === 'success' ? <CheckCircle2 size={18} aria-hidden="true" /> : <AlertCircle size={18} aria-hidden="true" />}
      <p className="text-sm font-bold flex-1">{message}</p>
      <button 
        onClick={onClose} 
        className="hover:opacity-70 transition-opacity"
        aria-label="Dismiss notification"
      >
        <X size={16} />
      </button>
    </div>
  </div>
);

export const ConfirmationModal = ({ 
  isOpen, 
  onClose, 
  onConfirm, 
  title, 
  description, 
  confirmLabel = 'Confirm', 
  isDestructive = false 
}: { 
  isOpen: boolean; 
  onClose: () => void; 
  onConfirm: () => void; 
  title: string; 
  description: string; 
  confirmLabel?: string; 
  isDestructive?: boolean;
}) => {
  if (!isOpen) return null;
  return (
    <div 
      className="fixed inset-0 z-[300] flex items-center justify-center p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      aria-describedby="modal-desc"
    >
      <div className="absolute inset-0 bg-neutral-900/60 backdrop-blur-sm animate-fadeIn" onClick={onClose}></div>
      <div className="relative bg-white rounded-[2rem] p-10 max-w-md w-full shadow-prominent animate-scaleUp text-center">
        <div className={`w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 ${isDestructive ? 'bg-rose-50 text-rose-500' : 'bg-forest-50 text-forest-500'}`}>
          {isDestructive ? <AlertCircle size={32} aria-hidden="true" /> : <CheckCircle2 size={32} aria-hidden="true" />}
        </div>
        <h3 id="modal-title" className="text-2xl font-display font-extrabold text-neutral-900 mb-2">{title}</h3>
        <p id="modal-desc" className="text-sm text-neutral-500 mb-8 leading-relaxed">{description}</p>
        <div className="flex gap-4">
          <button 
            onClick={onClose}
            className="flex-1 py-4 bg-neutral-100 text-neutral-700 rounded-2xl font-bold uppercase tracking-widest hover:bg-neutral-200 transition-all"
          >
            Cancel
          </button>
          <button 
            onClick={() => { onConfirm(); onClose(); }}
            className={`flex-1 py-4 text-white rounded-2xl font-bold uppercase tracking-widest shadow-medium transition-all active:scale-95 ${isDestructive ? 'bg-rose-500 hover:bg-rose-600' : 'bg-forest-500 hover:bg-forest-600'}`}
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
};
