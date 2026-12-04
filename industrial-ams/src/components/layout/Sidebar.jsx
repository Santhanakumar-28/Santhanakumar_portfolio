import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import {
  LayoutDashboard, Package, Wrench, ClipboardList, AlertTriangle,
  Calendar, Settings, Users, BarChart3, TrendingDown, FileText,
  UserCog, Activity, ChevronLeft, Zap, Shield
} from 'lucide-react';

const NAV = [
  { label: 'Overview', items: [
    { to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { to: '/analytics', icon: Activity, label: 'Analytics' },
    { to: '/downtime', icon: TrendingDown, label: 'Downtime Analysis' },
  ]},
  { label: 'Assets', items: [
    { to: '/assets', icon: Package, label: 'Asset Management' },
    { to: '/breakdowns', icon: AlertTriangle, label: 'Breakdown Reports' },
  ]},
  { label: 'Maintenance', items: [
    { to: '/work-orders', icon: ClipboardList, label: 'Work Orders' },
    { to: '/preventive', icon: Calendar, label: 'Preventive PM' },
    { to: '/corrective', icon: Wrench, label: 'Corrective CM' },
    { to: '/history', icon: FileText, label: 'Maint. History' },
  ]},
  { label: 'Team', items: [
    { to: '/technicians', icon: UserCog, label: 'Technicians' },
    { to: '/users', icon: Users, label: 'User Management' },
  ]},
  { label: 'System', items: [
    { to: '/reports', icon: BarChart3, label: 'Reports' },
    { to: '/settings', icon: Settings, label: 'Settings' },
  ]},
];

export default function Sidebar() {
  const { sidebarOpen, setSidebarOpen, assets, liveKPI } = useApp();
  const location = useLocation();
  const navigate = useNavigate();
  const faultCount = assets.filter(a => a.status === 'fault').length;

  return (
    <aside
      className="relative flex-shrink-0 h-screen flex flex-col transition-all duration-300 ease-in-out"
      style={{
        width: sidebarOpen ? '240px' : '68px',
        background: 'rgba(9,9,11,0.85)',
        backdropFilter: 'blur(24px)',
        borderRight: '1px solid rgba(255,255,255,0.08)',
        zIndex: 50,
      }}
    >
      {/* Logo */}
      <div className="flex items-center gap-3 px-4 py-5 border-b" style={{ borderColor: 'rgba(255,255,255,0.07)' }}>
        <div className="flex-shrink-0 w-9 h-9 rounded-xl flex items-center justify-center glow-cyan"
          style={{ background: 'linear-gradient(135deg,#22D3EE,#3B82F6)' }}>
          <Zap size={18} color="#fff" />
        </div>
        {sidebarOpen && (
          <div className="overflow-hidden">
            <div className="text-sm font-bold text-white leading-tight whitespace-nowrap">IndustrialAMS</div>
            <div className="text-xs" style={{ color: 'rgba(255,255,255,0.4)' }}>Asset Management</div>
          </div>
        )}
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto py-3 px-2" style={{ scrollbarWidth: 'none' }}>
        {NAV.map(section => (
          <div key={section.label} className="mb-4">
            {sidebarOpen && (
              <div className="px-3 mb-1 text-xs font-semibold tracking-widest uppercase"
                style={{ color: 'rgba(255,255,255,0.25)' }}>
                {section.label}
              </div>
            )}
            {section.items.map(item => {
              const active = location.pathname === item.to ||
                (item.to !== '/' && location.pathname.startsWith(item.to));
              const showBadge = item.to === '/breakdowns' && faultCount > 0;
              return (
                <button
                  key={item.to}
                  onClick={() => navigate(item.to)}
                  className="w-full flex items-center gap-3 rounded-xl mb-0.5 transition-all duration-200 relative group"
                  style={{
                    padding: sidebarOpen ? '9px 12px' : '9px 0',
                    justifyContent: sidebarOpen ? 'flex-start' : 'center',
                    background: active ? 'rgba(34,211,238,0.1)' : 'transparent',
                    border: active ? '1px solid rgba(34,211,238,0.2)' : '1px solid transparent',
                    color: active ? '#22D3EE' : 'rgba(255,255,255,0.55)',
                  }}
                >
                  {active && (
                    <span className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-5 rounded-full"
                      style={{ background: 'linear-gradient(to bottom,#22D3EE,#3B82F6)' }} />
                  )}
                  <item.icon size={16} className="flex-shrink-0" style={{ color: active ? '#22D3EE' : undefined }} />
                  {sidebarOpen && (
                    <>
                      <span className="text-sm font-medium truncate flex-1 text-left">{item.label}</span>
                      {showBadge && (
                        <span className="text-xs px-1.5 py-0.5 rounded-full font-bold"
                          style={{ background: 'rgba(239,68,68,0.2)', color: '#F87171', border: '1px solid rgba(239,68,68,0.3)' }}>
                          {faultCount}
                        </span>
                      )}
                    </>
                  )}
                  {/* Tooltip when collapsed */}
                  {!sidebarOpen && (
                    <span className="absolute left-full ml-2 px-2 py-1 text-xs rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 pointer-events-none z-50 transition-opacity"
                      style={{ background: 'rgba(0,0,0,0.9)', border: '1px solid rgba(255,255,255,0.12)', color: '#fff' }}>
                      {item.label}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        ))}
      </nav>

      {/* Health Summary */}
      {sidebarOpen && (
        <div className="mx-2 mb-2 p-3 rounded-xl" style={{ background: 'rgba(16,185,129,0.08)', border: '1px solid rgba(16,185,129,0.2)' }}>
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold" style={{ color: 'rgba(255,255,255,0.5)' }}>SYSTEM HEALTH</span>
            <div className="flex items-center gap-1">
              <span className="status-dot running" />
              <span className="text-xs" style={{ color: '#34D399' }}>Live</span>
            </div>
          </div>
          <div className="flex justify-between text-xs">
            <span style={{ color: 'rgba(255,255,255,0.5)' }}>Health Score</span>
            <span className="font-bold" style={{ color: '#34D399' }}>{liveKPI.healthScore}%</span>
          </div>
          <div className="mt-2 h-1.5 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.08)' }}>
            <div className="h-full rounded-full transition-all duration-1000"
              style={{ width: `${liveKPI.healthScore}%`, background: 'linear-gradient(90deg,#10B981,#22D3EE)' }} />
          </div>
          {faultCount > 0 && (
            <div className="mt-2 text-xs flex items-center gap-1" style={{ color: '#F87171' }}>
              <AlertTriangle size={10} /> {faultCount} asset{faultCount > 1 ? 's' : ''} in fault
            </div>
          )}
        </div>
      )}

      {/* User */}
      <div className="border-t p-3 flex items-center gap-3" style={{ borderColor: 'rgba(255,255,255,0.07)' }}>
        <div className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold"
          style={{ background: 'linear-gradient(135deg,#8B5CF6,#3B82F6)', color: '#fff' }}>
          AM
        </div>
        {sidebarOpen && (
          <div className="flex-1 min-w-0">
            <div className="text-sm font-semibold text-white truncate">Admin Manager</div>
            <div className="flex items-center gap-1">
              <Shield size={9} style={{ color: '#8B5CF6' }} />
              <span className="text-xs" style={{ color: '#A78BFA' }}>Super Admin</span>
            </div>
          </div>
        )}
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="flex-shrink-0 w-6 h-6 rounded-lg flex items-center justify-center transition-all duration-200"
          style={{ background: 'rgba(255,255,255,0.06)', color: 'rgba(255,255,255,0.4)' }}
        >
          <ChevronLeft size={14} style={{ transform: sidebarOpen ? 'rotate(0)' : 'rotate(180deg)', transition: 'transform 0.3s' }} />
        </button>
      </div>
    </aside>
  );
}
