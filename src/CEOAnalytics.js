import React from 'react';
import { 
  BarChart3, TrendingUp, DollarSign, 
  Globe, Zap, Users, ArrowUpRight, 
  Layers, Target, Activity
} from 'lucide-react';

/**
 * 📈 CEO_NETWORK_INTELLIGENCE
 * Purpose: Global Revenue Tracking, Sector Growth, & Partner Performance.
 * Focus: High-level KPI monitoring for the Karggo Aggregator Model.
 */
const CEOAnalytics = () => {
  const globalStats = [
    { label: 'GROSS_NETWORK_VOLUME', value: '$842,500', trend: '+12.5%', color: '#39ff14' },
    { label: 'KARGGO_NET_REVENUE', value: '$168,500', trend: '+14.2%', color: '#39ff14' },
    { label: 'ACTIVE_SECTORS', value: '14', trend: '+2', color: '#ffaa00' },
    { label: 'PARTNER_ENTITY_COUNT', value: '156', trend: '+8', color: '#fff' }
  ];

  const sectorPerformance = [
    { sector: '805 (VENTURA)', volume: '$142k', partners: 14, efficiency: '94%' },
    { sector: '310 (LA)', volume: '$310k', partners: 42, efficiency: '91%' },
    { sector: '212 (NYC)', volume: '$285k', partners: 38, efficiency: '88%' },
    { sector: '415 (SF)', volume: '$105k', partners: 12, efficiency: '96%' }
  ];

  return (
    <div style={styles.container}>
      {/* --- GLOBAL HUD --- */}
      <div style={styles.header}>
        <div>
          <h1 style={styles.title}>NETWORK_INTELLIGENCE</h1>
          <p style={styles.subtitle}>AGGREGATOR_MARKETPLACE_OVERVIEW_2026</p>
        </div>
        <div style={styles.timeFilter}>
          <button style={styles.timeBtn}>7D</button>
          <button style={{...styles.timeBtn, color: '#39ff14', borderBottom: '2px solid #39ff14'}}>30D</button>
          <button style={styles.timeBtn}>90D</button>
        </div>
      </div>

      {/* --- KPI GRID --- */}
      <div style={styles.statGrid}>
        {globalStats.map((stat, i) => (
          <div key={i} style={styles.statCard}>
            <div style={styles.statLabel}>{stat.label}</div>
            <div style={styles.statValueRow}>
                <span style={{...styles.statValue, color: stat.color}}>{stat.value}</span>
                <span style={styles.statTrend}><ArrowUpRight size={14} /> {stat.trend}</span>
            </div>
            <div style={styles.miniGraph} />
          </div>
        ))}
      </div>

      <div style={styles.bottomGrid}>
        {/* --- SECTOR ANALYSIS --- */}
        <div style={styles.panel}>
          <div style={styles.panelHeader}>
            <Globe size={18} color="#39ff14" /> SECTOR_PERFORMANCE_INDEX
          </div>
          <table style={styles.table}>
            <thead>
              <tr style={styles.thRow}>
                <th style={styles.th}>SECTOR_ID</th>
                <th style={styles.th}>VOLUME</th>
                <th style={styles.th}>NODES</th>
                <th style={styles.th}>EFFICIENCY</th>
              </tr>
            </thead>
            <tbody>
              {sectorPerformance.map((s, i) => (
                <tr key={i} style={styles.tr}>
                  <td style={styles.td}>S_{s.sector}</td>
                  <td style={{...styles.td, color: '#eee'}}>{s.volume}</td>
                  <td style={styles.td}>{s.partners}</td>
                  <td style={{...styles.td, color: '#39ff14'}}>{s.efficiency}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* --- REVENUE COMPOSITION --- */}
        <div style={styles.panel}>
          <div style={styles.panelHeader}>
            <Layers size={18} color="#ffaa00" /> REVENUE_DISTRIBUTION
          </div>
          <div style={styles.chartArea}>
            <div style={styles.revenueBreakdown}>
                <div style={styles.revBarRow}>
                    <div style={styles.revLabel}>AGGREGATE_PARTNER_SHARE (80%)</div>
                    <div style={styles.revBarBg}><div style={{...styles.revFill, width: '80%', background: '#222'}} /></div>
                </div>
                <div style={styles.revBarRow}>
                    <div style={styles.revLabel}>KARGGO_NETWORK_FEE (20%)</div>
                    <div style={styles.revBarBg}><div style={{...styles.revFill, width: '20%', background: '#39ff14'}} /></div>
                </div>
            </div>
            <div style={styles.summaryNote}>
                <Activity size={16} color="#39ff14" />
                <span>Karggo is maintaining a healthy 20% margin across all nodes.</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: { background: '#000', minHeight: '100vh', padding: '60px', color: '#fff', fontFamily: 'monospace' },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '60px' },
  title: { fontSize: '24px', fontWeight: '900', letterSpacing: '4px' },
  subtitle: { fontSize: '10px', color: '#444', letterSpacing: '2px', marginTop: '8px' },
  timeFilter: { display: 'flex', gap: '20px' },
  timeBtn: { background: 'none', border: 'none', color: '#444', fontSize: '10px', fontWeight: 'bold', cursor: 'pointer', paddingBottom: '5px' },

  statGrid: { display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '25px', marginBottom: '40px' },
  statCard: { background: '#050505', border: '1px solid #111', padding: '30px', borderRadius: '24px' },
  statLabel: { fontSize: '9px', color: '#444', letterSpacing: '1px', fontWeight: 'bold', marginBottom: '15px' },
  statValueRow: { display: 'flex', alignItems: 'flex-end', gap: '15px' },
  statValue: { fontSize: '22px', fontWeight: '900' },
  statTrend: { fontSize: '10px', color: '#39ff14', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '4px', marginBottom: '4px' },
  miniGraph: { height: '2px', background: '#111', marginTop: '20px', borderRadius: '1px' },

  bottomGrid: { display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '30px' },
  panel: { background: '#050505', border: '1px solid #111', padding: '40px', borderRadius: '28px' },
  panelHeader: { display: 'flex', alignItems: 'center', gap: '15px', fontSize: '12px', fontWeight: 'bold', letterSpacing: '2px', marginBottom: '30px', color: '#eee' },
  
  table: { width: '100%', borderCollapse: 'collapse' },
  thRow: { borderBottom: '1px solid #111' },
  th: { textAlign: 'left', padding: '15px 10px', fontSize: '10px', color: '#222' },
  tr: { borderBottom: '1px solid #080808' },
  td: { padding: '20px 10px', fontSize: '11px', color: '#555' },

  chartArea: { display: 'flex', flexDirection: 'column', gap: '40px' },
  revBarRow: { marginBottom: '20px' },
  revLabel: { fontSize: '10px', color: '#444', marginBottom: '10px', fontWeight: 'bold' },
  revBarBg: { height: '8px', background: '#0a0a0a', borderRadius: '4px', overflow: 'hidden' },
  revFill: { height: '100%', borderRadius: '4px' },
  summaryNote: { background: 'rgba(57, 255, 20, 0.05)', padding: '20px', borderRadius: '15px', display: 'flex', alignItems: 'center', gap: '15px', fontSize: '11px', color: '#39ff14', border: '1px solid rgba(57, 255, 20, 0.1)' }
};

export default CEOAnalytics;