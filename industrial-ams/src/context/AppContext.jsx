import { createContext, useContext, useState, useEffect, useCallback, useRef } from 'react';

// ─── Initial Asset Data ───────────────────────────────────────────
const INITIAL_ASSETS = [
  { id:'A001', name:'CNC Machine Alpha', category:'CNC Machine', location:'Plant A - Bay 1', status:'running', health:92, temp:68, vibration:2.1, runtime:14280, lastMaint:'2024-06-10', nextMaint:'2024-07-10', technician:'Ravi Kumar', model:'FANUC Robocut α-C600iB', year:2021, cost:2400000 },
  { id:'A002', name:'Robotic Arm RA-7', category:'Robotic Arm', location:'Plant A - Bay 2', status:'running', health:88, temp:72, vibration:1.8, runtime:12650, lastMaint:'2024-06-15', nextMaint:'2024-07-15', technician:'Ankit Sharma', model:'KUKA KR 210 R2700', year:2020, cost:3800000 },
  { id:'A003', name:'Conveyor Belt CB-12', category:'Conveyor Belt', location:'Plant B - Line 1', status:'idle', health:75, temp:45, vibration:0.9, runtime:22000, lastMaint:'2024-05-20', nextMaint:'2024-06-20', technician:'Suresh Patel', model:'Dorner 2200 Series', year:2019, cost:850000 },
  { id:'A004', name:'Hydraulic Press HP-3', category:'Hydraulic Press', location:'Plant B - Bay 3', status:'fault', health:31, temp:95, vibration:6.8, runtime:8900, lastMaint:'2024-04-12', nextMaint:'2024-05-12', technician:'Mehul Rao', model:'Schuler SMG 1600', year:2022, cost:5200000 },
  { id:'A005', name:'Air Compressor AC-5', category:'Compressor', location:'Plant C - Room 2', status:'running', health:95, temp:55, vibration:1.2, runtime:31000, lastMaint:'2024-06-28', nextMaint:'2024-07-28', technician:'Priya Singh', model:'Atlas Copco GA 75', year:2023, cost:620000 },
  { id:'A006', name:'Forklift FL-09', category:'Forklift', location:'Warehouse A', status:'running', health:82, temp:60, vibration:3.5, runtime:5600, lastMaint:'2024-06-01', nextMaint:'2024-07-01', technician:'Vikram Joshi', model:'Toyota 8FBE20', year:2021, cost:920000 },
  { id:'A007', name:'PLC Controller PLC-2', category:'PLC System', location:'Control Room 1', status:'running', health:97, temp:38, vibration:0.2, runtime:45000, lastMaint:'2024-07-01', nextMaint:'2024-08-01', technician:'Kiran Nair', model:'Siemens S7-1500', year:2022, cost:280000 },
  { id:'A008', name:'Generator GEN-1', category:'Generator', location:'Substation A', status:'idle', health:78, temp:52, vibration:2.8, runtime:18500, lastMaint:'2024-05-15', nextMaint:'2024-06-15', technician:'Ramesh Iyer', model:'Cummins C500D5', year:2020, cost:1850000 },
  { id:'A009', name:'Industrial Pump IP-4', category:'Industrial Pump', location:'Plant A - Utility', status:'running', health:86, temp:58, vibration:1.5, runtime:27000, lastMaint:'2024-06-20', nextMaint:'2024-07-20', technician:'Deepak Patil', model:'Grundfos CR 64-2', year:2021, cost:340000 },
  { id:'A010', name:'CNC Machine Beta', category:'CNC Machine', location:'Plant A - Bay 4', status:'maintenance', health:55, temp:70, vibration:4.2, runtime:9800, lastMaint:'2024-07-05', nextMaint:'2024-07-20', technician:'Arun Kumar', model:'DMG MORI CLX 450', year:2023, cost:3100000 },
  { id:'A011', name:'Robotic Arm RA-12', category:'Robotic Arm', location:'Plant B - Bay 1', status:'running', health:91, temp:69, vibration:1.7, runtime:11200, lastMaint:'2024-06-18', nextMaint:'2024-07-18', technician:'Sanjay Mehta', model:'ABB IRB 6700', year:2022, cost:4200000 },
  { id:'A012', name:'Conveyor Belt CB-07', category:'Conveyor Belt', location:'Plant C - Line 2', status:'fault', health:22, temp:102, vibration:8.5, runtime:35000, lastMaint:'2024-04-01', nextMaint:'2024-05-01', technician:'Nitin Gupta', model:'FlexLink X45', year:2018, cost:720000 },
  { id:'A013', name:'Hydraulic Press HP-7', category:'Hydraulic Press', location:'Plant A - Bay 6', status:'running', health:89, temp:78, vibration:2.3, runtime:7600, lastMaint:'2024-06-25', nextMaint:'2024-07-25', technician:'Mohit Verma', model:'Beckwood HD-200', year:2023, cost:4800000 },
  { id:'A014', name:'Air Compressor AC-2', category:'Compressor', location:'Plant B - Room 1', status:'idle', health:70, temp:62, vibration:1.9, runtime:22800, lastMaint:'2024-05-30', nextMaint:'2024-06-30', technician:'Gaurav Shah', model:'Ingersoll Rand R110i', year:2020, cost:540000 },
  { id:'A015', name:'CNC Laser Cutter LC-1', category:'CNC Machine', location:'Plant C - Bay 2', status:'running', health:94, temp:65, vibration:0.8, runtime:6700, lastMaint:'2024-07-02', nextMaint:'2024-08-02', technician:'Ravi Kumar', model:'TRUMPF TruLaser 3030', year:2023, cost:7800000 },
];

