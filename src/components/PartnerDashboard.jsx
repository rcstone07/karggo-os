import React from 'react';
import { Building2, Users, Wallet, BarChart3, TrendingUp, ShieldCheck } from 'lucide-react';

const PartnerDashboard = () => {
  const StatCard = ({ label, val, trend, color = "#eee" }) => (
    <div style={styles.statCard}>
      <div style={styles.statLabel}>{label}</div>
      <div style={{ ...styles.statVal, color }}>{val}</div>
      <div style={styles.trend}>{trend}</div>
    </div>
  );

  return (
    <div style={styles.viewPadding}>
      <div style={styles.header}>
        <h1 style={styles.viewTitle}>PARTNER_PORTAL // AGGREGATOR_HUB</h1>
        <div style={styles.partnerBadge}><Building2 size={14}/> VERIFIED_PARTNER</div>
      </div>
      
      <div style={styles.statGrid}>
        <StatCard label="FLEET_REVENUE (80%)" val="$14,250.00" trend="+18% MOON" color="#39ff14" />
        <StatCard label="ACTIVE_OPERATIVES" val="12" trend="NOMINAL" />
        <StatCard label="NETWORK_TRUST" val="99.2%" trend="STABLE" color="#39ff14" />
      </div>

      <div style={styles.recentSection}>
        <h3 style={styles.sectionHeader}>FLEET_STATUS_MONITOR</h3>
        <div style={styles.tableContainer}>
          <table style={styles.partnerTable}>
            <thead>
              <tr style={styles.thr}>
                <th>OPERATIVE</th>
                <th>ROLE</th>
                <th>STATUS</th>
                <th>TODAY_REV</th>
                <th>VETTING</th>
              </tr>
            </thead>
            <tbody>
              <tr style={styles.tr}>
                <td>MARCUS_V</td>
                <td>DRIVER</td>
                <td><span style={{color: '#39ff14'}}>ON_MISSION</span></td>
                <td>$420.00</td>
                <td><ShieldCheck size={14} color="#39ff14"/></td>
              </tr>
              <tr style={styles.tr}>
                <td>LENNY_K</td>
                <td>HELPER</td>
                <td><span style={{color: '#444'}}>OFF_DUTY</span></td>
                <td>$180.00</td>
                <td><ShieldCheck size={14} color="#39ff14"/></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

const styles = {
  viewPadding: { padding: '40px', color: '#fff', fontFamily: 'monospace' },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' },
  viewTitle: { fontSize: '18px', letterSpacing: '4px', fontWeight: '900', margin: 0 },
  partnerBadge: { background: '#111', padding: '8px 15px', borderRadius: '4px', fontSize: '10px', color: '#39ff14', border: '1px solid #222', display: 'flex', alignItems: 'center', gap: '8px' },
  statGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px', marginBottom: '40px' },
  statCard: { background: '#050505', border: '1px solid #111', padding: '25px', borderRadius: '8px', position: 'relative', overflow: 'hidden' },
  statLabel: { fontSize: '10px', color: '#444', letterSpacing: '2px', marginBottom: '10px' },
  statVal: { fontSize: '28px', fontWeight: '900' },
  trend: { fontSize: '9px', marginTop: '10px', color: '#333' },
  recentSection: { background: '#050505', border: '1px solid #111', borderRadius: '8px', padding: '20px' },
  sectionHeader: { fontSize: '12px', letterSpacing: '2px', color: '#39ff14', marginBottom: '20px' },
  tableContainer: { overflowX: 'auto' },
  partnerTable: { width: '100%', borderCollapse: 'collapse', textAlign: 'left' },
  thr: { borderBottom: '1px solid #111', color: '#444', fontSize: '10px' },
  tr: { borderBottom: '1px solid #0a0a0a', fontSize: '12px' },
  td: { padding: '15px 0' }
};

export default PartnerDashboard;