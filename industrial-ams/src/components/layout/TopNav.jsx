import { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Bell, Search, RefreshCw, Wifi } from 'lucide-react';
import { useApp } from '../../context/AppContext';

const PAGE_TITLES = {
  '/dashboard': { title: 'Dashboard', sub: 'Live plant overview' },
  '/assets': { title: 'Asset Management', sub: 'All industrial equipment' },
  '/work-orders': { title: 'Work Orders', sub: 'Tasks & assignments' },
  '/breakdowns': { title: 'Breakdown Reports', sub: 'Fault tracking & resolution' },
  '/preventive': { title: 'Preventive Maintenance', sub: 'Scheduled PM tasks' },
  '/corrective': { title: 'Corrective Maintenance', sub: 'Reactive repair workflows' },
  '/history': { title: 'Maintenance History', sub: 'Complete service timeline' },
  '/technicians': { title: 'Technicians', sub: 'Team & assignments' },
  '/analytics': { title: 'Analytics', sub: 'Performance & OEE metrics' },
  '/downtime': { title: 'Downtime Analysis', sub: 'Loss quantification' },
  '/reports': { title: 'Reports', sub: 'Export & documentation' },
  '/users': { title: 'User Management', sub: 'Access & roles' },
  '/settings': { title: 'Settings', sub: 'System configuration' },
};

export default function TopNav() {
  const location = useLocation();
  const { assets, liveKPI } = useApp();
  const [search, setSearch] = useState('');
  const [pulse, setPulse] = useState(false);

  const faultAssets = assets.filter(a => a.status === 'fault');
  const page = PAGE_TITLES[location.pathname] || { title: 'IndustrialAMS', sub: '' };
  const now = new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', second: '2-digit' });

  return (
    <header className="flex-shrink-0 flex items-center gap-4 px-6 py-3 border-b"
      style={{
        background: 'rgba(9,9,11,0.75)',
        backdropFilter: 'blur(20px)',
        borderColor: 'rgba(255,255,255,0.07)',
        position: 'sticky', top: 0, zIndex: 40,
      }}>

      {/* Page Title */}
      <div className="flex-1 min-w-0">
        <h1 className="text-base font-bold text-white leading-tight truncate">{page.title}</h1>
        <p className="text-xs" style={{ color: 'rgba(255,255,255,0.35)' }}>{page.sub}</p>
      </div>

      {/* Search */}
      <div className="relative hidden md:block">
        <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: 'rgba(255,255,255,0.3)' }} />
        <input
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Search assets, orders…"
          className="glass-input pl-8 pr-3 py-2 text-sm w-52"
          style={{ color: '#fff' }}
        />
      </div>

      {/* Live indicator */}
      <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl"
        style={{ background: 'rgba(16,185,129,0.08)', border: '1px solid rgba(16,185,129,0.2)' }}>
        <div className="live-ring">
          <Wifi size={11} style={{ color: '#10B981' }} />
        </div>
        <span className="text-xs font-semibold" style={{ color: '#34D399' }}>LIVE</span>
        <span className="text-xs font-mono" style={{ color: 'rgba(255,255,255,0.4)' }}>{liveKPI.activeMachines}/{liveKPI.totalAssets}</span>
      </div>

      {/* Fault Alert */}
      {faultAssets.length > 0 && (
        <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl animate-pulse"
          style={{ background: 'rgba(239,68,68,0.12)', border: '1px solid rgba(239,68,68,0.3)' }}>
          <span className="status-dot fault" />
          <span className="text-xs font-bold" style={{ color: '#F87171' }}>{faultAssets.length} FAULT</span>
        </div>
      )}

      {/* Notifications */}
      <button className="relative w-8 h-8 flex items-center justify-center rounded-xl transition-all hover:scale-105"
        style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)', color: 'rgba(255,255,255,0.7)' }}>
        <Bell size={15} />
        {faultAssets.length > 0 && (
          <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full text-xs font-bold flex items-center justify-center"
            style={{ background: '#EF4444', color: '#fff', fontSize: '9px' }}>
            {faultAssets.length}
          </span>
        )}
      </button>
    </header>
  );
}