const INITIAL_WORK_ORDERS = [
  { id:'WO-2401', asset:'A004', assetName:'Hydraulic Press HP-3', type:'Corrective', priority:'critical', status:'open', desc:'Hydraulic seal failure causing oil leakage and pressure drop', assignee:'Mehul Rao', created:'2024-07-10', due:'2024-07-12', estimatedHours:8 },
  { id:'WO-2402', asset:'A012', assetName:'Conveyor Belt CB-07', type:'Corrective', priority:'critical', status:'open', desc:'Belt tensioner broken, complete stoppage of Line 2', assignee:'Nitin Gupta', created:'2024-07-10', due:'2024-07-11', estimatedHours:6 },
  { id:'WO-2403', asset:'A003', assetName:'Conveyor Belt CB-12', type:'Preventive', priority:'medium', status:'progress', desc:'Quarterly belt inspection, lubrication and tension check', assignee:'Suresh Patel', created:'2024-07-08', due:'2024-07-15', estimatedHours:3 },
  { id:'WO-2404', asset:'A010', assetName:'CNC Machine Beta', type:'Corrective', priority:'high', status:'progress', desc:'Spindle bearing replacement, coolant system flush', assignee:'Arun Kumar', created:'2024-07-09', due:'2024-07-14', estimatedHours:10 },
  { id:'WO-2405', asset:'A008', assetName:'Generator GEN-1', type:'Preventive', priority:'low', status:'open', desc:'Monthly load test, fuel system check, air filter replacement', assignee:'Ramesh Iyer', created:'2024-07-07', due:'2024-07-20', estimatedHours:4 },
  { id:'WO-2406', asset:'A006', assetName:'Forklift FL-09', type:'Preventive', priority:'medium', status:'completed', desc:'Brake system inspection, hydraulic fluid change, tire check', assignee:'Vikram Joshi', created:'2024-07-01', due:'2024-07-05', estimatedHours:3 },
  { id:'WO-2407', asset:'A002', assetName:'Robotic Arm RA-7', type:'Preventive', priority:'low', status:'completed', desc:'Axis calibration, lubrication of joints, safety sensor test', assignee:'Ankit Sharma', created:'2024-06-28', due:'2024-07-03', estimatedHours:5 },
  { id:'WO-2408', asset:'A014', assetName:'Air Compressor AC-2', type:'Corrective', priority:'high', status:'open', desc:'Unusual vibration, bearing inspection and alignment check required', assignee:'Gaurav Shah', created:'2024-07-10', due:'2024-07-13', estimatedHours:6 },
];

