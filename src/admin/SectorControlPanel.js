import React, { useState } from 'react';
import { 
  Settings, Users, DollarSign, Activity, 
  Map, ShieldAlert, TrendingUp, Sliders 
} from 'lucide-react';

/**
 * 🛰️ SECTOR_805_ADMIN_CONTROL v1.0
 * Purpose: Founder-level override for Revenue, Payouts, and Titan Ranking.
 */
const SectorControlPanel = () => {
  const [platformFee, setPlatformFee] = useState(15); // Dynamic % control
  const [activeSector, setActiveSector] = useState("805_VENTURA");

  const topTitans = [
    { id: 1, name: "Vance", rank: "#1", score: 99.8, status: "ON_MISSION" },
    { id: 2, name: "Miller", rank: "#2", score: 98.2, status: "AVAILABLE" },
    { id: 3, name: "Rodriguez", rank: "#3", score: 97.5, status: "OFFLINE" }
  ];

  return (
    <div style={styles.container}>
      {/* --- HEADER: SECTOR STATUS --- */}
      <header style={styles.header}>
        <div>
          <h1 style={styles.sectorTitle}>SECTOR_COMMAND: {activeSector}</h1>
          <p style={styles.sub}>KARGGO_OS_KERNEL_v2.0_LIVE</p>
        </div>
        <div style={styles.pulseBox}>
          <Activity size={16} color="#39ff14" />
          <span>SYSTEM_HEALTH: OPTIMAL</span>
        </div>
      </header>

      <div style={styles.mainGrid}>
        {/* --- COLUMN 1: REVENUE CONTROLLER --- */}
        <section style={styles.card}>
          <div style={styles.cardHeader}>
            <DollarSign size={20} color="#39ff14" />
            <h3>REVENUE_CONTROLLER</h3>
          </div>
          <div style={styles.sliderContainer}>
            <div style={styles.statRow}>
              <span>KARGGO_TAKE (C-CORP)</span>
              <span style={styles.highlight}>{platformFee}%</span>
            </div>
            <input 
              type="range" 
              min="5" 
              max="35" 
              value={platformFee} 
              onChange={(e) => setPlatformFee(e.target.value)}
              style={styles.slider}
            />
            <div style={styles.statRow}>
              <span>MOVER_POOL_SHARE</span>
              <span>{100 - platformFee}%</span>
            </div>
          </div>
          <button style={styles.applyBtn}>PUSH_GLOBAL_UPDATE</button>
        </section>

        {/* --- COLUMN 2: TITAN LEADERBOARD --- */}
        <section style={styles.card}>
          <div style={styles.cardHeader}>
            <TrendingUp size={20} color="#39ff14" />
            <h3>TOP_TITANS_805</h3>
          </div>
          {topTitans.map(titan => (
            <div key={titan.id} style={styles.titanRow}>
              <span style={styles.rank}>{titan.rank}</span>
              <div style={styles.titanInfo}>
                <span style={styles.name}>{titan.name}</span>
                <span style={styles.score}>EFFICIENCY: {titan.score}%</span>
              </div>
              <div style={{
                ...styles.statusDot, 
                backgroundColor: titan.status === 'ON_MISSION' ? '#39ff14' : '#444'
              }} />
            </div>
          ))}
          <button style={styles.ghostBtn}>VIEW_FULL_LEADERBOARD</button>
        </section>

        {/* --- COLUMN 3: AGGREGATOR FLEET STATS --- */}
        <section style={styles.card}>
          <div style={styles.cardHeader}>
            <Users size={20} color="#39ff14" />
            <h3>FLEET_COMPOSITION</h3>
          </div>
          <div style={styles.fleetStat}>
            <span>SOLO_DRIVERS:</span> <span style={styles.white}>42</span>
          </div>
          <div style={styles.fleetStat}>
            <span>HELPERS:</span> <span style={styles.white}>89</span>
          </div>
          <div style={styles.fleetStat}>
            <span>MOVING_COMPANIES:</span> <span style={styles.white}>12</span>
          </div>
          <div style={styles.fleetStat}>
            <span>ACTIVE_DUOS:</span> <span style={styles.green}>24</span>
          </div>
        </section>
      </div>

      {/* --- LIVE SECTOR MAP MOCK --- */}
      <div style={styles.mapMock}>
        <Map size={24} color="#39ff14" />
        <span>RADAR_OVERLAY_ACTIVE: OXNARD / VENTURA / CAMARILLO</span>
      </div>
    </div>
  );
};

const styles = {
  container: { background: '#000', minHeight: '100vh', padding: '40px', color: '#fff', fontFamily: 'monospace' },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px', borderBottom: '1px solid #111', paddingBottom: '20px' },
  sectorTitle: { fontSize: '24px', letterSpacing: '4px', margin: 0, fontWeight: '900' },
  sub: { fontSize: '10px', color: '#444', marginTop: '5px' },
  pulseBox: { display: 'flex', alignItems: 'center', gap: '10px', fontSize: '12px', color: '#39ff14' },
  
  mainGrid: { display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '25px', marginBottom: '25px' },
  card: { background: '#080808', border: '1px solid #111', padding: '25px', borderRadius: '20px' },
  cardHeader: { display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '25px' },
  
  sliderContainer: { marginBottom: '25px' },
  statRow: { display: 'flex', justifyContent: 'space-between', fontSize: '11px', color: '#666', marginBottom: '10px' },
  highlight: { color: '#39ff14', fontWeight: 'bold' },
  slider: { width: '100%', accentColor: '#39ff14', cursor: 'pointer', marginBottom: '15px' },
  
  titanRow: { display: 'flex', alignItems: 'center', gap: '15px', padding: '12px 0', borderBottom: '1px solid #111' },
  rank: { fontSize: '12px', color: '#39ff14', fontWeight: 'bold' },
  titanInfo: { flex: 1, display: 'flex', flexDirection: 'column' },
  name: { fontSize: '12px', fontWeight: 'bold' },
  score: { fontSize: '9px', color: '#444' },
  statusDot: { width: '8px', height: '8px', borderRadius: '50%' },

  fleetStat: { display: 'flex', justifyContent: 'space-between', fontSize: '12px', color: '#444', padding: '10px 0', borderBottom: '1px solid #111' },
  white: { color: '#fff' },
  green: { color: '#39ff14', fontWeight: 'bold' },

  applyBtn: { width: '100%', padding: '15px', background: '#39ff14', border: 'none', borderRadius: '10px', fontWeight: 'bold', cursor: 'pointer' },
  ghostBtn: { width: '100%', padding: '15px', background: 'transparent', border: '1px solid #222', color: '#444', borderRadius: '10px', fontWeight: 'bold', cursor: 'pointer', marginTop: '10px' },
  
  mapMock: { background: '#080808', height: '150px', borderRadius: '20px', border: '1px solid #111', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '15px', color: '#39ff14', fontSize: '10px', letterSpacing: '2px' }
};

export default SectorControlPanel;