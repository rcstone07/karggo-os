import React from 'react';
import { BarChart3, TrendingUp, Zap, Clock, ShieldCheck } from 'lucide-react';

/**
 * 🛰️ KARGGO_ANALYTICS_v1.0
 * Responsive data engine for Titans, Companies, and Admins.
 */
const AnalyticsCore = ({ userTier }) => {
  return (
    <div style={styles.container}>
      {/* --- TOP LEVEL METRICS --- */}
      <div style={styles.statsRow}>
        <div style={styles.statCard}>
          <span style={styles.statLabel}>TOTAL_REVENUE</span>
          <span style={styles.statValue}>$12,450.00</span>
          <div style={styles.trendUp}>+12.5% <TrendingUp size={12}/></div>
        </div>
        <div style={styles.statCard}>
          <span style={styles.statLabel}>MISSION_SUCCESS</span>
          <span style={styles.statValue}>99.2%</span>
          <div style={styles.tag}>PINNACLE_GRADE</div>
        </div>
        <div style={styles.statCard}>
          <span style={styles.statLabel}>ACTIVE_TITANS</span>
          <span style={styles.statValue}>42</span>
          <div style={styles.tag}>805_SECTOR</div>
        </div>
      </div>

      {/* --- VISUAL DATA SECTION --- */}
      <div style={styles.chartArea}>
        <div style={styles.chartHeader}>
          <h3>MISSION_VELOCITY_PREDICTION</h3>
          <p>AI-driven forecast for the next 72 hours in Ventura County.</p>
        </div>
        
        {/* Placeholder for 3D/Canvas Chart */}
        <div style={styles.chartPlaceholder}>
          <BarChart3 size={40} color="#39ff14" opacity={0.2} />
          <span style={styles.chartText}>LIVE_DATA_STREAM_ACTIVE</span>
        </div>
      </div>

      {/* --- TIER-SPECIFIC INSIGHTS --- */}
      {userTier === 'COMPANY' && (
        <div style={styles.rosterAnalytics}>
          <h4 style={styles.subTitle}>CREW_PERFORMANCE_LEADERBOARD</h4>
          {[1, 2, 3].map(i => (
            <div key={i} style={styles.leaderRow}>
              <div style={styles.leaderInfo}>
                <div style={styles.avatar} />
                <span>Titan_Unit_{i}09</span>
              </div>
              <div style={styles.leaderStats}>
                <Zap size={12} color="#39ff14" /> 98% Efficiency
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

const styles = {
  container: { background: '#000', padding: '20px', borderRadius: '30px', border: '1px solid #111', color: '#fff', fontFamily: 'monospace' },
  statsRow: { display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '15px', marginBottom: '30px' },
  statCard: { background: '#080808', padding: '20px', borderRadius: '20px', border: '1px solid #1a1a1a', display: 'flex', flexDirection: 'column' },
  statLabel: { fontSize: '8px', color: '#444', letterSpacing: '1px', marginBottom: '8px' },
  statValue: { fontSize: '20px', fontWeight: '900', color: '#39ff14' },
  trendUp: { fontSize: '9px', color: '#39ff14', marginTop: '10px', display: 'flex', alignItems: 'center', gap: '5px' },
  tag: { fontSize: '7px', background: '#111', padding: '3px 6px', borderRadius: '4px', marginTop: '10px', alignSelf: 'flex-start' },

  chartArea: { background: 'linear-gradient(180deg, #050505 0%, #000 100%)', border: '1px solid #111', padding: '25px', borderRadius: '24px', marginBottom: '30px' },
  chartHeader: { marginBottom: '40px' },
  chartPlaceholder: { height: '150px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', border: '1px dashed #111', borderRadius: '15px' },
  chartText: { fontSize: '8px', color: '#222', marginTop: '10px' },

  leaderRow: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px', borderBottom: '1px solid #080808' },
  leaderInfo: { display: 'flex', alignItems: 'center', gap: '10px', fontSize: '11px' },
  avatar: { width: '24px', height: '24px', borderRadius: '50%', background: '#111' },
  leaderStats: { fontSize: '10px', color: '#39ff14', display: 'flex', alignItems: 'center', gap: '5px' }
};

export default AnalyticsCore;