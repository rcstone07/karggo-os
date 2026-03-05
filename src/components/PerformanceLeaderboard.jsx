import React from 'react';
import { Trophy, Medal, Target, Flame } from 'lucide-react';

const PerformanceLeaderboard = () => {
  // Mocking the top performers in the 805 Sector
  const titans = [
    { id: 1, name: "TITAN_OAK", missions: 142, earnings: 8420.50, rank: 1, streak: true },
    { id: 2, name: "VENTURA_VAN", missions: 128, earnings: 7150.00, rank: 2, streak: true },
    { id: 3, name: "KARGGO_KNG", missions: 115, earnings: 6890.25, rank: 3, streak: false },
    { id: 4, name: "OXNARD_ACE", missions: 98, earnings: 5400.00, rank: 4, streak: false },
    { id: 5, name: "CAM_CRUISER", missions: 85, earnings: 4920.10, rank: 5, streak: false },
  ];

  return (
    <div style={styles.container}>
      <div style={styles.headerRow}>
        <Trophy color="#39ff14" size={24} />
        <h2 style={styles.title}>SECTOR_805_RANKINGS</h2>
      </div>

      <div style={styles.list}>
        {titans.map((titan) => (
          <div key={titan.id} style={titan.rank === 1 ? styles.topTitan : styles.titanRow}>
            <div style={styles.leftSide}>
              <span style={styles.rankNum}>#{titan.rank}</span>
              <div>
                <p style={styles.titanName}>
                  {titan.name} {titan.streak && <Flame size={12} color="#ff4500" fill="#ff4500" style={{display:'inline'}} />}
                </p>
                <p style={styles.subStats}>{titan.missions} MISSIONS_COMPLETED</p>
              </div>
            </div>
            <div style={styles.rightSide}>
              <p style={styles.earnings}>${titan.earnings.toLocaleString()}</p>
              <p style={styles.label}>75%_NET</p>
            </div>
          </div>
        ))}
      </div>

      <div style={styles.infoBox}>
        <Target size={16} color="#39ff14" />
        <p style={styles.infoText}>Top 3 Titans get priority access to "Heavy Load" bonuses.</p>
      </div>
    </div>
  );
};

const styles = {
  container: { padding: '20px', backgroundColor: '#000', fontFamily: 'monospace' },
  headerRow: { display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '25px' },
  title: { fontSize: '14px', letterSpacing: '2px', color: '#fff', margin: 0 },
  list: { display: 'flex', flexDirection: 'column', gap: '10px' },
  titanRow: { 
    display: 'flex', justifyContent: 'space-between', alignItems: 'center', 
    background: '#0a0a0a', padding: '15px', borderRadius: '12px', border: '1px solid #1a1a1a' 
  },
  topTitan: { 
    display: 'flex', justifyContent: 'space-between', alignItems: 'center', 
    background: 'rgba(57, 255, 20, 0.05)', padding: '15px', borderRadius: '12px', border: '1px solid #39ff14' 
  },
  leftSide: { display: 'flex', alignItems: 'center', gap: '15px' },
  rankNum: { fontSize: '18px', fontWeight: 'bold', color: '#444' },
  titanName: { fontSize: '13px', color: '#fff', margin: 0, fontWeight: 'bold' },
  subStats: { fontSize: '9px', color: '#666', margin: '2px 0 0 0' },
  rightSide: { textAlign: 'right' },
  earnings: { fontSize: '14px', color: '#39ff14', margin: 0, fontWeight: 'bold' },
  label: { fontSize: '8px', color: '#444', margin: 0 },
  infoBox: { 
    marginTop: '30px', padding: '15px', background: '#111', borderRadius: '10px', 
    display: 'flex', gap: '10px', alignItems: 'center' 
  },
  infoText: { fontSize: '10px', color: '#888', margin: 0 }
};

export default PerformanceLeaderboard;