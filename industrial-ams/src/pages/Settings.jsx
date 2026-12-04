import { useState } from 'react';
import { Settings as SettingsIcon, Bell, Moon, Key, Shield, User, Save, CheckCircle } from 'lucide-react';

function Toggle({ on, onChange }) {
  return (
    <button onClick={()=>onChange(!on)}
      className="w-10 h-5 rounded-full relative transition-all duration-300 flex-shrink-0"
      style={{ background: on ? 'linear-gradient(90deg,#22D3EE,#3B82F6)' : 'rgba(255,255,255,0.12)' }}>
      <span className="absolute top-0.5 w-4 h-4 rounded-full bg-white shadow transition-all duration-300"
        style={{ left: on ? '22px' : '2px' }}/>
    </button>
  );
}

const TABS_S = [
  { id:'profile', icon:User, label:'Profile' },
  { id:'notifications', icon:Bell, label:'Notifications' },
  { id:'appearance', icon:Moon, label:'Appearance' },
  { id:'security', icon:Shield, label:'Security' },
];

const ACCENT_COLORS = [
  { name:'Cyan', color:'#22D3EE' },
  { name:'Blue', color:'#3B82F6' },
  { name:'Purple', color:'#8B5CF6' },
  { name:'Emerald', color:'#10B981' },
  { name:'Amber', color:'#F59E0B' },
  { name:'Rose', color:'#EF4444' },
];

