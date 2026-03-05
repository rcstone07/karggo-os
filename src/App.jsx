import React, { useState } from 'react';
import { LayoutDashboard, Radio, ShieldCheck, Navigation, Activity, Truck, FileText } from 'lucide-react';
import TheHub from './components/TheHub';
import AdminPanel from './components/AdminPanel';
import CustomerTracker from './components/CustomerTracker';
import MissionHistoryLog from './components/MissionHistoryLog';

const styles = {
  appContainer: { display: 'flex', height: '100vh', background: '#000', color: '#fff', fontFamily: 'monospace' },
  sidebar: { width: '280px', borderRight: '1px solid #111', padding: '30px', display: 'flex', flexDirection: 'column' },
  logoArea: { marginBottom: '50px' },
  logoIcon: { background: '#39ff14', color: '#000', width: '35px', height: '35px', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '900', marginBottom: '10px' },
  logoText: { fontWeight: '900', letterSpacing: '4px' },
  navGroup: { flex: 1, display: 'flex', flexDirection: 'column', gap: '5px' },
  navButton: { display: 'flex', alignItems: 'center', gap: '15px', padding: '15px', background: 'none', border: 'none', cursor: 'pointer', fontWeight: 'bold', color: '#444' },
  navLabel: { fontSize: '11px', letterSpacing: '2px' },
  simBtn: { background: 'rgba(57, 255, 20, 0.1)', border: '1px solid #39ff14', color: '#39ff14', padding: '10px', width: '100%', cursor: 'pointer', borderRadius: '8px', fontWeight: 'bold', marginTop: 'auto' },
  viewport: { flex: 1, overflowY: 'auto', padding: '50px' }
};

const App = () => {
  const [activeTab, setActiveTab] = useState('DASHBOARD');

  return (
    <div style={styles.appContainer}>
      <nav style={styles.sidebar}>
        <div style={styles.logoArea}>
          <div style={styles.logoIcon}>K</div>
          <span style={styles.logoText}>KARGGO_OS</span>
        </div>
        <div style={styles.navGroup}>
          <button onClick={() => setActiveTab('DASHBOARD')} style={styles.navButton}>
            <LayoutDashboard size={18} /> <span style={styles.navLabel}>OVERVIEW</span>
          </button>
          <button onClick={() => setActiveTab('THE_HUB')} style={styles.navButton}>
            <Radio size={18} /> <span style={styles.navLabel}>THE_HUB</span>
          </button>
          <button onClick={() => setActiveTab('ADMIN')} style={styles.navButton}>
            <ShieldCheck size={18} /> <span style={styles.navLabel}>VETTING</span>
          </button>
          <button onClick={() => setActiveTab('TRACKER')} style={styles.navButton}>
            <Navigation size={18} /> <span style={styles.navLabel}>TRACKER</span>
          </button>
          <button onClick={() => setActiveTab('AUDIT')} style={styles.navButton}>
            <FileText size={18} /> <span style={styles.navLabel}>AUDIT_LOG</span>
          </button>
        </div>
        <button onClick={() => console.log("SIMULATING_SYSTEM_LOAD...")} style={styles.simBtn}>
            <Activity size={14} /> SYSTEM_STATUS
        </button>
      </nav>

      <main style={styles.viewport}>
        {activeTab === 'DASHBOARD' && <h1>NETWORK_METRICS_ACTIVE</h1>}
        {activeTab === 'THE_HUB' && <TheHub />}
        {activeTab === 'ADMIN' && <AdminPanel />}
        {activeTab === 'TRACKER' && <CustomerTracker />}
        {activeTab === 'AUDIT' && <MissionHistoryLog onBack={() => setActiveTab('DASHBOARD')} />}
      </main>
    </div>
  );
};

export default App;