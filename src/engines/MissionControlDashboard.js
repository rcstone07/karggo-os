import React, { useState, useEffect } from 'react';
import { 
  Activity, Users, Clock, AlertCircle, 
  MapPin, ChevronRight, Zap, Shield,
  MoreVertical, CheckCircle2
} from 'lucide-react';

/**
 * 🛰️ MISSION_CONTROL_DASHBOARD_v1.0 [AUTO_PILOT_MONITOR]
 * Purpose: 100% automated oversight of 805 Sector Missions.
 * Feature: AI-Flagging for missions failing the "2-Person" or "Time" constraints.
 */
const MissionControlDashboard = () => {
  const [activeMissions] = useState([
    { 
      id: 'MSG-882', 
      item: 'L-SECTIONAL_COUCH', 
      status: 'IN_TRANSIT', 
      timer: '00:22:14',
      personnel: ['D_WICK', 'H_CONNOR'], // Rule Met: 2 People
      risk: 'LOW',
      location: 'WESTLAKE_VILLAGE'
    },
    { 
      id: 'MSG-901', 
      item: 'VINTAGE_ARM_DROIRE', 
      status: 'LOADING', 
      timer: '00:45:00', // ALERT: Too long in "Loading"
      personnel: ['D_STARK'], // ALERT: Missing Helper!
      risk: 'CRITICAL',
      location: 'THOUSAND_OAKS'
    },
    { 
      id: 'MSG-772', 
      item: 'PELOTON_BIKE', 
      status: 'ARRIVED', 
      timer: '00:05:10',
      personnel: ['D_PARKER', 'H_ROGERS'],
      risk: 'LOW',
      location: 'CAMARILLO'
    }
  ]);

  const styles = {
    container: { background: '#000', minHeight: '100vh', padding: '40px', color: '#fff', fontFamily: 'monospace' },
    header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px', borderBottom: '1px solid #111', paddingBottom: '20px' },
    
    // STATS BAR
    statsBar: { display: 'flex', gap: '20px', marginBottom: '40px' },
    statBox: { background: '#080808', border: '1px solid #111', padding: '20px', borderRadius: '15px', flex: 1 },
    
    // MISSION TABLE
    table: { width: '100%', borderCollapse: 'collapse' },
    row: (risk) => ({
      background: risk === 'CRITICAL' ? 'rgba(255,49,49,0.02)' : '#000',
      borderBottom: '1px solid #111',
      transition: '0.3s'
    }),
    cell: { padding: '25px 20px', fontSize: '12px' },
    
    // UI ELEMENTS
    badge: (risk) => ({
      fontSize: '9px', fontWeight: '900', padding: '4px 8px', borderRadius: '4px',
      background: risk === 'CRITICAL' ? '#ff3131' : '#39ff14',
      color: '#000'
    }),
    personnelTag: (missing) => ({
      fontSize: '10px', color: missing ? '#ff3131' : '#888',
      display: 'flex', alignItems: 'center', gap: '5px', marginBottom: '4px'
    })
  };

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <div style={{display: 'flex', alignItems: 'center', gap: '15px'}}>
          <Activity size={24} color="#39ff14" />
          <h1 style={{fontSize: '18px', letterSpacing: '2px', margin: 0}}>805_AUTO_PILOT_MONITOR</h1>
        </div>
        <div style={{fontSize: '10px', color: '#444'}}>SYSTEM_STATUS: <span style={{color: '#39ff14'}}>OPTIMAL</span></div>
      </header>

      {/* --- QUICK LOOK --- */}
      <div style={styles.statsBar}>
        <div style={styles.statBox}>
          <span style={{fontSize: '9px', color: '#444'}}>ACTIVE_MISSIONS</span>
          <div style={{fontSize: '24px', fontWeight: 'bold', marginTop: '5px'}}>28</div>
        </div>
        <div style={styles.statBox}>
          <span style={{fontSize: '9px', color: '#444'}}>PENDING_HELPERS</span>
          <div style={{fontSize: '24px', fontWeight: 'bold', color: '#ff3131', marginTop: '5px'}}>01</div>
        </div>
        <div style={styles.statBox}>
          <span style={{fontSize: '9px', color: '#444'}}>AVG_COMPLETION</span>
          <div style={{fontSize: '24px', fontWeight: 'bold', marginTop: '5px'}}>42_MIN</div>
        </div>
      </div>

      {/* --- LIVE MISSION FEED --- */}
      <div style={{background: '#080808', border: '1px solid #111', borderRadius: '24px', overflow: 'hidden'}}>
        <table style={styles.table}>
          <thead>
            <tr style={{background: '#000', borderBottom: '1px solid #111'}}>
              <th style={{...styles.cell, textAlign: 'left', color: '#444'}}>MISSION_IDENTIFIER</th>
              <th style={{...styles.cell, textAlign: 'left', color: '#444'}}>TEAM_COMPOSITION</th>
              <th style={{...styles.cell, textAlign: 'left', color: '#444'}}>STATUS / TIMER</th>
              <th style={{...styles.cell, textAlign: 'left', color: '#444'}}>RISK_LEVEL</th>
              <th style={{...styles.cell, textAlign: 'right', color: '#444'}}>COMMAND</th>
            </tr>
          </thead>
          <tbody>
            {activeMissions.map((m) => (
              <tr key={m.id} style={styles.row(m.risk)}>
                <td style={styles.cell}>
                  <div style={{fontWeight: 'bold'}}>{m.item}</div>
                  <div style={{fontSize: '10px', color: '#444'}}>{m.id} // {m.location}</div>
                </td>
                <td style={styles.cell}>
                  {m.personnel.map((p, i) => (
                    <div key={i} style={styles.personnelTag(false)}>
                      <Shield size={10} color="#39ff14" /> {p}
                    </div>
                  ))}
                  {m.personnel.length < 2 && (
                    <div style={styles.personnelTag(true)}>
                      <AlertCircle size={10} /> MISSING_HELPER
                    </div>
                  )}
                </td>
                <td style={styles.cell}>
                  <div style={{display: 'flex', alignItems: 'center', gap: '8px'}}>
                    <div style={{width: '6px', height: '6px', borderRadius: '50%', background: '#39ff14'}} />
                    {m.status}
                  </div>
                  <div style={{fontSize: '11px', color: '#888', marginTop: '5px'}}><Clock size={10} inline /> {m.timer}</div>
                </td>
                <td style={styles.cell}>
                  <span style={styles.badge(m.risk)}>{m.risk}</span>
                </td>
                <td style={{...styles.cell, textAlign: 'right'}}>
                  <button style={{background: 'transparent', border: 'none', color: '#444', cursor: 'pointer'}}>
                    <MoreVertical size={18} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default MissionControlDashboard;