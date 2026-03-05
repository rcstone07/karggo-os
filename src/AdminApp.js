import React, { useState } from 'react';
import { 
  LayoutDashboard, Map, ShieldCheck, 
  BarChartHorizontal, ClipboardList, 
  Terminal, Settings, LogOut, 
  Activity, Zap, Bell, ChevronLeft, ChevronRight,
  Radio, Smartphone
} from 'lucide-react';

// --- INTEGRATED KARGGO COMPONENTS ---
import AdminDashboard from './components/AdminDashboard';
import AdminRadar from './components/AdminRadar'; // Tactical Triage
import AdminClearance from './components/AdminClearance'; // Doc Vetting
import AdminOperations from './components/AdminOperations'; // Performance/Leaderboards
import AdminMissionLogs from './components/AdminMissionLogs'; // Forensic 805-B Audit
import AdminEscrow from './components/AdminEscrow'; // 80/20 Payout Gating
import AdminCommand from './components/AdminCommand'; // Network Control

/**
 * 🛸 ADMIN_ORBIT_OS v4.5 [FOUNDER_STABLE]
 * Updated: 2026-03-04
 * Logic: Centralized routing for 805-Sector Assets & Protocol 805-B Enforcement.
 */
const AdminApp = () => {
  const [activeTab, setActiveTab] = useState('RADAR');
  const [isSidebarOpen, setSidebarOpen] = useState(true);

  // Navigation Mapping - Routing to the modules we've architected
  const navItems = [
    { id: 'DASHBOARD', label: 'OVERVIEW', icon: LayoutDashboard, component: <AdminDashboard /> },
    { id: 'RADAR', label: 'RADAR_INTEL', icon: Radio, component: <AdminRadar /> },
    { id: 'CLEARANCE', label: 'GATEKEEPER', icon: ShieldCheck, component: <AdminClearance /> },
    { id: 'OPERATIONS', label: 'PERFORMANCE', icon: BarChartHorizontal, component: <AdminOperations /> },
    { id: 'MISSIONS', label: 'MISSION_LOGS', icon: ClipboardList, component: <AdminMissionLogs /> },
    { id: 'FINANCE', label: 'ESCROW_VAULT', icon: Zap, component: <AdminEscrow /> },
    { id: 'COMMAND', label: 'GOD_MODE', icon: Terminal, component: <AdminCommand /> },
  ];

  const renderContent = () => {
    const activeItem = navItems.find(item => item.id === activeTab);
    return activeItem ? activeItem.component : <AdminDashboard />;
  };

  return (
    <div style={styles.appContainer}>
      {/* --- SIDEBAR NAVIGATION --- */}
      <nav style={{...styles.sidebar, width: isSidebarOpen ? '280px' : '80px'}}>
        <div style={styles.logoArea}>
          <div style={styles.logoIcon}>K</div>
          {isSidebarOpen && <span style={styles.logoText}>KARGGO_OS</span>}
        </div>

        <div style={styles.navGroup}>
          {navItems.map((item) => (
            <button 
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              title={!isSidebarOpen ? item.label : ''}
              style={{
                ...styles.navButton,
                background: activeTab === item.id ? 'rgba(57, 255, 20, 0.08)' : 'transparent',
                color: activeTab === item.id ? '#39ff14' : '#555',
                borderLeft: activeTab === item.id ? '4px solid #39ff14' : '4px solid transparent'
              }}
            >
              <item.icon size={20} strokeWidth={activeTab === item.id ? 2.5 : 1.5} />
              {isSidebarOpen && <span style={styles.navLabel}>{item.label}</span>}
              {activeTab === item.id && isSidebarOpen && <div style={styles.activeIndicator} />}
            </button>
          ))}
        </div>

        <div style={styles.sidebarFooter}>
            <button 
                onClick={() => setSidebarOpen(!isSidebarOpen)} 
                style={styles.collapseBtn}
            >
                {isSidebarOpen ? <ChevronLeft size={16}/> : <ChevronRight size={16}/>}
            </button>
            <div style={styles.systemPulse}>
                <Activity size={14} color="#39ff14" className="pulse-anim" />
                {isSidebarOpen && <span style={{fontSize: '9px', letterSpacing: '1.2px'}}>SECTOR_805_NOMINAL</span>}
            </div>
            <button style={styles.logoutBtn}>
                <LogOut size={18} />
                {isSidebarOpen && <span>EXIT_SYSTEM</span>}
            </button>
        </div>
      </nav>

      {/* --- MAIN VIEWPORT --- */}
      <main style={styles.viewport}>
        <header style={styles.topHud}>
            <div style={styles.breadcrumb}>
                <span style={{color: '#222'}}>SYS_ROOT //</span> {activeTab}
            </div>
            <div style={styles.hudActions}>
                <div style={styles.statusBadge}>
                   <div style={styles.liveDot} />
                   UPLINK_STABLE
                </div>
                <button style={styles.hudBtn}><Bell size={18} /></button>
                <button style={styles.hudBtn}><Settings size={18} /></button>
                <div style={styles.adminProfile}>
                    <div style={styles.avatar}>AD</div>
                    {isSidebarOpen && (
                        <div style={styles.profileText}>
                            <div style={styles.pName}>ROOT_ADMIN</div>
                            <div style={styles.pRole}>CLEARANCE: L4</div>
                        </div>
                    )}
                </div>
            </div>
        </header>

        <div style={styles.contentArea}>
            <div style={styles.scanline} />
            {renderContent()}
        </div>
      </main>

      <style>{`
        @keyframes pulse {
          0% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.4; transform: scale(0.95); }
          100% { opacity: 1; transform: scale(1); }
        }
        .pulse-anim { animation: pulse 2s infinite; }
        
        @keyframes scan {
          from { transform: translateY(-100%); }
          to { transform: translateY(100%); }
        }

        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: #000; }
        ::-webkit-scrollbar-thumb { background: #1a1a1a; border-radius: 10px; }
        ::-webkit-scrollbar-thumb:hover { background: #39ff14; }

        button { transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1); outline: none; }
        button:hover { filter: brightness(1.2); }
      `}</style>
    </div>
  );
};

