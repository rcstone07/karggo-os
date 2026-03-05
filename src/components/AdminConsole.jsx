import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, ShieldCheck, Map as MapIcon, 
  Activity, LogOut, Bell, Terminal,
  UserCheck, AlertTriangle, Star, Zap, DollarSign, 
  BarChart3, RefreshCw, Eye, ShieldAlert, Cpu
} from 'lucide-react';

// Sub-Components
import AdminClearance from './components/AdminClearance';
import AdminOperations from './components/AdminOperations';
import AdminRadar from './components/AdminRadar';
import AdminEscrow from './components/AdminEscrow';

/**
 * 🏛️ ADMIN_MASTER_CONSOLE v4.0
 * The central nervous system for Karggo Marketplace.
 * Controls: 80/20 Settlement, Titan Vetting, and Sector Logistics.
 */
const AdminConsole = ({ onExit }) => {
  const [activeSector, setActiveSector] = useState('DASHBOARD');
  const [systemTime, setSystemTime] = useState(new Date().toLocaleTimeString());
  const [isSyncing, setIsSyncing] = useState(false);

  // System Pulse Simulation
  useEffect(() => {
    const timer = setInterval(() => setSystemTime(new Date().toLocaleTimeString()), 1000);
    return () => clearInterval(timer);
  }, []);

  const triggerSync = () => {
    setIsSyncing(true);
    setTimeout(() => setIsSyncing(false), 1500);
  };

  const renderViewport = () => {
    switch(activeSector) {
      case 'CLEARANCE': return <AdminClearance />;
      case 'OPERATIONS': return <AdminOperations />;
      case 'RADAR': return <AdminRadar />;
      case 'ESCROW': return <AdminEscrow />;
      default: return renderDashboardHome();
    }
  };

  const renderDashboardHome = () => (
    <div style={styles.dashboardHome}>
      {/* --- HERO / SYSTEM STATUS --- */}
      <div style={styles.hero}>
        <div style={styles.heroText}>
          <div style={styles.sectorBadge}>PRIMARY_GATEWAY: SECTOR_805</div>
          <h1 style={styles.heroTitle}>AGGREGATOR_CONTROL</h1>
          <p style={styles.heroSub}>
            Marketplace Split: <span style={{color: '#39ff14'}}>80/20_ACTIVE</span> • 
            Status: <span style={{color: '#39ff14'}}>UPLINK_STABLE</span>
          </p>
        </div>
        <div style={styles.clockContainer}>
          <div style={styles.systemClock}>{systemTime}</div>
          <div style={styles.pingText}>LATENCY: 14ms</div>
        </div>
      </div>
      
      {/* --- MARKETPLACE HUD STATS --- */}
      <div style={styles.quickGrid}>
        <QuickStat 
          label="ACTIVE_MISSIONS" 
          value="24" 
          delta="+4_NEW" 
          icon={<Activity size={16} color="#39ff14"/>} 
        />
        <QuickStat 
          label="GROSS_ESCROW" 
          value="$18,450" 
          delta="LIQUID" 
          icon={<DollarSign size={16} color="#39ff14"/>} 
        />
        <QuickStat 
          label="PLATFORM_FEES (20%)" 
          value="$3,690" 
          delta="+14.2%" 
          icon={<ShieldAlert size={16} color="#39ff14"/>} 
        />
      </div>

      {/* --- DOUBLE PANEL: ALERTS & FEEDBACK --- */}
      <div style={styles.doublePanel}>
        {/* PANEL 01: VETTING & CLEARANCE QUEUE */}
        <div style={styles.alertPanel}>
          <div style={styles.panelHeader}>
            <div style={{display: 'flex', alignItems: 'center', gap: '10px'}}>
              <ShieldCheck size={14} color="#39ff14" /> 
              <span>VETTING_QUEUE (Sector_805)</span>
            </div>
            <span style={styles.badgeCount}>12_PENDING</span>
          </div>
          
          <div style={styles.alertItem}>
            <div style={styles.alertLeft}>
              <div style={styles.alertIndicator} />
              <div>
                <div style={styles.alertMainText}>Titan_Bravo_Logistics</div>
                <div style={styles.alertSubText}>Insurance & ID pending review</div>
              </div>
            </div>
            <button style={styles.tinyAction} onClick={() => setActiveSector('CLEARANCE')}>VET_NOW</button>
          </div>

          <div style={styles.alertItem}>
            <div style={styles.alertLeft}>
              <div style={{...styles.alertIndicator, backgroundColor: '#39ff14'}} />
              <div>
                <div style={styles.alertMainText}>Titan_Ventura_Heavy</div>
                <div style={styles.alertSubText}>Ready for final clearance</div>
              </div>
            </div>
            <button style={styles.tinyAction} onClick={() => setActiveSector('CLEARANCE')}>APPROVE</button>
          </div>
        </div>

        {/* PANEL 02: MARKETPLACE PERFORMANCE */}
        <div style={styles.feedbackPanel}>
          <div style={styles.panelHeader}>
            <div style={{display: 'flex', alignItems: 'center', gap: '10px'}}>
              <BarChart3 size={14} color="#39ff14" /> 
              <span>LIVE_PERFORMANCE_METRICS</span>
            </div>
            <Star size={14} color="#444" />
          </div>
          <div style={styles.performanceRow}>
            <span>Avg. Mission Time</span>
            <span style={styles.perfVal}>42m</span>
          </div>
          <div style={styles.performanceRow}>
            <span>Squad Assembly Success</span>
            <span style={styles.perfVal}>98.4%</span>
          </div>
          <div style={styles.performanceRow}>
            <span>Marketplace Health Index</span>
            <span style={styles.perfVal}>0.94</span>
          </div>
          <div style={styles.divider} />
          <button style={styles.fullActionBtn} onClick={() => setActiveSector('OPERATIONS')}>
            VIEW_FULL_ANALYTICS <ChevronRight size={14} />
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div style={styles.consoleContainer}>
      {/* --- SIDEBAR NAV --- */}
      <aside style={styles.sidebar}>
        <div style={styles.logoArea}>
          <div style={styles.logoSquare}><Zap size={18} fill="#000" /></div>
          <span style={styles.logoText}>KARGGO_OS</span>
        </div>

        <nav style={styles.navGroup}>
          <NavButton 
            icon={<LayoutDashboard size={18} />} 
            label="DASHBOARD" 
            active={activeSector === 'DASHBOARD'} 
            onClick={() => setActiveSector('DASHBOARD')} 
          />
          <NavButton 
            icon={<ShieldCheck size={18} />} 
            label="TITAN_VETTING" 
            active={activeSector === 'CLEARANCE'} 
            onClick={() => setActiveSector('CLEARANCE')} 
          />
          <NavButton 
            icon={<Activity size={18} />} 
            label="MISSION_CONTROL" 
            active={activeSector === 'OPERATIONS'} 
            onClick={() => setActiveSector('OPERATIONS')} 
          />
          <NavButton 
            icon={<MapIcon size={18} />} 
            label="SECTOR_RADAR" 
            active={activeSector === 'RADAR'} 
            onClick={() => setActiveSector('RADAR')} 
          />
          <NavButton 
            icon={<DollarSign size={18} />} 
            label="ESCROW_LEDGER" 
            active={activeSector === 'ESCROW'} 
            onClick={() => setActiveSector('ESCROW')} 
          />
        </nav>

        <div style={styles.sidebarFooter}>
          <button onClick={onExit} style={styles.exitBtn}>
            <LogOut size={14} /> EXIT_COMMAND
          </button>
          <div style={styles.systemStatus}>
            <div style={styles.pulseDot} />
            ROOT_UPLINK_ENCRYPTED
          </div>
        </div>
      </aside>

      {/* --- MAIN VIEWPORT --- */}
      <main style={styles.main}>
        <header style={styles.topHeader}>
          <div style={styles.breadcrumb}>
            <Terminal size={14} style={{marginRight: '12px'}} color="#39ff14" />
            ADMIN / SECTOR_805 / {activeSector}
          </div>
          <div style={styles.headerActions}>
            <div style={{cursor: 'pointer'}} onClick={triggerSync}>
              <RefreshCw size={16} color={isSyncing ? "#39ff14" : "#444"} className={isSyncing ? "spin" : ""} />
            </div>
            <div style={styles.adminProfile}>
              <div style={styles.avatar}><Cpu size={16} /></div>
              <span>ROOT_COMMANDER</span>
            </div>
          </div>
        </header>

        <div style={styles.scrollContent}>
          {renderViewport()}
        </div>
      </main>
    </div>
  );
};

