import React from 'react';
import { 
  Star, ShieldCheck, Zap, Award, TrendingUp, 
  Clock, Users, ChevronRight, Target, HardHat 
} from 'lucide-react';

/**
 * 📊 MOVER_TRANSPARENCY_SCORECARD v2.0 [KARGGO_805_CORE]
 * Features: 2-4 Person Team Metrics, Sector 805 Leaderboard, & Time-in-Status Analytics
 */
const MoverScorecard = ({ stats = {} }) => {
  // Logic: Metrics are derived from the Founder's Admin Panel Performance Engine
  const metrics = {
    rating: stats.rating || 4.98,
    completionRate: stats.completionRate || "99.2%",
    titanRank: stats.titanRank || "ELITE_TEAM_LEAD",
    reliability: stats.reliability || 96,
    avgTimeInStatus: stats.avgTimeInStatus || "12m 45s", 
    sectorRank: stats.sectorRank || "#4",           
    teamEfficiency: "94%", // Efficiency when working in 2-4 man crews
    totalMissions: stats.totalMissions || 142
  };

  return (
    <div style={styles.container}>
      {/* 🎖️ RANK & LEADERBOARD POSITIONING */}
      <div style={styles.rankSection}>
        <div style={styles.leaderboardBadge}>SECTOR_805_RANK: {metrics.sectorRank}</div>
        <div style={styles.hexBadge}>
          <Award size={40} color="#000" />
        </div>
        <h2 style={styles.rankTitle}>{metrics.titanRank}</h2>
        <div style={styles.starRow}>
          {[...Array(5)].map((_, i) => (
            <Star key={i} size={16} fill={i < 5 ? "#39ff14" : "none"} color="#39ff14" />
          ))}
          <span style={styles.ratingNum}>{metrics.rating}</span>
        </div>
      </div>

      {/* 📈 PERFORMANCE TELEMETRY GRID */}
      <div style={styles.grid}>
        <div style={styles.metricCard}>
          <div style={styles.cardHeader}>
            <Zap size={14} color="#39ff14" />
            <p style={styles.metricLabel}>RELIABILITY_SCORE</p>
          </div>
          <h3 style={styles.metricValue}>{metrics.reliability}%</h3>
          <div style={styles.progressBar}>
            <div style={{...styles.progressFill, width: `${metrics.reliability}%`}}></div>
          </div>
        </div>

        <div style={styles.metricCard}>
          <div style={styles.cardHeader}>
            <Clock size={14} color="#39ff14" />
            <p style={styles.metricLabel}>AVG_TIME_IN_STATUS</p>
          </div>
          <h3 style={styles.metricValue}>{metrics.avgTimeInStatus}</h3>
          <p style={styles.subLabel}>SECTOR_AVG: 15m 10s</p>
        </div>

        <div style={styles.metricCard}>
          <div style={styles.cardHeader}>
            <Target size={14} color="#39ff14" />
            <p style={styles.metricLabel}>TEAM_EFFICIENCY</p>
          </div>
          <h3 style={styles.metricValue}>{metrics.teamEfficiency}</h3>
          <p style={styles.subLabel}>2-4 MAN COORDINATION</p>
        </div>

        <div style={styles.metricCard}>
          <div style={styles.cardHeader}>
            <TrendingUp size={14} color="#39ff14" />
            <p style={styles.metricLabel}>LIFETIME_MISSIONS</p>
          </div>
          <h3 style={styles.metricValue}>{metrics.totalMissions}</h3>
        </div>
      </div>

      {/* 🛋️ TEAM-SIZE CERTIFICATIONS (Titan Logic) */}
      <div style={styles.specialtySection}>
        <p style={styles.sectionLabel}>LIFT_CAPACITY_CERTIFICATIONS</p>
        <div style={styles.tagCloud}>
          <span style={styles.tagActive}>
            <Users size={12} /> TITAN_DUO (STANDARD)
          </span>
          <span style={styles.tagActive}>
            <HardHat size={12} /> TITAN_QUAD (HEAVY_LIFT)
          </span>
          <span style={styles.tag}>
            <ShieldCheck size={12} /> WHITE_GLOVE_805
          </span>
        </div>
      </div>

      {/* 📋 TRANSPARENCY FEEDBACK LOOP */}
      <div style={styles.feedbackSection}>
        <div style={styles.feedbackHeader}>
          <p style={styles.sectionLabel}>LATEST_MISSION_LOG</p>
          <span style={styles.viewAll}>FULL_TRANSCRIPT <ChevronRight size={10} /></span>
        </div>
        <div style={styles.reviewCard}>
          <p style={styles.reviewText}>
            "Efficient extraction. Team coordinated the sectional through a tight 805 hallway with zero damage. Payout received instantly."
          </p>
          <div style={styles.reviewFooter}>
            <span style={styles.reviewUser}>CLIENT_ID_OXNARD_82</span>
            <span style={styles.reviewDate}>14:30 PST</span>
          </div>
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: { padding: '20px', backgroundColor: '#000', color: '#fff', fontFamily: 'monospace', minHeight: '100vh' },
  rankSection: { textAlign: 'center', marginBottom: '40px', position: 'relative' },
  leaderboardBadge: { position: 'absolute', top: '-10px', right: '0', fontSize: '9px', background: '#39ff14', color: '#000', padding: '4px 10px', borderRadius: '4px', fontWeight: 'bold' },
  hexBadge: { width: '80px', height: '80px', backgroundColor: '#39ff14', margin: '0 auto 15px', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '20px', transform: 'rotate(45deg)', boxShadow: '0 0 20px rgba(57, 255, 20, 0.3)' },
  rankTitle: { fontSize: '18px', letterSpacing: '3px', color: '#39ff14', marginBottom: '10px', fontWeight: '900' },
  starRow: { display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '5px' },
  ratingNum: { marginLeft: '10px', fontSize: '14px', color: '#666' },
  grid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', marginBottom: '30px' },
  metricCard: { background: '#0a0a0a', padding: '18px', borderRadius: '15px', border: '1px solid #111' },
  cardHeader: { display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '10px' },
  metricLabel: { fontSize: '8px', color: '#444', letterSpacing: '1px', margin: 0 },
  metricValue: { fontSize: '18px', margin: 0, color: '#fff', fontWeight: 'bold' },
  subLabel: { fontSize: '7px', color: '#39ff14', marginTop: '5px', opacity: 0.6 },
  progressBar: { height: '3px', background: '#1a1a1a', marginTop: '12px', borderRadius: '2px' },
  progressFill: { height: '100%', background: '#39ff14', borderRadius: '2px', boxShadow: '0 0 10px #39ff14' },
  specialtySection: { marginBottom: '30px' },
  sectionLabel: { fontSize: '9px', color: '#444', letterSpacing: '2px', marginBottom: '15px' },
  tagCloud: { display: 'flex', flexWrap: 'wrap', gap: '10px' },
  tag: { padding: '8px 14px', border: '1px solid #222', color: '#444', fontSize: '9px', borderRadius: '4px', background: 'transparent', display: 'flex', alignItems: 'center', gap: '8px' },
  tagActive: { padding: '8px 14px', border: '1px solid #39ff14', color: '#39ff14', fontSize: '9px', borderRadius: '4px', background: 'rgba(57, 255, 20, 0.05)', display: 'flex', alignItems: 'center', gap: '8px' },
  feedbackSection: { background: '#050505', padding: '20px', borderRadius: '15px', border: '1px solid #111' },
  feedbackHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' },
  viewAll: { fontSize: '8px', color: '#39ff14', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px' },
  reviewCard: { borderLeft: '2px solid #39ff14', paddingLeft: '15px', background: 'rgba(255,255,255,0.02)', padding: '15px' },
  reviewText: { fontSize: '11px', fontStyle: 'italic', margin: '0 0 10px 0', lineHeight: '1.4', color: '#ccc' },
  reviewFooter: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  reviewUser: { fontSize: '8px', color: '#444' },
  reviewDate: { fontSize: '8px', color: '#222' }
};

export default MoverScorecard;