const INITIAL_TECHNICIANS = [
  { id:'T001', name:'Ravi Kumar',   role:'Senior Technician', skills:['CNC', 'Hydraulics', 'PLC'],       status:'busy',    workload:85, avatar:'RK', assigned:2 },
  { id:'T002', name:'Ankit Sharma', role:'Robotics Specialist', skills:['Robotics', 'Electrical', 'PLC'], status:'available', workload:40, avatar:'AS', assigned:1 },
  { id:'T003', name:'Suresh Patel', role:'Mechanical Tech',   skills:['Mechanical', 'Conveyor', 'Pump'],  status:'busy',    workload:70, avatar:'SP', assigned:2 },
  { id:'T004', name:'Mehul Rao',    role:'Hydraulics Expert', skills:['Hydraulics', 'Pneumatics'],        status:'busy',    workload:90, avatar:'MR', assigned:3 },
  { id:'T005', name:'Priya Singh',  role:'Electrical Engineer',skills:['Electrical', 'PLC', 'Safety'],    status:'available', workload:25, avatar:'PS', assigned:0 },
  { id:'T006', name:'Vikram Joshi', role:'Equipment Operator', skills:['Forklift', 'Mechanical'],         status:'offline', workload:0,  avatar:'VJ', assigned:0 },
  { id:'T007', name:'Kiran Nair',   role:'PLC Programmer',    skills:['PLC', 'SCADA', 'HMI'],             status:'available', workload:35, avatar:'KN', assigned:1 },
  { id:'T008', name:'Ramesh Iyer',  role:'Generator Technician',skills:['Generators', 'Electrical'],      status:'busy',    workload:60, avatar:'RI', assigned:1 },
];

const INITIAL_HISTORY = [
  { id:'H001', asset:'A001', assetName:'CNC Machine Alpha', type:'Preventive', date:'2024-06-10', desc:'Monthly PM: lubrication, coolant change, calibration', technician:'Ravi Kumar', duration:4, cost:12000, status:'completed' },
  { id:'H002', asset:'A002', assetName:'Robotic Arm RA-7', type:'Preventive', date:'2024-06-15', desc:'Axis calibration and joint lubrication', technician:'Ankit Sharma', duration:5, cost:8000, status:'completed' },
  { id:'H003', asset:'A004', assetName:'Hydraulic Press HP-3', type:'Corrective', date:'2024-04-12', desc:'Seal replacement after oil leak detected', technician:'Mehul Rao', duration:10, cost:45000, status:'completed' },
  { id:'H004', asset:'A005', assetName:'Air Compressor AC-5', type:'Preventive', date:'2024-06-28', desc:'Filter cleaning, oil change, pressure calibration', technician:'Priya Singh', duration:3, cost:6500, status:'completed' },
  { id:'H005', asset:'A007', assetName:'PLC Controller PLC-2', type:'Preventive', date:'2024-07-01', desc:'Firmware update, backup configuration, sensor test', technician:'Kiran Nair', duration:2, cost:3000, status:'completed' },
  { id:'H006', asset:'A012', assetName:'Conveyor Belt CB-07', type:'Corrective', date:'2024-04-01', desc:'Roller bearing replacement due to noise and vibration', technician:'Nitin Gupta', duration:8, cost:28000, status:'completed' },
  { id:'H007', asset:'A015', assetName:'CNC Laser Cutter LC-1', type:'Preventive', date:'2024-07-02', desc:'Lens cleaning, gas pressure check, beam alignment', technician:'Ravi Kumar', duration:3, cost:9500, status:'completed' },
  { id:'H008', asset:'A006', assetName:'Forklift FL-09', type:'Preventive', date:'2024-07-01', desc:'Brake inspection, hydraulic fluid change, tire check', technician:'Vikram Joshi', duration:3, cost:5000, status:'completed' },
];

const BREAKDOWNS = [
  { id:'BD-001', asset:'A004', assetName:'Hydraulic Press HP-3', date:'2024-07-10 09:23', cause:'Seal failure', severity:'critical', downtime:14.5, resolved:false },
  { id:'BD-002', asset:'A012', assetName:'Conveyor Belt CB-07',  date:'2024-07-10 11:45', cause:'Belt tensioner broken', severity:'critical', downtime:8.2, resolved:false },
  { id:'BD-003', asset:'A003', assetName:'Conveyor Belt CB-12',  date:'2024-07-08 14:10', cause:'Roller bearing wear', severity:'medium', downtime:3.5, resolved:true },
  { id:'BD-004', asset:'A008', assetName:'Generator GEN-1',      date:'2024-07-05 08:00', cause:'Fuel system clog', severity:'high', downtime:6.0, resolved:true },
];

