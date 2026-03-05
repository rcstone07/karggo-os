import React, { useState } from 'react';
import { 
  ClipboardList, Clock, CheckCircle2, 
  AlertCircle, ChevronRight, Star, 
  TrendingUp, Shield 
} from 'lucide-react';

/**
 * 📊 ADMIN_MISSION_LOGS v4.2
 * Fixed: Style property collision error.
 * Features: Time-in-Status Tracker & Mover Transparency Scorecard.
 */
const AdminMissionLogs = () => {
  const [missions] = useState([
    { 
      id: 'K-90512', 
      item: 'Sectional Couch', 
      status: 'IN_TRANSIT', 
      timeInStatus: '00:42:15',
      partner: 'Titan_Hauling',
      score: 4.8,
      urgency: 'NORMAL'
    },
    { 
      id: 'K-90515', 
      item: 'Peloton Bike', 
      status: 'LOADING', 
      timeInStatus: '00:12:04',
      partner: 'Cyber_Movers',
      score: 4.2,
      urgency: 'HIGH'
    },
    { 
      id: 'K-88210', 
      item: 'Dining Table', 
      status: 'COMPLETED', 
      timeInStatus: '01:05:00',
      partner: 'Neo_Cargo',
      score: 5.0,
      urgency: 'NOMINAL'
    }
  ]);

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <div>
          <h1 style={styles.title}>MISSION_LOGS</h1>
          <p style={styles.subtitle}>Tracking live aggregation nodes across Sector 805.</p>
        </div>
        <div style={styles.statsRow}>
          <div style={styles.miniStat}>
            <span style={styles.statLabel}>AVG_COMPLETION</span>
            <span style={styles.statValue}>54m</span>
          </div>
          <div style={styles.miniStat}>
            <span style={styles.statLabel}>SUCCESS_RATE</span>
            {/* FIXED: Combined styles into a single object */}
            <span style={{...styles.statValue, color: '#39ff14'}}>98.2%</span>
          </div>
        </div>
      </header>

      <div style={styles.logTable}>
        <div style={styles.tableHeader}>
          <span style={{flex: 1.5}}>MISSION_ENTITY</span>
          <span style={{flex: 1}}>PARTNER_NODE</span>
          <span style={{flex: 1}}>TIME_IN_STATUS</span>
          <span style={{flex: 1}}>MOVER_SCORE</span>
          <span style={{flex: 0.5}}>ACTION</span>
        </div>

        {missions.map((mission) => (
          <div key={mission.id} style={styles.logRow}>
            {/* Entity Info */}
            <div style={{flex: 1.5, display: 'flex', alignItems: 'center', gap: '15px'}}>
              <div style={{
                ...styles.statusDot, 
                background: mission.status === 'IN_TRANSIT' ? '#39ff14' : 
                            mission.status === 'LOADING' ? '#ffaa00' : '#444' 
              }} />
              <div>
                <div style={styles.entityId}>{mission.id}</div>
                <div style={styles.entityName}>{mission.item}</div>
              </div>
            </div>

            {/* Partner Node */}
            <div style={{flex: 1}}>
              <div style={styles.partnerName}>{mission.partner}</div>
              <div style={styles.partnerTag}>VERIFIED_AGGREGATOR</div>
            </div>

            {/* Time-in-Status Tracker */}
            <div style={{flex: 1, display: 'flex', alignItems: 'center', gap: '8px'}}>
              <Clock size={12} color="#444" />
              <span style={styles.timerText}>{mission.timeInStatus}</span>
            </div>

            {/* Mover Transparency Scorecard */}
            <div style={{flex: 1}}>
              <div style={styles.scoreContainer}>
                <Star size={10} color="#39ff14" fill="#39ff14" />
                <span style={styles.scoreText}>{mission.score}</span>
                <div style={styles.scoreBar}>
                    <div style={{...styles.scoreFill, width: `${(mission.score / 5) * 100}%`}} />
                </div>
              </div>
            </div>

            {/* Actions */}
            <div style={{flex: 0.5, textAlign: 'right'}}>
              <button style={styles.detailBtn}><ChevronRight size={14} /></button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const styles = {
  container: { padding: '40px', color: '#fff' },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '40px' },
  title: { fontSize: '24px', fontWeight: '900', letterSpacing: '5px' },
  subtitle: { fontSize: '11px', color: '#444', marginTop: '10px', letterSpacing: '1px' },
  statsRow: { display: 'flex', gap: '40px' },
  miniStat: { textAlign: 'right' },
  statLabel: { fontSize: '9px', color: '#444', display: 'block', marginBottom: '8px', letterSpacing: '1px' },
  statValue: { fontSize: '22px', fontWeight: 'bold', fontFamily: 'monospace' },

  logTable: { background: '#050505', border: '1px solid #111', borderRadius: '20px', overflow: 'hidden' },
  tableHeader: { display: 'flex', padding: '20px 30px', background: '#080808', borderBottom: '1px solid #111', fontSize: '9px', color: '#333', fontWeight: 'bold', letterSpacing: '2px' },
  logRow: { display: 'flex', alignItems: 'center', padding: '25px 30px', borderBottom: '1px solid #0a0a0a', transition: '0.2s' },
  statusDot: { width: '6px', height: '6px', borderRadius: '50%', boxShadow: '0 0 10px rgba(57, 255, 20, 0.2)' },
  entityId: { fontSize: '10px', color: '#39ff14', fontWeight: 'bold', fontFamily: 'monospace' },
  entityName: { fontSize: '14px', fontWeight: 'bold', marginTop: '4px' },
  partnerName: { fontSize: '12px', color: '#eee' },
  partnerTag: { fontSize: '8px', color: '#333', marginTop: '4px', letterSpacing: '1px' },
  timerText: { fontSize: '12px', fontFamily: 'monospace', color: '#666' },
  
  scoreContainer: { display: 'flex', alignItems: 'center', gap: '8px' },
  scoreText: { fontSize: '11px', fontWeight: 'bold', color: '#eee' },
  scoreBar: { width: '60px', height: '2px', background: '#111', borderRadius: '2px', overflow: 'hidden' },
  scoreFill: { height: '100%', background: '#39ff14', boxShadow: '0 0 10px #39ff14' },
  
  detailBtn: { background: 'transparent', border: '1px solid #111', color: '#444', borderRadius: '8px', padding: '6px', cursor: 'pointer' }
};

export default AdminMissionLogs;