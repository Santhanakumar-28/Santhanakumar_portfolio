import { useState } from 'react';
import { Zap, Eye, EyeOff, ArrowRight, Lock, Mail, Factory } from 'lucide-react';

export default function Login({ onLogin }) {
  const [email, setEmail] = useState('admin@industrialams.com');
  const [password, setPassword] = useState('••••••••');
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    await new Promise(r => setTimeout(r, 1400));
    if (email && password) {
      onLogin();
    } else {
      setError('Please enter credentials');
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex overflow-hidden" style={{ background: '#09090B' }}>
      {/* Aurora bg */}
      <div className="aurora-bg"><div className="aurora-orb-2"/><div className="aurora-orb-3"/></div>

      {/* Left Panel */}
      <div className="hidden lg:flex flex-col justify-between flex-1 p-12 relative z-10">
        {/* Grid overlay */}
        <div className="absolute inset-0 opacity-5" style={{
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.3) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.3) 1px,transparent 1px)',
          backgroundSize: '40px 40px',
        }}/>
        {/* Logo */}
        <div className="flex items-center gap-3 relative">
          <div className="w-10 h-10 rounded-2xl flex items-center justify-center glow-cyan"
            style={{ background: 'linear-gradient(135deg,#22D3EE,#3B82F6)' }}>
            <Zap size={20} color="#fff" />
          </div>
          <div>
            <div className="font-bold text-white text-lg leading-tight">IndustrialAMS</div>
            <div className="text-xs" style={{ color: 'rgba(255,255,255,0.4)' }}>Asset Management System</div>
          </div>
        </div>

        {/* Hero content */}
        <div className="relative">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full mb-6"
            style={{ background: 'rgba(34,211,238,0.1)', border: '1px solid rgba(34,211,238,0.2)' }}>
            <span className="status-dot running" />
            <span className="text-xs font-semibold" style={{ color: '#22D3EE' }}>Enterprise Grade Platform</span>
          </div>
          <h2 className="text-5xl font-black text-white leading-tight mb-4">
            Intelligent<br />
            <span className="gradient-text-cyan-blue">Asset Control</span><br />
            Center
          </h2>
          <p className="text-base leading-relaxed mb-8" style={{ color: 'rgba(255,255,255,0.5)', maxWidth: 400 }}>
            Real-time monitoring, predictive maintenance, and complete lifecycle management for your industrial assets.
          </p>
          {/* Stats */}
          <div className="grid grid-cols-3 gap-4">
            {[
              { v:'15+', l:'Assets Monitored' },
              { v:'99.1%', l:'Uptime Achieved' },
              { v:'₹12.4L', l:'Cost Saved' },
            ].map(s => (
              <div key={s.l} className="glass rounded-2xl p-4">
                <div className="text-2xl font-black gradient-text-cyan-blue mb-1">{s.v}</div>
                <div className="text-xs" style={{ color: 'rgba(255,255,255,0.4)' }}>{s.l}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center gap-2 relative">
          <Factory size={14} style={{ color: 'rgba(255,255,255,0.3)' }} />
          <span className="text-xs" style={{ color: 'rgba(255,255,255,0.3)' }}>
            Trusted by leading manufacturers · Hyundai · Tata Steel · Mahindra
          </span>
        </div>
      </div>

      {/* Right Panel – Login Form */}
      <div className="flex flex-col items-center justify-center flex-1 lg:max-w-md p-8 relative z-10">
        <div className="glass-strong w-full max-w-sm p-8 rounded-3xl">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="w-12 h-12 rounded-2xl flex items-center justify-center mx-auto mb-4 glow-purple"
              style={{ background: 'linear-gradient(135deg,#8B5CF6,#3B82F6)' }}>
              <Lock size={22} color="#fff" />
            </div>
            <h1 className="text-2xl font-black text-white mb-1">Welcome Back</h1>
            <p className="text-sm" style={{ color: 'rgba(255,255,255,0.4)' }}>Sign in to your workspace</p>
          </div>

          <form onSubmit={handleLogin} className="flex flex-col gap-4">
            {/* Email */}
            <div>
              <label className="text-xs font-semibold mb-1.5 block" style={{ color: 'rgba(255,255,255,0.5)' }}>Email Address</label>
              <div className="relative">
                <Mail size={14} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: 'rgba(255,255,255,0.3)' }} />
                <input
                  type="email" value={email}
                  onChange={e => setEmail(e.target.value)}
                  className="glass-input w-full pl-9 pr-3 py-3 text-sm"
                  style={{ color: '#fff' }}
                  placeholder="you@company.com"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="text-xs font-semibold mb-1.5 block" style={{ color: 'rgba(255,255,255,0.5)' }}>Password</label>
              <div className="relative">
                <Lock size={14} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: 'rgba(255,255,255,0.3)' }} />
                <input
                  type={showPass ? 'text' : 'password'}
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  className="glass-input w-full pl-9 pr-10 py-3 text-sm"
                  style={{ color: '#fff' }}
                  placeholder="••••••••"
                />
                <button type="button" onClick={() => setShowPass(!showPass)}
                  className="absolute right-3 top-1/2 -translate-y-1/2" style={{ color: 'rgba(255,255,255,0.3)' }}>
                  {showPass ? <EyeOff size={14}/> : <Eye size={14}/>}
                </button>
              </div>
            </div>

            {error && <p className="text-xs text-center" style={{ color: '#F87171' }}>{error}</p>}

            {/* Submit */}
            <button type="submit" disabled={loading}
              className="btn-primary w-full py-3 text-sm font-bold flex items-center justify-center gap-2 mt-2"
              style={{ opacity: loading ? 0.7 : 1 }}>
              {loading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Authenticating…
                </>
              ) : (
                <>Sign In <ArrowRight size={15} /></>
              )}
            </button>
          </form>

          <div className="mt-6 pt-5 border-t text-center" style={{ borderColor: 'rgba(255,255,255,0.08)' }}>
            <p className="text-xs" style={{ color: 'rgba(255,255,255,0.3)' }}>
              Demo: any email & password · Click Sign In
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