// ─── Context ─────────────────────────────────────────────────────
const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [assets, setAssets] = useState(INITIAL_ASSETS);
  const [workOrders, setWorkOrders] = useState(INITIAL_WORK_ORDERS);
  const [technicians] = useState(INITIAL_TECHNICIANS);
  const [history, setHistory] = useState(INITIAL_HISTORY);
  const [breakdowns, setBreakdowns] = useState(BREAKDOWNS);
  const [notifications, setNotifications] = useState([]);
  const [toasts, setToasts] = useState([]);
  const [liveKPI, setLiveKPI] = useState({
    totalAssets: 15, activeMachines: 10, runningMaint: 3,
    pendingWO: 4, healthScore: 79, availability: 86.4, mttr: 5.8, mtbf: 312,
    downtimeHours: 22.7, maintCost: 124500, utilization: 78.3,
  });
  const [liveChartData, setLiveChartData] = useState(generateInitialChartData());
  const tickRef = useRef(0);

  // ─── Live Simulation Engine ─────────────────────────────────────
  useEffect(() => {
    const interval = setInterval(() => {
      tickRef.current += 1;
      const tick = tickRef.current;

      // Every tick: update asset sensor readings (temp, vibration, health)
      setAssets(prev => prev.map(asset => {
        if (asset.status === 'offline') return asset;
        const hDelta = (Math.random() - 0.5) * 1.2;
        const tDelta = (Math.random() - 0.5) * 2;
        const vDelta = (Math.random() - 0.5) * 0.3;
        const newHealth = Math.min(100, Math.max(asset.status === 'fault' ? 10 : 40,
          asset.health + (asset.status === 'fault' ? -0.5 : hDelta)));
        const newTemp = Math.min(asset.status === 'fault' ? 120 : 85,
          Math.max(30, asset.temp + (asset.status === 'fault' ? 0.8 : tDelta)));
        const newVib = Math.min(asset.status === 'fault' ? 12 : 5,
          Math.max(0.1, asset.vibration + (asset.status === 'fault' ? 0.2 : vDelta)));
        return { ...asset, health: Math.round(newHealth * 10)/10, temp: Math.round(newTemp*10)/10, vibration: Math.round(newVib*10)/10 };
      }));

      // Every 10 ticks: update KPI counters slightly
      if (tick % 10 === 0) {
        setLiveKPI(prev => ({
          ...prev,
          healthScore: Math.round(Math.min(99, Math.max(60, prev.healthScore + (Math.random()-0.5)*1.5))*10)/10,
          availability: Math.round(Math.min(99, Math.max(70, prev.availability + (Math.random()-0.5)*0.8))*10)/10,
          mttr: Math.round(Math.min(12, Math.max(2, prev.mttr + (Math.random()-0.5)*0.3))*10)/10,
          utilization: Math.round(Math.min(95, Math.max(60, prev.utilization + (Math.random()-0.5)*1.2))*10)/10,
        }));
      }

      // Every 15 ticks: update chart live data (append new point)
      if (tick % 15 === 0) {
        setLiveChartData(prev => {
          const now = new Date();
          const label = `${now.getHours().toString().padStart(2,'0')}:${now.getMinutes().toString().padStart(2,'0')}`;
          const newPoint = {
            time: label,
            planned: Math.round(Math.random()*3 + 1),
            unplanned: Math.round(Math.random()*4),
            cost: Math.round(Math.random()*8000 + 4000),
            oee: Math.round(Math.random()*15 + 72),
          };
          return { ...prev, trend: [...prev.trend.slice(-19), newPoint] };
        });
      }

      // Every 30 ticks: randomly simulate a new fault (if < 2 faults exist)
      if (tick % 30 === 0) {
        setAssets(prev => {
          const faultCount = prev.filter(a => a.status === 'fault').length;
          if (faultCount < 2) {
            const candidates = prev.filter(a => a.status === 'running' && a.health < 60);
            if (candidates.length > 0) {
              const target = candidates[Math.floor(Math.random() * candidates.length)];
              addToast(`⚠️ ${target.name} entered FAULT state! Health: ${target.health}%`, 'fault');
              setLiveKPI(k => ({ ...k, activeMachines: Math.max(0, k.activeMachines - 1), runningMaint: k.runningMaint + 1 }));
              return prev.map(a => a.id === target.id ? { ...a, status: 'fault' } : a);
            }
          }
          return prev;
        });
      }
    }, 3000); // tick every 3 seconds

    return () => clearInterval(interval);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // ─── Maintenance Resolved Action ───────────────────────────────
  const resolveMaintenanceAction = useCallback((assetId, workOrderId = null) => {
    setAssets(prev => prev.map(a =>
      a.id === assetId ? { ...a, status: 'running', health: Math.min(100, a.health + 25), temp: Math.max(40, a.temp - 20), vibration: Math.max(0.5, a.vibration - 3) } : a
    ));
    if (workOrderId) {
      setWorkOrders(prev => prev.map(wo =>
        wo.id === workOrderId ? { ...wo, status: 'completed' } : wo
      ));
    }
    setBreakdowns(prev => prev.map(b => b.asset === assetId ? { ...b, resolved: true } : b));
    setHistory(prev => {
      const asset = assets.find(a => a.id === assetId);
      const newEntry = {
        id: `H${String(prev.length + 1).padStart(3,'0')}`,
        asset: assetId, assetName: asset?.name || assetId,
        type: 'Corrective', date: new Date().toISOString().split('T')[0],
        desc: 'Corrective maintenance completed — system restored to normal operation',
        technician: asset?.technician || 'Team', duration: Math.round(Math.random()*8+2),
        cost: Math.round(Math.random()*30000+10000), status: 'completed',
      };
      return [newEntry, ...prev];
    });
    setLiveKPI(k => ({ ...k, activeMachines: Math.min(k.totalAssets, k.activeMachines + 1), runningMaint: Math.max(0, k.runningMaint - 1), pendingWO: Math.max(0, k.pendingWO - 1) }));
    addToast(`✅ Maintenance resolved! Asset returned to RUNNING state.`, 'success');
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [assets]);

  // ─── Toast System ───────────────────────────────────────────────
  const addToast = useCallback((message, type = 'info') => {
    const id = Date.now();
    setToasts(prev => [...prev.slice(-4), { id, message, type }]);
    setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), 5000);
  }, []);

  const dismissToast = useCallback((id) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  }, []);

  // ─── Work Order Actions ─────────────────────────────────────────
  const updateWorkOrderStatus = useCallback((woId, newStatus) => {
    setWorkOrders(prev => prev.map(wo => wo.id === woId ? { ...wo, status: newStatus } : wo));
    addToast(`Work order ${woId} updated to ${newStatus}`, 'info');
  }, [addToast]);

  const addWorkOrder = useCallback((wo) => {
    setWorkOrders(prev => [wo, ...prev]);
    setLiveKPI(k => ({ ...k, pendingWO: k.pendingWO + 1 }));
    addToast(`New work order ${wo.id} created`, 'success');
  }, [addToast]);

  const value = {
    sidebarOpen, setSidebarOpen,
    assets, setAssets,
    workOrders, setWorkOrders,
    technicians,
    history,
    breakdowns, setBreakdowns,
    notifications, setNotifications,
    toasts, addToast, dismissToast,
    liveKPI, setLiveKPI,
    liveChartData, setLiveChartData,
    resolveMaintenanceAction,
    updateWorkOrderStatus,
    addWorkOrder,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export const useApp = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
};

