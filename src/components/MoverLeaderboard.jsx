import React, { useState } from 'react';
import { 
  Trophy, Star, TrendingUp, ShieldCheck, 
  Award, Zap, ChevronRight, Filter,
  Medal, Target, Crown
} from 'lucide-react';

/**
 * 🏆 MOVER_LEADERBOARD v2.0
 * Purpose: Gamified performance tracking and tier-based incentives.
 */
const MoverLeaderboard = () => {
  const [filter, setFilter] = useState('TOP_PERFORMERS');

  const titans = [
    { id: 1, name: 'Titan_Team_Alpha', rank: 1, rating: 4.98, missions: 412, reliability: '100%', badge: 'Elite', earnings: '$12.4k' },
    { id: 2, name: 'Cyber_Haul_Logic', rank: 2, rating: 4.92, missions: 385, reliability: '98%', badge: 'Pro', earnings: '$10.1k' },
    { id: 3, name: 'Neo_Cargo_Group', rank: 3, rating: 4.89, missions: 210, reliability: '99%', badge: 'Pro', earnings: '$8.2k' },
    { id: 4, name: 'Heavy_Lift_Kings', rank: 4, rating: 4.85, missions: 156, reliability: '95%', badge: 'Veteran', earnings: '$5.5k' },
  ];

  return (
    <div style={styles.container}>
      {/* 🎖️ TOP 3 PODIUM AREA */}
      <header style={styles.header}>
        <div style={styles.headerInfo}>
          <h2 style={styles.title}>TITAN_LEADERBOARD</h2>
          <p style={styles.subtitle}>SQUAD_PERFORMANCE_METRICS_v2.0</p>
        </div>
        <div style={styles.filterBar}>
          <Filter size={14} color="#333" />
          <button style={styles.filterBtn} onClick={() => setFilter('TOP_PERFORMERS')}>RANKING</button>
          <button style={styles.filterBtn} onClick={() => setFilter('RELIABILITY')}>RELIABILITY</button>
        </div>
      </header>

      <div style={styles.podium}>
        <div style={styles.podiumSpot}>
           <Medal size={24} color="#C0C0C0" />
           <div style={styles.podiumAvatar}>CHL</div>
           <span style={styles.podiumName}>CYBER_HAUL</span>
        </div>
        <div style={{...styles.podiumSpot, transform: 'translateY(-20px)'}}>
           <Crown size={32} color="#39ff14" />
           <div style={{...styles.podiumAvatar, borderColor: '#39ff14', width: '80px', height: '80px'}}>TTA</div>
           <span style={{...styles.podiumName, color: '#39ff14'}}>TEAM_ALPHA</span>
        </div>
        <div style={styles.podiumSpot}>
           <Medal size={24} color="#CD7F32" />
           <div style={styles.podiumAvatar}>NCG</div>
           <span style={styles.podiumName}>NEO_CARGO</span>
        </div>
      </div>

      {/* 📊 THE RANKING LIST */}
      <div style={styles.listContainer}>
        {titans.map((titan, index) => (
          <div key={titan.id} style={styles.titanRow}>
            <div style={styles.rankNum}>#{titan.rank}</div>
            
            <div style={styles.mainInfo}>
              <div style={styles.titanNameRow}>
                <span style={styles.titanName}>{titan.name}</span>
                {titan.badge === 'Elite' && <ShieldCheck size={12} color="#39ff14" />}
              </div>
              <div style={styles.statsRow}>
                <div style={styles.stat}><Star size={10} color="#ffaa00" /> {titan.rating}</div>
                <div style={styles.stat}><Target size={10} color="#444" /> {titan.missions} MISSIONS</div>
                <div style={styles.stat}><Zap size={10} color="#39ff14" /> {titan.reliability} RELIABILITY</div>
              </div>
            </div>

            <div style={styles.earningsBlock}>
               <span style={styles.earningsValue}>{titan.earnings}</span>
               <span style={styles.earningsLabel}>TOTAL_REV</span>
            </div>

            <button style={styles.inspectBtn}>
              <ChevronRight size={18} />
            </button>
          </div>
        ))}
      </div>

      {/* 📈 GROWTH INSIGHTS */}
      <div style={styles.insightCard}>
        <TrendingUp size={20} color="#39ff14" />
        <div>
          <h4 style={styles.insightTitle}>NETWORK_EFFICIENCY_INCREASE</h4>
          <p style={styles.insightText}>Top 10% of Titans are completing AI scans 14% faster this month.</p>
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: { padding: '40px', background: '#000', minHeight: '100vh', fontFamily: 'monospace', color: '#fff' },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '50px' },
  title: { fontSize: '24px', fontWeight: '900', letterSpacing: '4px', margin: 0 },
  subtitle: { fontSize: '10px', color: '#39ff14', marginTop: '10px', fontWeight: 'bold' },
  filterBar: { display: 'flex', gap: '15px', alignItems: 'center' },
  filterBtn: { background: 'transparent', border: '1px solid #111', color: '#444', padding: '8px 15px', borderRadius: '6px', fontSize: '9px', fontWeight: 'bold', cursor: 'pointer' },

  podium: { display: 'flex', justifyContent: 'center', alignItems: 'flex-end', gap: '30px', marginBottom: '60px', height: '180px' },
  podiumSpot: { display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px' },
  podiumAvatar: { width: '60px', height: '60px', borderRadius: '50%', background: '#080808', border: '2px solid #222', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '12px', fontWeight: 'bold', color: '#555' },
  podiumName: { fontSize: '9px', fontWeight: '900', letterSpacing: '1px', color: '#444' },

  listContainer: { display: 'flex', flexDirection: 'column', gap: '12px' },
  titanRow: { background: '#050505', border: '1px solid #111', padding: '20px', borderRadius: '20px', display: 'flex', alignItems: 'center', transition: '0.2s' },
  rankNum: { fontSize: '18px', fontWeight: '900', color: '#111', width: '50px' },
  mainInfo: { flex: 1 },
  titanNameRow: { display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' },
  titanName: { fontSize: '14px', fontWeight: 'bold', letterSpacing: '0.5px' },
  statsRow: { display: 'flex', gap: '20px' },
  stat: { fontSize: '9px', color: '#444', display: 'flex', alignItems: 'center', gap: '5px', fontWeight: 'bold' },
  
  earningsBlock: { textAlign: 'right', paddingRight: '30px', borderRight: '1px solid #111', marginRight: '20px' },
  earningsValue: { display: 'block', fontSize: '16px', fontWeight: '900', color: '#39ff14' },
  earningsLabel: { fontSize: '8px', color: '#222', fontWeight: 'bold' },
  
  inspectBtn: { background: 'transparent', border: 'none', color: '#222', cursor: 'pointer' },

  insightCard: { marginTop: '50px', background: 'rgba(57, 255, 20, 0.03)', border: '1px solid rgba(57, 255, 20, 0.1)', padding: '25px', borderRadius: '20px', display: 'flex', alignItems: 'center', gap: '20px' },
  insightTitle: { fontSize: '11px', fontWeight: '900', margin: 0, color: '#39ff14', letterSpacing: '1px' },
  insightText: { fontSize: '10px', color: '#555', marginTop: '5px' }
};

export default MoverLeaderboard;