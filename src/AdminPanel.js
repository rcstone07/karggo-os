import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import { 
  Shield, Activity, DollarSign, 
  CheckCircle, XCircle, Zap, Settings, BarChart3, CreditCard, Lock, Unlock
} from 'lucide-react';

const BACKEND_URL = "http://localhost:8081";

/**
 * 🛰️ KARGGO ADMIN COMMAND CENTER v2.9
 * Features: Live Telemetry, 75/25 Revenue Tracking, Titan Clearance Gate.
 * Updates: Connected to /simulate-mission (GET) and /settlement-ledger.
 */
const AdminPanel = () => {
  const [stats, setStats] = useState({ activeMissions: 0, totalRevenue: 0, karggoEarnings: 0, pendingEscrow: 0 });
  const [missions, setMissions] = useState([]);
  const [view, setView] = useState('CLEARANCE'); // 'CLEARANCE' | 'LEDGER'
  const [isLoading, setIsLoading] = useState(true);

  // 📡 FETCH LIVE TELEMETRY
  const fetchAdminData = useCallback(async () => {
    try {
      // Get Dashboard Stats (Total Revenue, Earnings, etc.)
      const statsRes = await axios.get(`${BACKEND_URL}/api/admin/dashboard-stats`);
      setStats(statsRes.data);
      
      // Get Mission Ledger (All jobs and their statuses)
      const ledgerRes = await axios.get(`${BACKEND_URL}/api/admin/settlement-ledger`);
      setMissions(ledgerRes.data.ledger || []); 
      
      setIsLoading(false);
    } catch (err) {
      console.error("📡 ADMIN_LINK_OFFLINE: Ensure Backend (8081) is running.");
    }
  }, []);

  useEffect(() => {
    fetchAdminData();
    const interval = setInterval(fetchAdminData, 3000); // 3-second refresh for live feel
    return () => clearInterval(interval);
  }, [fetchAdminData]);

  // 💸 MANUAL ESCROW RELEASE (Admin Override)
  const releaseFunds = async (jobId) => {
    try {
      await axios.post(`${BACKEND_URL}/api/admin/release-settlement/${jobId}`);
      fetchAdminData();
      alert(`MISSION_SETTLED: $${jobId.substring(0,8)} funds disbursed.`);
    } catch (err) {
      console.error("FUNDS_RELEASE_ERROR", err);
    }
  }

  // 🧪 MISSION SIMULATION (Uplink to our v2.8 backend fix)
  const simulateJob = async () => {
    try {
      await axios.get(`${BACKEND_URL}/api/admin/simulate-mission`);
      fetchAdminData(); // Refresh immediately to show new couch job
    } catch (err) {
      console.error("SIM_ENGINE_ERROR", err);
    }
  };

  if (isLoading) {
    return (
      <div style={styles.loadingScreen}>
        <Activity className="pulse" color="#39ff14" size={48} />
        <p style={{color: '#39ff14', marginTop: '20px', fontSize: '10px'}}>INITIALIZING_COMMAND_CENTER...</p>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      {/* 🚀 COMMAND HEADER */}
      <header style={styles.header}>
        <div style={styles.brand}>
          <div style={styles.logoBox}>K</div>
          <div>
            <h2 style={styles.brandTitle}>KARGGO_HQ</h2>
            <span style={styles.systemStatus}><div style={styles.pulseDot}></div> 805_SECTOR_ACTIVE</span>
          </div>
        </div>

        <div style={styles.viewTabs}>
          <button 
            onClick={() => setView('CLEARANCE')} 
            style={view === 'CLEARANCE' ? styles.tabActive : styles.tab}
          >
            <Shield size={14} /> TITANS
          </button>
          <button 
            onClick={() => setView('LEDGER')} 
            style={view === 'LEDGER' ? styles.tabActive : styles.tab}
          >
            <CreditCard size={14} /> LEDGER
          </button>
        </div>

        <div style={styles.headerActions}>
          <button style={styles.simBtn} onClick={simulateJob}>
            <Zap size={16} fill="#000" /> SIMULATE_COUCH_MISSION
          </button>
        </div>
      </header>

      {/* 📊 TELEMETRY CARDS */}
      <div style={styles.statsGrid}>
        <div style={styles.statCard}>
          <Activity color="#39ff14" size={20} />
          <div>
            <p style={styles.statLabel}>ACTIVE_MISSIONS</p>
            <h2 style={styles.statValue}>{stats.activeMissions}</h2>
          </div>
        </div>
        <div style={styles.statCard}>
          <DollarSign color="#39ff14" size={20} />
          <div>
            <p style={styles.statLabel}>MARKETPLACE_GROSS</p>
            <h2 style={styles.statValue}>${stats.totalRevenue?.toFixed(2)}</h2>
          </div>
        </div>
        <div style={{...styles.statCard, border: '1px solid #39ff14'}}>
          <BarChart3 color="#39ff14" size={20} />
          <div>
            <p style={styles.statLabel}>KARGGO_REVENUE (25%)</p>
            <h2 style={{...styles.statValue, color: '#39ff14'}}>${stats.karggoEarnings?.toFixed(2)}</h2>
          </div>
        </div>
      </div>

      <div style={styles.mainLayout}>
        <div style={styles.section}>
          <h3 style={styles.sectionTitle}>
             {view === 'CLEARANCE' ? 'MISSION_READY_TITANS' : 'SETTLEMENT_ESCROW_QUEUE'}
          </h3>
          
          <div style={styles.tableWrapper}>
            <table style={styles.table}>
              <thead>
                <tr style={styles.tableHeader}>
                  <th style={styles.th}>MISSION_ID</th>
                  <th style={styles.th}>CARGO_TYPE</th>
                  <th style={styles.th}>GROSS_FEE</th>
                  <th style={styles.th}>TITAN_PAYOUT (75%)</th>
                  <th style={styles.th}>STATUS</th>
                  <th style={styles.th}>ACTION</th>
                </tr>
              </thead>
              <tbody>
                {missions.length > 0 ? missions.map(m => (
                  <tr key={m.id} style={styles.tableRow}>
                    <td style={styles.td}>#{m.id.substring(0, 8)}</td>
                    <td style={styles.td}><b>{m.itemDescription}</b></td>
                    <td style={styles.td}>${m.totalPrice?.toFixed(2)}</td>
                    <td style={{...styles.td, color: '#39ff14'}}>${m.partnerPayout?.toFixed(2)}</td>
                    <td style={styles.td}>
                      <span style={m.status === 'SETTLED' ? styles.statusActive : styles.statusPending}>
                        {m.status}
                      </span>
                    </td>
                    <td style={styles.td}>
                      {m.status === 'ESCROW_LOCKED' ? (
                        <button style={styles.approveBtn} onClick={() => releaseFunds(m.id)}>
                          RELEASE_FUNDS
                        </button>
                      ) : (
                        <CheckCircle size={18} color="#39ff14" />
                      )}
                    </td>
                  </tr>
                )) : (
                  <tr><td colSpan="6" style={styles.emptyTable}>NO_DATA_LINKED</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: { padding: '30px', backgroundColor: '#000', minHeight: '100vh', color: '#fff', fontFamily: 'monospace' },
  loadingScreen: { backgroundColor: '#000', height: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px', borderBottom: '1px solid #1a1a1a', paddingBottom: '20px' },
  brand: { display: 'flex', alignItems: 'center', gap: '15px' },
  logoBox: { width: '40px', height: '40px', backgroundColor: '#39ff14', color: '#000', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '8px', fontWeight: 'bold', fontSize: '20px' },
  brandTitle: { margin: 0, fontSize: '18px', letterSpacing: '2px' },
  viewTabs: { display: 'flex', gap: '20px', backgroundColor: '#111', padding: '5px', borderRadius: '10px' },
  tab: { background: 'none', border: 'none', color: '#666', padding: '8px 16px', cursor: 'pointer', fontSize: '11px', display: 'flex', alignItems: 'center', gap: '8px' },
  tabActive: { background: '#222', border: 'none', color: '#39ff14', padding: '8px 16px', borderRadius: '6px', cursor: 'pointer', fontSize: '11px', display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 'bold' },
  systemStatus: { fontSize: '10px', color: '#666', display: 'flex', alignItems: 'center', gap: '8px' },
  pulseDot: { width: '8px', height: '8px', backgroundColor: '#39ff14', borderRadius: '50%', boxShadow: '0 0 10px #39ff14' },
  headerActions: { display: 'flex', alignItems: 'center' },
  simBtn: { background: '#39ff14', border: 'none', padding: '10px 20px', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '10px' },
  statsGrid: { display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px', marginBottom: '40px' },
  statCard: { background: '#0a0a0a', padding: '25px', borderRadius: '15px', border: '1px solid #1a1a1a', display: 'flex', gap: '20px', alignItems: 'center' },
  statLabel: { fontSize: '10px', color: '#666', margin: '0 0 5px 0', letterSpacing: '1px' },
  statValue: { fontSize: '28px', margin: 0, fontWeight: 'bold' },
  mainLayout: { display: 'grid', gridTemplateColumns: '1fr', gap: '30px' },
  section: { background: '#0a0a0a', border: '1px solid #111', borderRadius: '20px', padding: '30px' },
  sectionTitle: { display: 'flex', alignItems: 'center', gap: '12px', fontSize: '14px', marginBottom: '30px', color: '#39ff14', letterSpacing: '2px' },
  tableWrapper: { overflowX: 'auto' },
  table: { width: '100%', borderCollapse: 'collapse' },
  tableHeader: { textAlign: 'left', color: '#444', borderBottom: '1px solid #1a1a1a', fontSize: '10px' },
  tableRow: { borderBottom: '1px solid #080808', transition: '0.2s' },
  th: { padding: '15px 10px' },
  td: { padding: '20px 10px', fontSize: '13px' },
  statusActive: { color: '#39ff14', fontSize: '9px', border: '1px solid #39ff14', padding: '3px 8px', borderRadius: '4px' },
  statusPending: { color: '#ffaa00', fontSize: '9px', border: '1px solid #ffaa00', padding: '3px 8px', borderRadius: '4px' },
  approveBtn: { background: '#39ff14', border: 'none', color: '#000', padding: '8px 15px', borderRadius: '6px', fontWeight: 'bold', cursor: 'pointer', fontSize: '11px' },
  emptyTable: { padding: '60px', color: '#333', textAlign: 'center', fontSize: '12px' }
};

export default AdminPanel;