// ─── Helpers ─────────────────────────────────────────────────────
function generateInitialChartData() {
  const trend = Array.from({ length: 20 }, (_, i) => ({
    time: `${String(8 + Math.floor(i/2)).padStart(2,'0')}:${i%2===0?'00':'30'}`,
    planned: Math.round(Math.random()*3+1),
    unplanned: Math.round(Math.random()*4),
    cost: Math.round(Math.random()*8000+4000),
    oee: Math.round(Math.random()*15+72),
  }));
  const downtime = [
    { name:'Bearing Failure', value:34 }, { name:'Seal Leakage', value:22 },
    { name:'Electrical Fault', value:18 }, { name:'Overheating', value:14 },
    { name:'Belt Wear', value:12 },
  ];
  const monthly = [
    { month:'Jan', pm:8, cm:3, cost:98000 }, { month:'Feb', pm:10, cm:2, cost:112000 },
    { month:'Mar', pm:7, cm:5, cost:145000 }, { month:'Apr', pm:12, cm:4, cost:128000 },
    { month:'May', pm:9, cm:6, cost:165000 }, { month:'Jun', pm:11, cm:3, cost:118000 },
    { month:'Jul', pm:6, cm:4, cost:124500 },
  ];
  const utilization = [
    { name:'CNC Machines', value:87 }, { name:'Robotic Arms', value:79 },
    { name:'Conveyors', value:68 }, { name:'Hydraulic Press', value:72 },
    { name:'Compressors', value:91 }, { name:'Forklifts', value:55 },
  ];
  return { trend, downtime, monthly, utilization };
}
