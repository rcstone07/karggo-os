import React, { useState } from 'react';
import { 
  Users, 
  Truck, 
  Map as MapIcon, 
  BarChart3, 
  AlertCircle, 
  ShieldCheck, 
  ChevronRight, 
  Search,
  Filter,
  DollarSign
} from 'lucide-react';

/**
 * 🛰️ FLEET_COMMAND_PORTAL_v1.0
 * The enterprise-grade dashboard for Moving Company Owners.
 */
const FleetDashboard = () => {
  const [activeTab, setActiveTab] = useState('LIVE_OPS');

  return (
    <div style={styles.container}>
      {/* --- SIDEBAR NAV --- */}
      <aside style={styles.sidebar}>
        <div style={styles.logoArea}>
          <div style={styles.kLogo}>K</div>
          <span style={styles.brandName}>KARGGO_FLEET</span>
        </div>
        
        <nav style={styles.navStack}>
          <button 
            style={activeTab === 'LIVE_OPS' ? styles.navItemActive : styles.navItem}
            onClick={() => setActiveTab('LIVE_OPS')}
          >
            <MapIcon size={18} /> LIVE_OPS
          </button>
          <button 
            style={activeTab === 'ROSTER' ? styles.navItemActive : styles.navItem}
            onClick={() => setActiveTab('ROSTER')}
          >
            <Users size={18} /> TITAN_ROSTER
          </button>
          <button 
            style={activeTab === 'ANALYTICS' ? styles.navItemActive : styles.navItem}
            onClick={() => setActiveTab('ANALYTICS')}
          >
            <BarChart3 size={18} /> PERFORMANCE
          </button>
        </nav>

        <div style={styles.sidebarFooter}>
          <div style={styles.complianceBadge}>
            <ShieldCheck size={12} color="#39ff14" />
            <span>ALL_CREW_VETTING_ACTIVE</span>
          </div>
        </div>
      </aside>

      {/* --- MAIN STAGE --- */}
      <main style={styles.mainStage}>
        <header style={styles.topBar}>
          <div style={styles.searchBar}>
            <Search size={16} color="#444" />
            <input style={styles.searchInput} placeholder="Search Missions, VINs, or Titan IDs..." />
          </div>
          <div style={styles.headerStats}>
            <div style={styles.hStat}>
              <span style={styles.hLabel}>DAILY_REVENUE</span>
              <span style={styles.hValue}>$4,120.50</span>
            </div>
            <div style={styles.hStat}>
              <span style={styles.hLabel}>ACTIVE_DUOS</span>
              <span style={styles.hValue}>12/15</span>
            </div>
          </div>
        </header>

        {/* --- DYNAMIC CONTENT --- */}
        <section style={styles.contentBody}>
          <div style={styles.sectionHeader}>
            <h2 style={styles.sectionTitle}>ACTIVE_805_MISSIONS</h2>
            <button style={styles.filterBtn}><Filter size={14} /> FILTERS</button>
          </div>

          <div style={styles.missionGrid}>
            {/* MISSION CARD 1 */}
            <div style={styles.missionCard}>
              <div style={styles.mHeader}>
                <div style={styles.statusDot} />
                <span style={styles.mID}>MISSION_KG-992</span>
                <span style={styles.mTime}>ETA: 12 MIN</span>
              </div>
              
              <div style={styles.mDuoArea}>
                <div style={styles.titanUnit}>
                  <div style={styles.tAvatar}>D</div>
                  <div style={styles.tInfo}>
                    <span style={styles.tName}>Lead: Alex_R.</span>
                    <span style={styles.tSub}>Ford F-150 [2024]</span>
                  </div>
                </div>
                <div style={styles.titanUnit}>
                  <div style={styles.tAvatarH}>H</div>
                  <div style={styles.tInfo}>
                    <span style={styles.tName}>Helper: Sam_K.</span>
                    <span style={styles.tSub}>Identity Verified</span>
                  </div>
                </div>
              </div>

              <div style={styles.mFooter}>
                <div style={styles.mLocation}>Oxnard {'>'} Camarillo</div>
                <div style={styles.mValue}>$145.00</div>
              </div>
            </div>

            {/* REINFORCEMENT ALERT CARD */}
            <div style={{...styles.missionCard, border: '1px solid #ff4444'}}>
              <div style={styles.mHeader}>
                <AlertCircle size={14} color="#ff4444" />
                <span style={{...styles.mID, color: '#ff4444'}}>REQUEST_HELPER_ALERT</span>
              </div>
              <p style={styles.alertText}>Driver Alex_R requires 3rd Titan at 2100 Victoria Ave.</p>
              <button style={styles.dispatchBtn}>DISPATCH_NEAREST_HELPER</button>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

const styles = {
  container: { display: 'flex', background: '#000', minHeight: '100vh', color: '#fff', fontFamily: 'monospace' },
  
  // SIDEBAR
  sidebar: { width: '260px', borderRight: '1px solid #111', padding: '40px 20px', display: 'flex', flexDirection: 'column' },
  logoArea: { display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '60px' },
  kLogo: { width: '32px', height: '32px', background: '#39ff14', color: '#000', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '900', borderRadius: '8px' },
  brandName: { fontSize: '14px', fontWeight: '900', letterSpacing: '2px' },
  navStack: { display: 'flex', flexDirection: 'column', gap: '10px', flex: 1 },
  navItem: { display: 'flex', alignItems: 'center', gap: '15px', background: 'none', border: 'none', color: '#444', padding: '15px', borderRadius: '12px', textAlign: 'left', cursor: 'pointer', transition: '0.3s' },
  navItemActive: { display: 'flex', alignItems: 'center', gap: '15px', background: 'rgba(57,255,20,0.05)', border: 'none', color: '#39ff14', padding: '15px', borderRadius: '12px', textAlign: 'left', fontWeight: 'bold' },
  sidebarFooter: { paddingTop: '20px', borderTop: '1px solid #111' },
  complianceBadge: { display: 'flex', alignItems: 'center', gap: '10px', fontSize: '9px', color: '#666' },

  // MAIN STAGE
  mainStage: { flex: 1, padding: '40px' },
  topBar: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '50px' },
  searchBar: { display: 'flex', alignItems: 'center', gap: '12px', background: '#080808', padding: '12px 20px', borderRadius: '15px', border: '1px solid #111', width: '400px' },
  searchInput: { background: 'none', border: 'none', color: '#fff', fontSize: '12px', outline: 'none', width: '100%' },
  headerStats: { display: 'flex', gap: '40px' },
  hStat: { display: 'flex', flexDirection: 'column', alignItems: 'flex-end' },
  hLabel: { fontSize: '8px', color: '#444', marginBottom: '5px' },
  hValue: { fontSize: '18px', fontWeight: '900', color: '#39ff14' },

  contentBody: { display: 'flex', flexDirection: 'column' },
  sectionHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' },
  sectionTitle: { fontSize: '14px', fontWeight: '900', letterSpacing: '1px' },
  filterBtn: { background: '#111', border: 'none', color: '#fff', padding: '8px 15px', borderRadius: '8px', fontSize: '10px', display: 'flex', alignItems: 'center', gap: '8px' },

  missionGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '20px' },
  missionCard: { background: '#080808', border: '1px solid #111', borderRadius: '24px', padding: '25px' },
  mHeader: { display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' },
  statusDot: { width: '8px', height: '8px', background: '#39ff14', borderRadius: '50%', boxShadow: '0 0 10px #39ff14' },
  mID: { fontSize: '10px', fontWeight: 'bold', flex: 1 },
  mTime: { fontSize: '9px', color: '#444' },

  mDuoArea: { display: 'flex', flexDirection: 'column', gap: '15px', marginBottom: '25px', padding: '15px', background: '#050505', borderRadius: '15px' },
  titanUnit: { display: 'flex', alignItems: 'center', gap: '12px' },
  tAvatar: { width: '30px', height: '30px', background: '#111', border: '1px solid #333', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '10px' },
  tAvatarH: { width: '30px', height: '30px', background: '#39ff14', color: '#000', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '10px', fontWeight: 'bold' },
  tInfo: { display: 'flex', flexDirection: 'column' },
  tName: { fontSize: '11px', fontWeight: 'bold' },
  tSub: { fontSize: '8px', color: '#444' },

  mFooter: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '15px', borderTop: '1px solid #111' },
  mLocation: { fontSize: '9px', color: '#666' },
  mValue: { fontSize: '14px', fontWeight: '900', color: '#39ff14' },

  alertText: { fontSize: '11px', color: '#888', margin: '15px 0', lineHeight: '1.5' },
  dispatchBtn: { width: '100%', background: '#ff4444', color: '#fff', border: 'none', padding: '12px', borderRadius: '12px', fontSize: '10px', fontWeight: 'bold', cursor: 'pointer' }
};

export default FleetDashboard;