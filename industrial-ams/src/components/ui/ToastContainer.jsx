import { useApp } from '../../context/AppContext';
import { X, CheckCircle, AlertTriangle, Info, Zap } from 'lucide-react';

const ICONS = {
  success: <CheckCircle size={15} style={{ color: '#10B981' }} />,
  fault: <AlertTriangle size={15} style={{ color: '#EF4444' }} />,
  info: <Info size={15} style={{ color: '#3B82F6' }} />,
  warning: <Zap size={15} style={{ color: '#F59E0B' }} />,
};
const COLORS = {
  success: { bg: 'rgba(16,185,129,0.1)', border: 'rgba(16,185,129,0.25)' },
  fault: { bg: 'rgba(239,68,68,0.1)', border: 'rgba(239,68,68,0.25)' },
  info: { bg: 'rgba(59,130,246,0.1)', border: 'rgba(59,130,246,0.25)' },
  warning: { bg: 'rgba(245,158,11,0.1)', border: 'rgba(245,158,11,0.25)' },
};

export default function ToastContainer() {
  const { toasts, dismissToast } = useApp();

  return (
    <div className="fixed top-5 right-5 z-50 flex flex-col gap-2" style={{ maxWidth: 360 }}>
      {toasts.map(toast => {
        const c = COLORS[toast.type] || COLORS.info;
        return (
          <div key={toast.id}
            className="flex items-start gap-3 px-4 py-3 rounded-2xl shadow-2xl"
            style={{
              background: c.bg,
              border: `1px solid ${c.border}`,
              backdropFilter: 'blur(20px)',
              animation: 'slideInRight 0.3s ease',
            }}>
            <span className="mt-0.5">{ICONS[toast.type] || ICONS.info}</span>
            <p className="flex-1 text-sm leading-snug" style={{ color: 'rgba(255,255,255,0.9)' }}>{toast.message}</p>
            <button onClick={() => dismissToast(toast.id)} style={{ color: 'rgba(255,255,255,0.4)' }}>
              <X size={13} />
            </button>
          </div>
        );
      })}
      <style>{`
        @keyframes slideInRight {
          from { transform: translateX(100%); opacity: 0; }
          to   { transform: translateX(0);    opacity: 1; }
        }
      `}</style>
    </div>
  );
}
