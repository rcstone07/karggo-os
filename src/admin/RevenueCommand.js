import React, { useState } from 'react';
import { 
  DollarSign, 
  TrendingUp, 
  Activity, 
  BarChart3, 
  ShieldCheck,
  Users,
  Zap
} from 'lucide-react';

/**
 * 💰 REVENUE_COMMAND_v1.1 [C-CORP_MASTER]
 * Purpose: Real-time financial oversight of Sector 805 missions.
 * Note: Use this to watch the money flow in after setting rates in the Control Panel.
 */
const RevenueCommand = () => {
  // Mock data representing the actual mission flow in the 805
  const [stats] = useState({
    grossVolume: 42500.00,
    karggoFee: 8500.00, 
    titanPayouts: 34000.00,
    insurancePool: 2125.00, 
    activeMissions: 14,
    averageMissionValue: 185.00
  });

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <div style={styles.titleGroup}>
          <Activity color="#39ff14" size={20} />
          <h2 style={styles.title}>805_FINANCIAL_RADAR</h2>
        </div>
        <div style={styles.liveTag}>
          <div style={styles.pulseDot} />
          LIVE_REVENUE_STREAM
        </div>
      </header>

      <div style={styles.statsGrid}>
        <div style={styles.mainCard}>
          <span style={styles.label}>GROSS_VOLUME_805</span>
          <span style={styles.value}>${stats.grossVolume.toLocaleString()}</span>
          <div style={styles.trend}>
            <TrendingUp size={12} /> +12.5% GROWTH_RATE
          </div>
        </div>

        <div style={styles.mainCardHighlight}>
          <span style={styles.labelHighlight}>C-CORP_REVENUE_NET</span>
          <span style={styles.valueHighlight}>${stats.karggoFee.toLocaleString()}</span>
          <div style={styles.feeTag}>SETTLED_&_LIQUID</div>
        </div>
      </div>

      <div style={styles.subGrid}>
        <div style={styles.subCard}>
          <Users size={16} color="#444" />
          <div>
            <span style={styles.subLabel}>TOTAL_TITAN_PAYOUTS</span>
            <span style={styles.subValue}>${stats.titanPayouts.toLocaleString()}</span>
          </div>
        </div>

        <div style={styles.subCard}>
          <ShieldCheck size={16} color="#39ff14" />
          <div>
            <span style={styles.subLabel}>LIABILITY_RESERVE</span>
            <span style={styles.subValue}>${stats.insurancePool.toLocaleString()}</span>
          </div>
        </div>
      </div>

      <div style={styles.logSection}>
        <h3 style={styles.logTitle}>LATEST_SETTLEMENT_LOG</h3>
        <div style={styles.logList}>
          {[1, 2, 3].map((_, i) => (
            <div key={i} style={styles.logItem}>
              <div style={styles.logLeft}>
                <span style={styles.logId}>TXN-00{i+42}</span>
                <span style={styles.logDetail}>VENTURA_SECTOR // Couch Drop</span>
              </div>
              <div style={styles.logRight}>
                <span style={styles.logAmount}>+$185.00</span>
                <span style={styles.logFee}>Karggo Net: $37.00</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <button style={styles.exportBtn}>
        EXPORT_FISCAL_MANIFEST <BarChart3 size={16} />
      </button>

      <footer style={styles.footer}>
        KARGGO_TECHNOLOGIES_C-CORP // SECTOR_805_V_OS
      </footer>
    </div>
  );
};

const styles = {
  container: { background: '#000', padding: '30px', borderRadius: '30px', border: '1px solid #111', fontFamily: 'monospace', maxWidth: '600px', margin: '20px auto' },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px' },
  titleGroup: { display: 'flex', alignItems: 'center', gap: '12px' },
  title: { fontSize: '13px', letterSpacing: '3px', color: '#fff', margin: 0 },
  liveTag: { background: '#080808', padding: '6px 12px', borderRadius: '20px', fontSize: '9px', color: '#39ff14', border: '1px solid #111', display: 'flex', alignItems: 'center', gap: '8px' },
  pulseDot: { width: '6px', height: '6px', background: '#39ff14', borderRadius: '50%', boxShadow: '0 0 8px #39ff14' },
  statsGrid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '25px' },
  mainCard: { background: '#050505', border: '1px solid #111', padding: '25px', borderRadius: '20px' },
  mainCardHighlight: { background: '#0a0a0a', border: '1px solid #39ff14', padding: '25px', borderRadius: '20px' },
  label: { fontSize: '10px', color: '#444', display: 'block', marginBottom: '10px' },
  labelHighlight: { fontSize: '10px', color: '#39ff14', display: 'block', marginBottom: '10px', fontWeight: 'bold' },
  value: { fontSize: '24px', color: '#fff', fontWeight: '900', display: 'block' },
  valueHighlight: { fontSize: '24px', color: '#39ff14', fontWeight: '900', display: 'block' },
  trend: { fontSize: '9px', color: '#666', marginTop: '10px', display: 'flex', alignItems: 'center', gap: '5px' },
  feeTag: { fontSize: '9px', color: '#000', background: '#39ff14', padding: '2px 8px', borderRadius: '4px', width: 'fit-content', marginTop: '10px', fontWeight: 'bold' },
  subGrid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', marginBottom: '40px' },
  subCard: { display: 'flex', alignItems: 'center', gap: '15px', background: '#050505', padding: '15px', borderRadius: '15px', border: '1px solid #111' },
  subLabel: { fontSize: '8px', color: '#444', display: 'block' },
  subValue: { fontSize: '14px', color: '#fff', fontWeight: 'bold' },
  logSection: { marginBottom: '30px' },
  logTitle: { fontSize: '10px', color: '#222', letterSpacing: '2px', marginBottom: '15px' },
  logList: { display: 'flex', flexDirection: 'column', gap: '10px' },
  logItem: { display: 'flex', justifyContent: 'space-between', padding: '15px', background: '#050505', borderRadius: '12px', borderLeft: '3px solid #39ff14' },
  logLeft: { display: 'flex', flexDirection: 'column', gap: '4px' },
  logId: { fontSize: '10px', color: '#fff', fontWeight: 'bold' },
  logDetail: { fontSize: '9px', color: '#444' },
  logRight: { textAlign: 'right', display: 'flex', flexDirection: 'column', gap: '4px' },
  logAmount: { fontSize: '12px', color: '#fff', fontWeight: 'bold' },
  logFee: { fontSize: '9px', color: '#39ff14' },
  exportBtn: { width: '100%', padding: '20px', background: 'transparent', border: '1px solid #222', color: '#666', borderRadius: '18px', fontWeight: 'bold', fontSize: '11px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px', cursor: 'pointer' },
  footer: { textAlign: 'center', fontSize: '8px', color: '#222', marginTop: '30px' }
};

export default RevenueCommand;