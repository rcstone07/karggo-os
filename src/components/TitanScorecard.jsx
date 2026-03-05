import React from 'react';
import { TrendingUp, TrendingDown, ShieldAlert, Clock, Star, Zap, Info } from 'lucide-react';

/**
 * 📊 TITAN_SCORECARD_OS v1.1
 * Location: /src/components/TitanScorecard.js
 * Feature: 2026 Weighted Performance Index (WPI)
 * Logic: Safety (40%) + Reliability (30%) + Satisfaction (30%)
 */
const TitanScorecard = ({ titanData }) => {
  
  const calculateScore = () => {
    // Safety: Protect against division by zero for new units
    const totalJobs = titanData?.totalJobs || 1; 
    const disputes = titanData?.disputes || 0;
    
    // Logic: Every dispute is a major hit to the 40% safety bracket
    const safety = Math.max(0, (1 - (disputes / (totalJobs * 0.2))) * 40); 
    const reliability = ((titanData?.onTimeRate || 0) / 100) * 30;
    const satisfaction = ((titanData?.avgRating || 0) / 5) * 30;
    
    return Math.round(safety + reliability + satisfaction);
  };

  const score = calculateScore();

  // 🛰️ RANK_DETERMINATION_LOGIC
  const getRankData = () => {
    if (score >= 95) return { label: 'RANK_S', color: '#39ff14', glow: '0 0 20px rgba(57,255,20,0.15)', text: 'ELITE_TITAN' };
    if (score >= 85) return { label: 'RANK_A', color: '#39ff14', glow: 'none', text: 'HIGH_PERFORMER' };
    if (score >= 70) return { label: 'RANK_B', color: '#ffaa00', glow: 'none', text: 'STANDARD_UNIT' };
    return { label: 'RANK_C', color: '#ff4444', glow: 'none', text: 'PROBATION_RISK' };
  };

  const rank = getRankData();

  if (!titanData) return <div style={{color: '#444', fontSize: '10px'}}>LOADING_TITAN_DATA...</div>;

  return (
    <div style={{...styles.card, boxShadow: rank.glow, borderColor: score < 70 ? '#ff4444' : '#1a1a1a'}}>
      <div style={styles.header}>
        <div style={{...styles.rankBadge, background: rank.color}}>
           {rank.label}
        </div>
        <h4 style={styles.titanName}>
          {titanData.name || "UNIT_UNKNOWN"} 
          <span style={styles.id}> #ID_{titanData.id?.substring(0,6) || "000"}</span>
        </h4>
      </div>

      <div style={styles.mainScoreRow}>
        <div style={styles.scoreCircle}>
          <h2 style={{...styles.scoreNumber, color: rank.color}}>{score}</h2>
          <span style={styles.scoreLabel}>PERFORMANCE_INDEX</span>
        </div>

        <div style={styles.metricsGrid}>
          <div style={styles.metricItem}>
            <ShieldAlert size={14} color={titanData.disputes > 0 ? "#ff4444" : "#444"} />
            <span>DISPUTES: <b style={{color: titanData.disputes > 0 ? "#ff4444" : "#fff"}}>{titanData.disputes}</b></span>
          </div>
          <div style={styles.metricItem}>
            <Clock size={14} color="#39ff14" />
            <span>ON_TIME: <b style={{color: '#fff'}}>{titanData.onTimeRate}%</b></span>
          </div>
          <div style={styles.metricItem}>
            <Star size={14} color="#39ff14" />
            <span>RATING: <b style={{color: '#fff'}}>{titanData.avgRating}</b></span>
          </div>
        </div>
      </div>

      <div style={styles.footer}>
        <div style={styles.trend}>
          {score >= 70 ? (
            <div style={{display:'flex', alignItems:'center', gap: '6px'}}>
              <TrendingUp size={14} color="#39ff14" />
              <span style={{color: '#39ff14', fontSize: '9px'}}>{rank.text}</span>
            </div>
          ) : (
            <div style={{display:'flex', alignItems:'center', gap: '6px'}}>
              <TrendingDown size={14} color="#ff4444" />
              <span style={{color: '#ff4444', fontSize: '9px'}}>{rank.text}</span>
            </div>
          )}
        </div>
        <div style={styles.missionCount}>
          <Zap size={10} color="#39ff14" />
          <span>{titanData.totalJobs} MISSIONS</span>
        </div>
      </div>
      
      <button 
        style={styles.actionBtn} 
        onMouseOver={(e) => {e.target.style.borderColor = '#39ff14'; e.target.style.color = '#39ff14'}}
        onMouseOut={(e) => {e.target.style.borderColor = '#222'; e.target.style.color = '#444'}}
      >
        OPEN_DOSSIER
      </button>
    </div>
  );
};

const styles = {
  card: { background: '#050505', border: '1px solid #1a1a1a', borderRadius: '24px', padding: '25px', width: '340px', fontFamily: 'monospace', position: 'relative', transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)' },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' },
  rankBadge: { color: '#000', fontSize: '10px', fontWeight: '900', padding: '4px 12px', borderRadius: '6px', letterSpacing: '1px' },
  titanName: { margin: 0, fontSize: '14px', color: '#fff', fontWeight: 'bold', display: 'flex', alignItems: 'center' },
  id: { color: '#222', fontSize: '9px', marginLeft: '8px', border: '1px solid #111', padding: '2px 5px', borderRadius: '4px' },
  mainScoreRow: { display: 'flex', alignItems: 'center', gap: '25px', marginBottom: '30px' },
  scoreCircle: { textAlign: 'center', borderRight: '1px solid #111', paddingRight: '25px', minWidth: '110px' },
  scoreNumber: { fontSize: '48px', margin: 0, fontWeight: '900', letterSpacing: '-3px' },
  scoreLabel: { fontSize: '7px', color: '#333', letterSpacing: '2px', marginTop: '8px', display: 'block', fontWeight: 'bold' },
  metricsGrid: { display: 'flex', flexDirection: 'column', gap: '12px' },
  metricItem: { display: 'flex', alignItems: 'center', gap: '12px', fontSize: '11px', color: '#555' },
  footer: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid #0f0f0f', paddingTop: '20px', marginBottom: '15px' },
  trend: { display: 'flex', alignItems: 'center', gap: '5px', fontWeight: '900', letterSpacing: '1px' },
  missionCount: { display: 'flex', alignItems: 'center', gap: '5px', fontSize: '9px', color: '#333', background: '#0a0a0a', padding: '4px 8px', borderRadius: '4px' },
  actionBtn: { width: '100%', background: 'transparent', border: '1px solid #222', color: '#444', fontSize: '10px', padding: '14px', borderRadius: '12px', cursor: 'pointer', fontWeight: 'bold', letterSpacing: '2px', transition: '0.3s' }
};

export default TitanScorecard;