import React from 'react';
import { BarChart3, Users, Target, Zap, Globe, TrendingUp } from 'lucide-react';

/**
 * 🛰️ KARGGO GROWTH & INTELLIGENCE HUB
 * Metrics: CAC (Customer Acquisition Cost), LTV, and Regional Heatmaps.
 */
const GrowthDashboard = ({ data }) => {
  // 2026 Unit Economics Logic
  const cac = data.marketingSpend / data.newCustomers;
  const ltv = data.avgOrderValue * data.ordersPerYear * data.retentionYears;
  const ltvCacRatio = (ltv / cac).toFixed(1);

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <Globe size={20} color="#39ff14" />
        <h2 style={styles.title}>MARKETPLACE_INTELLIGENCE_v2.6</h2>
      </header>

      <div style={styles.statsGrid}>
        {/* CAC Card */}
        <div style={styles.statCard}>
          <Target size={18} color="#666" />
          <span style={styles.label}>AVG_ACQUISITION_COST</span>
          <h3 style={styles.value}>${cac.toFixed(2)}</h3>
          <p style={styles.subtext}>Goal: &lt;$45.00</p>
        </div>

        {/* LTV:CAC Ratio Card */}
        <div style={styles.statCard}>
          <TrendingUp size={18} color={ltvCacRatio >= 3 ? "#39ff14" : "#ff4444"} />
          <span style={styles.label}>LTV:CAC_RATIO</span>
          <h3 style={{...styles.value, color: ltvCacRatio >= 3 ? "#39ff14" : "#ff4444"}}>
            {ltvCacRatio}:1
          </h3>
          <p style={styles.subtext}>{ltvCacRatio >= 3 ? 'HEALTHY_SCALING' : 'OPTIMIZE_SPEND'}</p>
        </div>

        {/* Active Market Load */}
        <div style={styles.statCard}>
          <Zap size={18} color="#39ff14" />
          <span style={styles.label}>MARKET_LOAD_FACTOR</span>
          <h3 style={styles.value}>88%</h3>
          <p style={styles.subtext}>Active: Ventura / Santa Barbara</p>
        </div>
      </div>

      <div style={styles.heatmapSection}>
        <h4 style={styles.sectionTitle}>REGIONAL_DEMAND_HEATMAP</h4>
        <div style={styles.heatmapBar}>
          <div style={{...styles.segment, width: '40%', background: '#39ff14'}}>91360 (TO)</div>
          <div style={{...styles.segment, width: '30%', background: '#22a410'}}>93003 (VEN)</div>
          <div style={{...styles.segment, width: '20%', background: '#116608'}}>93101 (SB)</div>
          <div style={{...styles.segment, width: '10%', background: '#083304'}}>OTHER</div>
        </div>
      </div>

      <button style={styles.exportBtn}>GENERATE_INVESTOR_REPORT.PDF <BarChart3 size={16}/></button>
    </div>
  );
};

const styles = {
  container: { background: '#050505', padding: '30px', borderRadius: '20px', border: '1px solid #1a1a1a', color: '#fff' },
  header: { display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '30px', borderBottom: '1px solid #111', paddingBottom: '15px' },
  title: { fontSize: '14px', letterSpacing: '3px', margin: 0 },
  statsGrid: { display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px', marginBottom: '30px' },
  statCard: { background: '#0a0a0a', padding: '20px', borderRadius: '15px', border: '1px solid #111' },
  label: { display: 'block', fontSize: '9px', color: '#666', marginTop: '10px', letterSpacing: '1px' },
  value: { fontSize: '24px', margin: '10px 0', fontWeight: 'bold' },
  subtext: { fontSize: '10px', color: '#444', margin: 0 },
  heatmapSection: { marginBottom: '30px' },
  sectionTitle: { fontSize: '11px', color: '#666', marginBottom: '15px' },
  heatmapBar: { height: '40px', display: 'flex', borderRadius: '8px', overflow: 'hidden', fontSize: '9px', fontWeight: 'bold', color: '#000' },
  segment: { display: 'flex', alignItems: 'center', justifyContent: 'center', borderRight: '1px solid rgba(0,0,0,0.1)' },
  exportBtn: { width: '100%', padding: '15px', background: 'transparent', border: '1px solid #333', color: '#888', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', cursor: 'pointer', fontSize: '12px' }
};

export default GrowthDashboard;