export default function Settings() {
  const [tab, setTab] = useState('profile');
  const [notifs, setNotifs] = useState({ faultAlert:true, woCreated:true, pmReminder:true, weeklyReport:false, emailDigest:true, smsAlert:false });
  const [accent, setAccent] = useState('#22D3EE');
  const [saved, setSaved] = useState(false);

  const save = async () => {
    setSaved(true);
    setTimeout(()=>setSaved(false), 2000);
  };

  return (
    <div className="flex gap-5">
      {/* Side Tabs */}
      <div className="glass rounded-2xl p-3 flex flex-col gap-1 w-48 flex-shrink-0 h-fit">
        {TABS_S.map(t => (
          <button key={t.id} onClick={()=>setTab(t.id)}
            className="flex items-center gap-2 px-3 py-2.5 rounded-xl text-sm font-medium transition-all"
            style={{ background: tab===t.id?'rgba(34,211,238,0.1)':'transparent', color: tab===t.id?'#22D3EE':'rgba(255,255,255,0.5)', border: tab===t.id?'1px solid rgba(34,211,238,0.2)':'1px solid transparent' }}>
            <t.icon size={14}/>{t.label}
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="flex-1">
        {tab === 'profile' && (
          <div className="glass rounded-2xl p-6 flex flex-col gap-5">
            <h3 className="text-sm font-bold text-white">Profile Settings</h3>
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-xl font-black"
                style={{ background:'linear-gradient(135deg,#8B5CF6,#3B82F6)', color:'#fff' }}>AM</div>
              <div>
                <p className="text-sm font-bold text-white">Admin Manager</p>
                <p className="text-xs" style={{ color:'rgba(255,255,255,0.4)' }}>admin@industrialams.com</p>
                <button className="btn-glass px-3 py-1 text-xs mt-2">Change Avatar</button>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[['Full Name','Admin Manager'],['Email','admin@industrialams.com'],['Phone','+91 98765 43210'],['Department','Operations']].map(([l,v]) => (
                <div key={l}>
                  <label className="text-xs text-gray-400 block mb-1">{l}</label>
                  <input defaultValue={v} className="glass-input w-full px-3 py-2 text-sm" style={{ color:'#fff' }}/>
                </div>
              ))}
            </div>
            <button onClick={save} className="btn-primary px-5 py-2.5 text-sm font-bold flex items-center gap-2 w-fit">
              {saved ? <><CheckCircle size={14}/>Saved!</> : <><Save size={14}/>Save Changes</>}
            </button>
          </div>
        )}

        {tab === 'notifications' && (
          <div className="glass rounded-2xl p-6 flex flex-col gap-4">
            <h3 className="text-sm font-bold text-white">Notification Preferences</h3>
            {[
              { key:'faultAlert',    label:'Asset Fault Alerts',      desc:'Get notified when an asset enters fault state' },
              { key:'woCreated',     label:'Work Order Created',       desc:'Notification when a new work order is created' },
              { key:'pmReminder',    label:'PM Reminders',             desc:'Reminder before scheduled maintenance tasks' },
              { key:'weeklyReport',  label:'Weekly Report Email',      desc:'Auto-generated weekly performance report' },
              { key:'emailDigest',   label:'Daily Email Digest',       desc:'Summary of all activities for the day' },
              { key:'smsAlert',      label:'SMS Critical Alerts',      desc:'SMS for critical asset faults only' },
            ].map(n => (
              <div key={n.key} className="flex items-center justify-between py-3 border-b" style={{ borderColor:'rgba(255,255,255,0.06)' }}>
                <div>
                  <p className="text-sm font-semibold text-white">{n.label}</p>
                  <p className="text-xs mt-0.5" style={{ color:'rgba(255,255,255,0.4)' }}>{n.desc}</p>
                </div>
                <Toggle on={notifs[n.key]} onChange={v=>setNotifs({...notifs,[n.key]:v})}/>
              </div>
            ))}
          </div>
        )}

        {tab === 'appearance' && (
          <div className="glass rounded-2xl p-6 flex flex-col gap-5">
            <h3 className="text-sm font-bold text-white">Appearance</h3>
            <div>
              <p className="text-sm font-semibold text-white mb-3">Accent Color</p>
              <div className="flex flex-wrap gap-3">
                {ACCENT_COLORS.map(c => (
                  <button key={c.name} onClick={()=>setAccent(c.color)}
                    className="w-10 h-10 rounded-xl transition-all hover:scale-110 relative"
                    style={{ background: c.color, boxShadow: accent===c.color?`0 0 16px ${c.color}55`:undefined }}>
                    {accent === c.color && (
                      <CheckCircle size={14} color="#fff" style={{ position:'absolute', top:'50%', left:'50%', transform:'translate(-50%,-50%)' }}/>
                    )}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <p className="text-sm font-semibold text-white mb-3">Display Options</p>
              {[
                { label:'Compact Mode', desc:'Reduce spacing for more content per screen' },
                { label:'Show Animations', desc:'Enable micro-animations and transitions' },
                { label:'High Contrast', desc:'Increase border and text contrast' },
              ].map((o,i) => (
                <div key={o.label} className="flex items-center justify-between py-3 border-b" style={{ borderColor:'rgba(255,255,255,0.06)' }}>
                  <div>
                    <p className="text-sm font-semibold text-white">{o.label}</p>
                    <p className="text-xs" style={{ color:'rgba(255,255,255,0.4)' }}>{o.desc}</p>
                  </div>
                  <Toggle on={i===1} onChange={()=>{}}/>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === 'security' && (
          <div className="glass rounded-2xl p-6 flex flex-col gap-5">
            <h3 className="text-sm font-bold text-white">Security Settings</h3>
            <div className="flex flex-col gap-3">
              <div>
                <label className="text-xs text-gray-400 block mb-1">Current Password</label>
                <input type="password" placeholder="••••••••" className="glass-input w-full px-3 py-2 text-sm" style={{ color:'#fff' }}/>
              </div>
              <div>
                <label className="text-xs text-gray-400 block mb-1">New Password</label>
                <input type="password" placeholder="••••••••" className="glass-input w-full px-3 py-2 text-sm" style={{ color:'#fff' }}/>
              </div>
              <div>
                <label className="text-xs text-gray-400 block mb-1">Confirm Password</label>
                <input type="password" placeholder="••••••••" className="glass-input w-full px-3 py-2 text-sm" style={{ color:'#fff' }}/>
              </div>
            </div>
            <div className="border-t pt-4" style={{ borderColor:'rgba(255,255,255,0.08)' }}>
              <p className="text-sm font-semibold text-white mb-3">API Key</p>
              <div className="flex gap-2">
                <input readOnly value="ams_live_sk_••••••••••••••••••••••••" className="glass-input flex-1 px-3 py-2 text-xs font-mono" style={{ color:'rgba(255,255,255,0.5)' }}/>
                <button className="btn-glass px-3 py-2 text-xs">Copy</button>
                <button className="btn-glass px-3 py-2 text-xs" style={{ color:'#F87171' }}>Regenerate</button>
              </div>
            </div>
            <button onClick={save} className="btn-primary px-5 py-2.5 text-sm font-bold flex items-center gap-2 w-fit">
              {saved ? <><CheckCircle size={14}/>Saved!</> : <><Shield size={14}/>Update Security</>}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
