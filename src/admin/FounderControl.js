import React, { useState } from 'react';
import { 
  ShieldAlert, 
  TrendingUp, 
  Users, 
  Truck, 
  DollarSign, 
  Settings2, 
  Activity,
  Lock,
  Unlock
} from 'lucide-react';

/**
 * 🛰️ FOUNDER_COMMAND_PANEL_v1.0
 * Absolute control over the Karggo 805 Marketplace.
 */
const FounderControl = () => {
  const [driverSplit, setDriverSplit] = useState(60); // % for Lead Driver
  const [helperSplit, setHelperSplit] = useState(30); // % for Helper
  const [karggoFee, setKarggoFee] = useState(10);    // % for the C-Corp

  return (
    <div style={styles.container}>
      {/* --- TOP LEVEL REVENUE HUD --- */}
      <header style={styles.header}>
        <div style={styles.titleGroup}>
          <h1 style={styles.title}>KARGGO_FOUNDER_CORE</h1>
          <span style={styles.version}>V1.0_PROD_STAGING</span>
        </div>
        <div style={styles.livePulse}>
          <Activity size={14} color="#39ff14" />
          <span>SYSTEM_OPERATIONAL // 22_LIVE_DUOS</span>
        </div>
      </header>

      {/* --- GLOBAL PAYOUT CONTROLS --- */}
      <section style={styles.controlCard}>
        <div style={styles.cardHeader}>
          <Settings2 size={18} color="#39ff14" />
          <h3>GLOBAL_REVENUE_DISTRIBUTION</h3>
        </div>
        <p style={styles.cardSub}>Control the collection split for all Titan Duos instantly.</p>
        
        <div style={styles.sliderGroup}>
          <div style={styles.sliderRow}>
            <label style={styles.label}>LEAD_DRIVER_SPLIT: {driverSplit}%</label>
            <input type="range" min="0" max="100" value={driverSplit} onChange={(e) => setDriverSplit(e.target.value)} style={styles.range} />
          </div>
          <div style={styles.sliderRow}>
            <label style={styles.label}>HELPER_SPLIT: {helperSplit}%</label>
            <input type="range" min="0" max="100" value={helperSplit} onChange={(e) => setHelperSplit(e.target.value)} style={styles.range} />
          </div>
          <div style={styles.sliderRow}>
            <label style={styles.label}>KARGGO_PLATFORM_FEE: {karggoFee}%</label>
            <input type="range" min="0" max="100" value={karggoFee} onChange={(e) => setKarggoFee(e.target.value)} style={styles.range} />
          </div>
        </div>
        
        <button style={styles.saveBtn}>DEPLOY_NEW_RATES</button>
      </section>

      {/* --- MARKETPLACE OVERVIEW --- */}
      <div style={styles.statsGrid}>
        <div style={styles.statBox}>
          <Users size={20} color="#39ff14" />
          <span style={styles.statVal}>142</span>
          <span style={styles.statLab}>TOTAL_TITANS</span>
        </div>
        <div style={styles.statBox}>
          <Truck size={20} color="#39ff14" />
          <span style={styles.statVal}>48</span>
          <span style={styles.statLab}>ACTIVE_VEHICLES</span>
        </div>
        <div style={styles.statBox}>
          <TrendingUp size={20} color="#39ff14" />
          <span style={styles.statVal}>$12,450</span>
          <span style={styles.statLab}>7D_NET_REVENUE</span>
        </div>
      </div>

      {/* --- VETTING & APPROVALS (THE KILL SWITCH) --- */}
      <div style={styles.approvalTable}>
        <h4 style={styles.tableTitle}>PENDING_APPROVAL_QUEUE</h4>
        <div style={styles.tRow}>
          <div style={styles.tMain}>
            <span style={styles.tName}>WEST_COAST_MOVERS_LLC</span>
            <span style={styles.tMeta}>5 Trucks // 12 Helpers // Ventura</span>
          </div>
          <div style={styles.tActions}>
            <button style={styles.viewBtn}>VIEW_DOCS</button>
            <button style={styles.approveBtn}><Unlock size={14} /> APPROVE</button>
            <button style={styles.rejectBtn}><Lock size={14} /> DENY</button>
          </div>
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: { background: '#000', minHeight: '100vh', padding: '50px', color: '#fff', fontFamily: 'monospace' },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '60px', borderBottom: '1px solid #111', paddingBottom: '20px' },
  titleGroup: { display: 'flex', flexDirection: 'column' },
  title: { fontSize: '24px', fontWeight: '900', letterSpacing: '4px', margin: 0 },
  version: { fontSize: '8px', color: '#444' },
  livePulse: { display: 'flex', alignItems: 'center', gap: '10px', fontSize: '10px', color: '#39ff14' },

  controlCard: { background: '#080808', border: '1px solid #111', borderRadius: '24px', padding: '40px', marginBottom: '40px' },
  cardHeader: { display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '10px' },
  cardSub: { fontSize: '11px', color: '#444', marginBottom: '30px' },
  sliderRow: { marginBottom: '25px' },
  label: { fontSize: '12px', fontWeight: 'bold', display: 'block', marginBottom: '10px' },
  range: { width: '100%', accentColor: '#39ff14' },
  saveBtn: { background: '#fff', color: '#000', border: 'none', padding: '15px 30px', borderRadius: '12px', fontWeight: '900', cursor: 'pointer', marginTop: '10px' },

  statsGrid: { display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px', marginBottom: '40px' },
  statBox: { background: '#050505', border: '1px solid #111', borderRadius: '20px', padding: '30px', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px' },
  statVal: { fontSize: '28px', fontWeight: '900', color: '#fff' },
  statLab: { fontSize: '9px', color: '#444', letterSpacing: '1px' },

  approvalTable: { background: '#080808', padding: '30px', borderRadius: '24px', border: '1px solid #111' },
  tableTitle: { fontSize: '12px', color: '#444', marginBottom: '25px' },
  tRow: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#000', padding: '20px', borderRadius: '15px', border: '1px solid #111' },
  tMain: { display: 'flex', flexDirection: 'column', gap: '5px' },
  tName: { fontSize: '14px', fontWeight: 'bold' },
  tMeta: { fontSize: '9px', color: '#444' },
  tActions: { display: 'flex', gap: '10px' },
  viewBtn: { background: 'none', border: '1px solid #222', color: '#fff', padding: '8px 15px', borderRadius: '8px', fontSize: '10px' },
  approveBtn: { background: '#39ff14', color: '#000', border: 'none', padding: '8px 15px', borderRadius: '8px', fontSize: '10px', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '5px' },
  rejectBtn: { background: '#ff4444', color: '#fff', border: 'none', padding: '8px 15px', borderRadius: '8px', fontSize: '10px', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '5px' }
};

export default FounderControl;