import React, { useState } from 'react';
import { 
  LayoutDashboard, Users, ShieldCheck, 
  Map as MapIcon, Wallet, Activity, 
  Settings, Bell, Zap, Menu
} from 'lucide-react';

// Engine Imports
import AdminVerificationQueue from './engines/AdminVerificationQueue';
import TitanRadar from './engines/TitanRadar';
import FinancialControlPanel from './engines/FinancialControlPanel';
import MissionControlDashboard from './engines/MissionControlDashboard';

/**
 * 🛰️ KARGGO_OS_v1.0 [CENTRAL_COMMAND]
 * Purpose: Unified oversight of the 805 Sector.
 * Controls: Onboarding, Live Radar, Revenue, and 3-Photo Enforcement.
 */
const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('RADAR');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const menuItems = [
    { id: 'RADAR', label: 'TACTICAL_RADAR', icon: <MapIcon size={20} /> },
    { id: 'MISSIONS', label: 'MISSION_CONTROL', icon: <Activity size={20} /> },
    { id: 'CLEARANCE', label: 'UNIT_CLEARANCE', icon: <ShieldCheck size={20} /> },
    { id: 'FINANCE', label: 'REVENUE_ENGINE', icon: <Wallet size={20} /> },
  ];

  const styles = {
    container: { display: 'flex', height: '100vh', background: '#000', color: '#fff', fontFamily: 'monospace', overflow: 'hidden' },
    
    // SIDEBAR
    sidebar: { 
      width: isSidebarOpen ? '260px' : '80px', 
      background: '#050505', 
      borderRight: '1px solid #111', 
      display: 'flex', flexDirection: 'column', 
      transition: '0.3s cubic-bezier(0.4, 0, 0.2, 1)' 
    },
    logoSection: { padding: '40px 25px', display: 'flex', alignItems: 'center', gap: '15px', borderBottom: '1px solid #0a0a0a' },
    navLink: (active) => ({
      display: 'flex', alignItems: 'center', gap: '15px', padding: '20px 25px',
      cursor: 'pointer', transition: '0.2s',
      color: active ? '#39ff14' : '#444',
      background: active ? 'rgba(57,255,20,0.03)' : 'transparent',
      borderLeft: active ? '3px solid #39ff14' : '3px solid transparent'
    }),

    // MAIN CONTENT
    viewport: { flex: 1, position: 'relative', overflowY: 'auto', background: '#000' },
    topNav: { 
      height: '70px', borderBottom: '1px solid #111', background: 'rgba(0,0,0,0.8)', 
      backdropFilter: 'blur(10px)', display: 'flex', alignItems: 'center', 
      justifyContent: 'space-between', padding: '0 40px', position: 'sticky', top: 0, zIndex: 100 
    },
    
    statusIndicator: { display: 'flex', alignItems: 'center', gap: '10px', fontSize: '10px', color: '#39ff14' }
  };

  const renderActiveEngine = () => {
    switch(activeTab) {
      case 'RADAR': return <TitanRadar />;
      case 'MISSIONS': return <MissionControlDashboard />;
      case 'CLEARANCE': return <AdminVerificationQueue />;
      case 'FINANCE': return <FinancialControlPanel />;
      default: return <TitanRadar />;
    }
  };

  return (
    <div style={styles.container}>
      {/* --- SIDE NAVIGATION --- */}
      <aside style={styles.sidebar}>
        <div style={styles.logoSection}>
          <Zap size={28} color="#39ff14" fill="#39ff14" />
          {isSidebarOpen && <span style={{fontWeight: '900', fontSize: '18px', letterSpacing: '4px'}}>KARGGO</span>}
        </div>

        <nav style={{marginTop: '20px', flex: 1}}>
          {menuItems.map((item) => (
            <div 
              key={item.id} 
              onClick={() => setActiveTab(item.id)}
              style={styles.navLink(activeTab === item.id)}
            >
              {item.icon}
              {isSidebarOpen && <span style={{fontSize: '11px', fontWeight: 'bold'}}>{item.label}</span>}
            </div>
          ))}
        </nav>

        <div style={{padding: '30px', borderTop: '1px solid #0a0a0a'}}>
          <div style={styles.navLink(false)}>
            <Settings size={20} />
            {isSidebarOpen && <span style={{fontSize: '11px'}}>SYSTEM_SETTINGS</span>}
          </div>
        </div>
      </aside>

      {/* --- MAIN OPERATIONAL VIEWPORT --- */}
      <main style={styles.viewport}>
        <header style={styles.topNav}>
          <div style={{display: 'flex', alignItems: 'center', gap: '20px'}}>
             <Menu size={20} color="#444" style={{cursor: 'pointer'}} onClick={() => setIsSidebarOpen(!isSidebarOpen)} />
             <span style={{fontSize: '12px', letterSpacing: '2px', fontWeight: 'bold'}}>{activeTab}_MODULE</span>
          </div>

          <div style={{display: 'flex', alignItems: 'center', gap: '30px'}}>
            <div style={styles.statusIndicator}>
              <div style={{width: '6px', height: '6px', borderRadius: '50%', background: '#39ff14', boxShadow: '0 0 10px #39ff14'}} />
              NETWORK_SYNC_ACTIVE
            </div>
            <Bell size={18} color="#444" />
            <div style={{width: '35px', height: '35px', background: '#111', borderRadius: '50%', border: '1px solid #333'}} />
          </div>
        </header>

        <section style={{height: 'calc(100vh - 70px)'}}>
          {renderActiveEngine()}
        </section>
      </main>
    </div>
  );
};

export default AdminDashboard;