// --- HELPER COMPONENTS ---

const NavButton = ({ icon, label, active, onClick }) => (
  <button 
    onClick={onClick}
    style={{
      ...styles.navBtn,
      color: active ? '#39ff14' : '#555',
      background: active ? 'rgba(57, 255, 20, 0.04)' : 'transparent',
      borderLeft: active ? '4px solid #39ff14' : '4px solid transparent'
    }}
  >
    {icon} <span>{label}</span>
  </button>
);

const QuickStat = ({ label, value, delta, icon }) => (
  <div style={styles.statBox}>
    <div style={styles.statHeader}>
      <div style={styles.statLabel}>{label}</div>
      {icon}
    </div>
    <div style={styles.statValue}>{value}</div>
    <div style={styles.statDelta}>{delta} TREND</div>
  </div>
);

const ChevronRight = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>
);

const styles = {
  consoleContainer: { display: 'flex', height: '100vh', backgroundColor: '#000', color: '#fff', fontFamily: 'monospace' },
  sidebar: { width: '280px', borderRight: '1px solid #111', display: 'flex', flexDirection: 'column', padding: '40px 0', background: '#020202' },
  logoArea: { padding: '0 35px', display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '60px' },
  logoSquare: { width: '36px', height: '36px', background: '#39ff14', color: '#000', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '10px' },
  logoText: { letterSpacing: '4px', fontWeight: '900', fontSize: '15px' },
  navGroup: { flex: 1, display: 'flex', flexDirection: 'column', gap: '2px' },
  navBtn: { display: 'flex', alignItems: 'center', gap: '18px', padding: '18px 35px', border: 'none', cursor: 'pointer', textAlign: 'left', fontSize: '10px', fontWeight: '900', transition: '0.2s', letterSpacing: '1px' },
  sidebarFooter: { padding: '30px', borderTop: '1px solid #111' },
  exitBtn: { width: '100%', background: '#0a0a0a', color: '#ff4444', border: '1px solid #1a1a1a', padding: '14px', borderRadius: '12px', fontSize: '10px', fontWeight: 'bold', cursor: 'pointer', marginBottom: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' },
  systemStatus: { fontSize: '8px', color: '#333', display: 'flex', alignItems: 'center', gap: '10px', letterSpacing: '1.5px' },
  pulseDot: { width: '6px', height: '6px', background: '#39ff14', borderRadius: '50%', boxShadow: '0 0 10px #39ff14' },
  main: { flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden', background: '#000' },
  topHeader: { height: '90px', borderBottom: '1px solid #111', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 50px', background: '#020202' },
  breadcrumb: { fontSize: '11px', color: '#444', display: 'flex', alignItems: 'center', fontWeight: 'bold' },
  headerActions: { display: 'flex', alignItems: 'center', gap: '30px' },
  adminProfile: { display: 'flex', alignItems: 'center', gap: '15px', fontSize: '11px', fontWeight: '900' },
  avatar: { width: '32px', height: '32px', background: '#0a0a0a', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid #222', color: '#39ff14' },
  scrollContent: { flex: 1, overflowY: 'auto' },
  dashboardHome: { padding: '60px' },
  hero: { marginBottom: '60px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' },
  sectorBadge: { fontSize: '10px', color: '#39ff14', background: 'rgba(57,255,20,0.1)', padding: '5px 12px', borderRadius: '4px', marginBottom: '15px', display: 'inline-block', fontWeight: 'bold' },
  heroTitle: { fontSize: '32px', fontWeight: '900', letterSpacing: '8px' },
  heroSub: { fontSize: '12px', color: '#444', marginTop: '15px', letterSpacing: '1px' },
  clockContainer: { textAlign: 'right' },
  systemClock: { fontSize: '20px', color: '#222', fontWeight: '900' },
  pingText: { fontSize: '9px', color: '#111', marginTop: '5px', fontWeight: 'bold' },
  quickGrid: { display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '30px' },
  statBox: { background: '#050505', border: '1px solid #111', padding: '40px', borderRadius: '24px' },
  statHeader: { display: 'flex', justifyContent: 'space-between', marginBottom: '25px' },
  statLabel: { fontSize: '9px', color: '#444', letterSpacing: '2px', fontWeight: 'bold' },
  statValue: { fontSize: '36px', fontWeight: '900', color: '#39ff14', letterSpacing: '-1px' },
  statDelta: { fontSize: '9px', color: '#222', marginTop: '15px', fontWeight: 'bold' },
  doublePanel: { display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: '30px', marginTop: '40px' },
  alertPanel: { background: '#050505', border: '1px solid #111', borderRadius: '24px', padding: '35px' },
  feedbackPanel: { background: '#050505', border: '1px solid #111', borderRadius: '24px', padding: '35px' },
  panelHeader: { fontSize: '10px', color: '#444', fontWeight: '900', display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '30px', letterSpacing: '2px' },
  badgeCount: { background: '#ff4444', color: '#fff', padding: '2px 8px', borderRadius: '4px', fontSize: '9px' },
  alertItem: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '20px 0', borderBottom: '1px solid #111' },
  alertLeft: { display: 'flex', alignItems: 'center', gap: '20px' },
  alertIndicator: { width: '10px', height: '10px', background: '#ffaa00', borderRadius: '3px' },
  alertMainText: { fontSize: '12px', fontWeight: '900', color: '#eee' },
  alertSubText: { fontSize: '10px', color: '#444', marginTop: '4px' },
  performanceRow: { display: 'flex', justifyContent: 'space-between', padding: '15px 0', borderBottom: '1px solid #0a0a0a', fontSize: '11px', color: '#888' },
  perfVal: { color: '#39ff14', fontWeight: 'bold' },
  divider: { height: '1px', background: '#111', margin: '20px 0' },
  fullActionBtn: { width: '100%', background: 'transparent', border: '1px solid #111', color: '#39ff14', padding: '15px', borderRadius: '12px', fontSize: '10px', fontWeight: 'bold', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' },
  tinyAction: { background: '#39ff14', color: '#000', border: 'none', padding: '8px 16px', borderRadius: '8px', fontSize: '10px', fontWeight: '900', cursor: 'pointer' }
};

export default AdminConsole;