const styles = {
  appContainer: { display: 'flex', height: '100vh', width: '100vw', background: '#000', overflow: 'hidden', color: '#fff', fontFamily: 'monospace' },
  sidebar: { background: '#050505', borderRight: '1px solid #111', display: 'flex', flexDirection: 'column', padding: '30px 0', transition: 'width 0.35s cubic-bezier(0.4, 0, 0.2, 1)', zIndex: 2000, position: 'relative' },
  logoArea: { display: 'flex', alignItems: 'center', gap: '15px', padding: '0 25px', marginBottom: '50px' },
  logoIcon: { minWidth: '35px', height: '35px', background: '#39ff14', color: '#000', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '900', fontSize: '18px', boxShadow: '0 0 20px rgba(57, 255, 20, 0.1)' },
  logoText: { fontSize: '15px', fontWeight: '900', letterSpacing: '4px', whiteSpace: 'nowrap' },
  
  navGroup: { flex: 1, display: 'flex', flexDirection: 'column', gap: '4px' },
  navButton: { display: 'flex', alignItems: 'center', gap: '20px', padding: '16px 25px', border: 'none', cursor: 'pointer', position: 'relative', textAlign: 'left', width: '100%', overflow: 'hidden' },
  navLabel: { fontSize: '10px', fontWeight: 'bold', letterSpacing: '2px', whiteSpace: 'nowrap' },
  activeIndicator: { position: 'absolute', right: '15px', width: '4px', height: '4px', background: '#39ff14', borderRadius: '50%', boxShadow: '0 0 10px #39ff14' },
  
  sidebarFooter: { borderTop: '1px solid #111', paddingTop: '25px', display: 'flex', flexDirection: 'column', gap: '20px', paddingLeft: '20px', paddingRight: '20px' },
  collapseBtn: { background: '#0a0a0a', border: '1px solid #111', color: '#444', borderRadius: '8px', padding: '8px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', alignSelf: 'center' },
  systemPulse: { display: 'flex', alignItems: 'center', gap: '15px', fontSize: '9px', color: '#39ff14', fontWeight: 'bold', justifyContent: 'center' },
  logoutBtn: { display: 'flex', alignItems: 'center', gap: '20px', padding: '15px', background: 'transparent', border: 'none', color: '#333', cursor: 'pointer', fontSize: '10px', fontWeight: 'bold' },

  viewport: { flex: 1, display: 'flex', flexDirection: 'column', position: 'relative', overflow: 'hidden' },
  topHud: { height: '80px', borderBottom: '1px solid #111', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 40px', background: 'rgba(0,0,0,0.85)', backdropFilter: 'blur(12px)', zIndex: 1000 },
  breadcrumb: { fontSize: '10px', color: '#39ff14', letterSpacing: '3px', fontWeight: 'bold' },
  hudActions: { display: 'flex', alignItems: 'center', gap: '25px' },
  statusBadge: { display: 'flex', alignItems: 'center', gap: '8px', fontSize: '9px', color: '#39ff14', border: '1px solid rgba(57, 255, 20, 0.1)', padding: '6px 14px', borderRadius: '20px', letterSpacing: '1px' },
  liveDot: { width: '5px', height: '5px', background: '#39ff14', borderRadius: '50%', boxShadow: '0 0 8px #39ff14' },
  hudBtn: { background: 'none', border: 'none', color: '#444', cursor: 'pointer', padding: '5px' },
  adminProfile: { display: 'flex', alignItems: 'center', gap: '15px', borderLeft: '1px solid #111', paddingLeft: '25px' },
  avatar: { minWidth: '32px', height: '32px', background: '#111', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '10px', color: '#39ff14', border: '1px solid #222' },
  profileText: { textAlign: 'left', whiteSpace: 'nowrap' },
  pName: { fontSize: '11px', fontWeight: 'bold', color: '#eee' },
  pRole: { fontSize: '8px', color: '#444', letterSpacing: '1px' },

  contentArea: { flex: 1, overflowY: 'auto', position: 'relative', background: 'radial-gradient(circle at center, #080808 0%, #000 100%)' },
  scanline: { position: 'absolute', top: 0, left: 0, width: '100%', height: '2px', background: 'rgba(57, 255, 20, 0.03)', pointerEvents: 'none', animation: 'scan 8s linear infinite', zIndex: 5 }
};

export default AdminApp;