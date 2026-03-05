import React, { useState } from 'react';
import { BarChart3, PieChart, Map as MapIcon, Target, TrendingUp, DollarSign, LocateFixed } from 'lucide-react';

/**
 * 📈 STRATEGIC_ANALYTICS_v1.0
 * Powering growth decisions through Geospatial Intelligence.
 */
const FounderAnalytics = () => {
  return (
    <div style={styles.container}>
      {/* --- STRATEGIC TOPLINE --- */}
      <div style={styles.grid3}>
        <div style={styles.statCard}>
          <Target size={18} color="#39ff14" />
          <h3>HOTSPOT_IDENTIFICATION</h3>
          <p>Ventura Harbor & Westlake Village showing 45% higher request density this week.</p>
        </div>
        <div style={styles.statCard}>
          <TrendingUp size={18} color="#39ff14" />
          <h3>MARKET_PENETRATION</h3>
          <p>Oxnard Industrial District: 12% growth. Marketing spend ROI: 4.2x.</p>
        </div>
        <div style={styles.statCard}>
          <DollarSign size={18} color="#39ff14" />
          <h3>AVG_REVENUE_PER_AREA</h3>
          <p>Thousand Oaks leading with $185/mission avg. Oxnard at $142/mission.</p>
        </div>
      </div>

      {/* --- GEOSPATIAL REVENUE HEATMAP --- */}
      <section style={styles.heatMapSection}>
        <div style={styles.sectionHeader}>
          <LocateFixed size={18} color="#39ff14" />
          <h3>REVENUE_DENSITY_HEATMAP (805_SECTOR)</h3>
        </div>
        <div style={styles.mockHeatMap}>
          {/* Legend for Founder Strategy */}
          <div style={styles.legend}>
            <div style={styles.legendItem}><span style={{...styles.dot, background: '#ff4444'}} /> HIGH_DEMAND (Marketing Focus)</div>
            <div style={styles.legendItem}><span style={{...styles.dot, background: '#39ff14'}} /> STABLE_REVENUE</div>
            <div style={styles.legendItem}><span style={{...styles.dot, background: '#444'}} /> UNDERSERVED (Growth Opp)</div>
          </div>
          {/* Map would be rendered here via Mapbox/Google Maps API */}
          <div style={styles.mapLabel}>CAMARILLO_REVENUE: $4.2K / wk</div>
          <div style={{...styles.mapLabel, top: '20%', left: '10%'}}>VENTURA_REVENUE: $8.9K / wk</div>
          <div style={{...styles.mapLabel, top: '60%', left: '80%'}}>THOUSAND_OAKS_REVENUE: $12.1K / wk</div>
        </div>
      </section>

      {/* --- ANALYTICS DATA TABLES --- */}
      <div style={styles.tableSection}>
        <table style={styles.table}>
          <thead>
            <tr style={styles.tHead}>
              <th>AREA_NAME</th>
              <th>REQ_INITIATED</th>
              <th>SUCCESS_RATE</th>
              <th>HOLD_TIME_AVG</th>
              <th>GROSS_PROFIT</th>
              <th>STRATEGIC_MARKETING_SCORE</th>
            </tr>
          </thead>
          <tbody>
            <tr style={styles.tRow}>
              <td>VENTURA_CENTRAL</td>
              <td>142</td>
              <td>94%</td>
              <td>2.4m</td>
              <td>$4,120</td>
              <td style={{color: '#39ff14'}}>HIGH_PROFIT (Sustain)</td>
            </tr>
            <tr style={styles.tRow}>
              <td>OXNARD_SHORES</td>
              <td>89</td>
              <td>76%</td>
              <td>8.1m</td>
              <td>$1,840</td>
              <td style={{color: '#ffaa00'}}>HIGH_DEMAND (Needs_Duo)</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

const styles = {
  container: { background: '#000', color: '#fff', padding: '40px', fontFamily: 'monospace' },
  grid3: { display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px', marginBottom: '40px' },
  statCard: { background: '#080808', border: '1px solid #111', padding: '25px', borderRadius: '15px' },
  heatMapSection: { background: '#080808', border: '1px solid #111', borderRadius: '25px', padding: '30px', marginBottom: '40px' },
  sectionHeader: { display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' },
  mockHeatMap: { height: '400px', background: '#030303', position: 'relative', borderRadius: '15px', border: '1px solid #111' },
  legend: { position: 'absolute', top: '20px', right: '20px', background: '#000', padding: '15px', borderRadius: '10px', fontSize: '9px', border: '1px solid #222' },
  legendItem: { display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '5px' },
  dot: { width: '8px', height: '8px', borderRadius: '50%' },
  mapLabel: { position: 'absolute', top: '40%', left: '40%', fontSize: '10px', background: '#000', padding: '5px 10px', border: '1px solid #39ff14', color: '#39ff14' },
  tableSection: { background: '#080808', padding: '20px', borderRadius: '20px' },
  table: { width: '100%', borderCollapse: 'collapse' },
  tHead: { textAlign: 'left', color: '#444', fontSize: '10px', borderBottom: '1px solid #111' },
  tRow: { borderBottom: '1px solid #050505', fontSize: '11px' }
};

export default FounderAnalytics;