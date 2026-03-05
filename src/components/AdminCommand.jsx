import React, { useState } from 'react';
import { 
  ShieldAlert, Power, Radio, Lock, 
  Unlock, Sliders, AlertTriangle, 
  MessageSquare, RefreshCw, Terminal,
  ZapOff, Eye, ChevronRight, Activity,
  Database, Cpu, Trash2, CheckCircle
} from 'lucide-react';

/**
 * 🕹️ ADMIN_COMMAND_CENTER v4.1 [GOD_MODE_ACTIVE]
 * Sector: 805_OPERATIONAL_COMMAND
 * Logic: Direct node manipulation, mission state forcing, and live system logging.
 */
const AdminCommand = () => {
  const [terminalLog, setTerminalLog] = useState([
    { time: '19:35:22', msg: 'KARGGO_OS: Kernel initialized. Sector 805 Online.', type: 'sys' },
    { time: '19:36:10', msg: 'UPLINK: Stripe_Connect_Pulse verified.', type: 'sys' },
    { time: '19:38:42', msg: 'WARN: Partner [P-805] reported 2mph in 65mph zone.', type: 'warn' }
  ]);

  const [partners, setPartners] = useState([
    { id: 'P-101', name: 'Titan_Hauling_LLC', active: true, status: 'NOMINAL', safety: 99, type: 'MOVING_CO' },
    { id: 'P-805', name: 'Heavy_Lift_Co', active: true, status: 'BOTTLE_NECK', safety: 72, type: 'SOLO_TEAM' }
  ]);

  const [inputMission, setInputMission] = useState('');

  const addLog = (msg, type = 'cmd') => {
    const time = new Date().toLocaleTimeString('en-GB', { hour12: false });
    setTerminalLog(prev => [{ time, msg, type }, ...prev]);
  };

  const togglePartnerAccess = (id) => {
    setPartners(prev => prev.map(p => {
      if (p.id === id) {
        const newState = !p.active;
        addLog(`NODE_${id}: ${newState ? 'RESTORED' : 'SUSPENDED'} BY ADMIN_OVERRIDE`, newState ? 'sys' : 'warn');
        return { ...p, active: newState };
      }
      return p;
    }));
  };

  const handleForceAction = (action) => {
    if (!inputMission) return addLog('ERROR: MISSION_ID_REQUIRED', 'warn');
    
    // Logic: If forcing payout, check for 805-B compliance placeholder
    if (action === 'FORCE_PAYOUT') {
        addLog(`PROTOCOL_OVERRIDE: MANUAL_PAYOUT_RELEASE FOR ${inputMission}`, 'sys');
    } else {
        addLog(`EXECUTE: ${action} ON MISSION_${inputMission}`, 'cmd');
    }
    
    setInputMission('');
  };

  return (
    <div style={styles.container}>
      {/* --- COMMAND HEADER --- */}
      <header style={styles.header}>
        <div style={styles.titleGroup}>
          <div style={styles.iconCircle}><ShieldAlert size={24} color="#ff4444" /></div>
          <div>
            <h1 style={styles.title}>COMMAND_OVERRIDE</h1>
            <p style={styles.subtitle}>KARGGO_MARKETPLACE_CONTROL_OS v4.1 // 805_SECTOR</p>
          </div>
        </div>
        
        <div style={styles.systemMetrics}>
            <div style={styles.metricItem}><Cpu size={12} /> CPU: 12%</div>
            <div style={styles.metricItem}><Database size={12} /> DB_SYNC: OK</div>
            <div style={styles.statusBadge}>
                <div style={styles.statusDot} className="status-dot" />
                UPLINK_STABLE
            </div>
        </div>
      </header>

      <div style={styles.grid}>
        {/* --- PARTNER CONTROL PANEL --- */}
        <section style={styles.panel}>
          <div style={styles.panelHeader}>
            <div style={{display: 'flex', alignItems: 'center', gap: '10px'}}>
              <Sliders size={16} color="#39ff14" />
              <span>PARTNER_ACCESS_LOGIC</span>
            </div>
            <Activity size={14} color="#222" />
          </div>
          
          <div style={styles.partnerList}>
            {partners.map(p => (
              <div key={p.id} style={{
                ...styles.partnerRow,
                borderColor: p.active ? '#111' : '#ff444455'
              }}>
                <div style={styles.pInfo}>
                  <div style={styles.pName}>{p.name} <span style={styles.typeTag}>{p.type}</span></div>
                  <div style={styles.pStats}>
                    <span style={{color: p.status === 'BOTTLE_NECK' ? '#ff4444' : '#333'}}>STATUS: {p.status}</span>
                    <span style={{color: '#333'}}>•</span>
                    <span style={{color: p.safety < 80 ? '#ffaa00' : '#333'}}>SAFETY: {p.safety}%</span>
                  </div>
                </div>
                <div style={styles.pActions}>
                  <button 
                    onClick={() => togglePartnerAccess(p.id)}
                    style={{
                      ...styles.actionBtn, 
                      backgroundColor: p.active ? 'rgba(255, 68, 68, 0.05)' : 'rgba(57, 255, 20, 0.05)',
                      color: p.active ? '#ff4444' : '#39ff14',
                      borderColor: p.active ? '#ff4444' : '#39ff14'
                    }}
                  >
                    {p.active ? <ZapOff size={14} /> : <Power size={14} />}
                    {p.active ? 'SUSPEND' : 'RESTORE'}
                  </button>
                  <button style={styles.secBtn}><MessageSquare size={14} /></button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* --- MISSION OVERRIDE --- */}
        <section style={styles.panel}>
          <div style={styles.panelHeader}>
            <div style={{display: 'flex', alignItems: 'center', gap: '10px'}}>
              <AlertTriangle size={16} color="#ffaa00" />
              <span>MISSION_STATE_OVERRIDE</span>
            </div>
          </div>
          <div style={styles.overrideBox}>
            <div style={styles.inputContainer}>
              <ChevronRight size={16} color="#333" />
              <input 
                style={styles.input} 
                placeholder="ENTER_MISSION_ID (e.g. K-90512)" 
                value={inputMission}
                onChange={(e) => setInputMission(e.target.value.toUpperCase())}
              />
            </div>
            <div style={styles.btnGrid}>
              <button style={styles.forceBtn} onClick={() => handleForceAction('FORCE_COMPLETE')}>
                <CheckCircle size={12} /> FORCE_COMPLETE
              </button>
              <button style={{...styles.forceBtn, color: '#ff4444'}} onClick={() => handleForceAction('VOID_MISSION')}>
                <Trash2 size={12} /> VOID_MISSION
              </button>
              <button style={{...styles.forceBtn, color: '#39ff14'}} onClick={() => handleForceAction('FORCE_PAYOUT')}>
                <Unlock size={12} /> FORCE_PAYOUT
              </button>
              <button style={styles.forceBtn} onClick={() => handleForceAction('REROUTE_AGENT')}>
                <Radio size={12} /> REROUTE_AGENT
              </button>
            </div>
          </div>
        </section>

        {/* --- LIVE TERMINAL LOG --- */}
        <section style={{...styles.panel, gridColumn: 'span 2'}}>
          <div style={styles.panelHeader}>
            <div style={{display: 'flex', alignItems: 'center', gap: '10px'}}>
              <Terminal size={16} color="#39ff14" />
              <span>SYSTEM_EXECUTION_LOG</span>
            </div>
            <RefreshCw size={14} color="#111" className="spin-slow" />
          </div>
          <div style={styles.terminal}>
            {terminalLog.map((log, i) => (
              <div key={i} style={styles.logEntry}>
                <span style={styles.logTime}>[{log.time}]</span>
                <span style={{
                  ...styles.logMsg, 
                  color: log.type === 'warn' ? '#ff4444' : log.type === 'sys' ? '#0088ff' : '#39ff14'
                }}>{log.msg}</span>
              </div>
            ))}
          </div>
        </section>
      </div>

      <style>{`
        @keyframes pulse-light {
          0% { opacity: 1; box-shadow: 0 0 10px #39ff14; }
          50% { opacity: 0.5; box-shadow: 0 0 0px #39ff14; }
          100% { opacity: 1; box-shadow: 0 0 10px #39ff14; }
        }
        .status-dot { animation: pulse-light 2s infinite; }
        .spin-slow { animation: spin 4s linear infinite; }
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-thumb { background: #111; border-radius: 10px; }
      `}</style>
    </div>
  );
};

const styles = {
  container: { padding: '50px 80px', background: '#000', minHeight: '100vh', fontFamily: 'monospace' },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '60px', borderBottom: '1px solid #111', paddingBottom: '40px' },
  titleGroup: { display: 'flex', alignItems: 'center', gap: '25px' },
  iconCircle: { width: '50px', height: '50px', background: 'rgba(255, 68, 68, 0.05)', borderRadius: '14px', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid rgba(255, 68, 68, 0.1)' },
  title: { fontSize: '30px', fontWeight: '900', letterSpacing: '8px', color: '#fff' },
  subtitle: { fontSize: '10px', color: '#333', letterSpacing: '2px', fontWeight: 'bold', marginTop: '5px' },
  systemMetrics: { display: 'flex', alignItems: 'center', gap: '30px' },
  metricItem: { fontSize: '10px', color: '#222', display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 'bold' },
  statusBadge: { display: 'flex', alignItems: 'center', gap: '12px', fontSize: '10px', color: '#39ff14', fontWeight: 'bold', background: '#050505', padding: '12px 25px', borderRadius: '16px', border: '1px solid #111' },
  statusDot: { width: '8px', height: '8px', background: '#39ff14', borderRadius: '50%', boxShadow: '0 0 10px #39ff14' },
  grid: { display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '35px' },
  panel: { background: '#050505', border: '1px solid #111', borderRadius: '32px', padding: '40px' },
  panelHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '12px', fontWeight: '900', color: '#fff', letterSpacing: '3px', marginBottom: '40px' },
  partnerList: { display: 'flex', flexDirection: 'column', gap: '20px' },
  partnerRow: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#000', padding: '25px', borderRadius: '20px', border: '1px solid #0a0a0a' },
  pInfo: { display: 'flex', flexDirection: 'column', gap: '8px' },
  pName: { fontSize: '15px', fontWeight: 'bold', color: '#eee', letterSpacing: '1px' },
  typeTag: { fontSize: '8px', background: '#111', color: '#444', padding: '2px 6px', borderRadius: '4px', marginLeft: '10px', verticalAlign: 'middle' },
  pStats: { fontSize: '9px', fontWeight: 'bold', display: 'flex', gap: '12px', letterSpacing: '1px' },
  pActions: { display: 'flex', gap: '12px' },
  actionBtn: { display: 'flex', alignItems: 'center', gap: '10px', border: '1px solid', padding: '10px 20px', borderRadius: '12px', fontSize: '10px', fontWeight: '900', cursor: 'pointer', background: 'transparent', transition: '0.2s' },
  secBtn: { background: '#0a0a0a', border: '1px solid #111', color: '#222', padding: '10px', borderRadius: '12px', cursor: 'pointer' },
  overrideBox: { display: 'flex', flexDirection: 'column', gap: '25px' },
  inputContainer: { display: 'flex', alignItems: 'center', background: '#000', border: '1px solid #111', padding: '0 20px', borderRadius: '14px' },
  input: { background: 'transparent', border: 'none', padding: '18px 10px', color: '#39ff14', outline: 'none', fontSize: '14px', width: '100%', fontFamily: 'monospace' },
  btnGrid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' },
  forceBtn: { background: 'transparent', border: '1px solid #111', color: '#444', padding: '15px', borderRadius: '12px', fontSize: '10px', fontWeight: '900', cursor: 'pointer', transition: '0.2s', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' },
  terminal: { background: '#000', padding: '30px', borderRadius: '20px', height: '240px', overflowY: 'auto', border: '1px solid #111' },
  logEntry: { marginBottom: '12px', fontSize: '12px', display: 'flex', gap: '20px', borderLeft: '1px solid #0a0a0a', paddingLeft: '15px' },
  logTime: { color: '#222', minWidth: '85px' },
  logMsg: { letterSpacing: '0.5px' }
};

export default AdminCommand;