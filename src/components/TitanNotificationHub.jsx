import React, { useState, useEffect } from 'react';
import { 
  Bell, Zap, MapPin, Clock, 
  ChevronRight, Check, X, Shield,
  Smartphone, Radio, Send
} from 'lucide-react';

/**
 * 📲 TITAN_DISPATCH_HUB
 * Simulates the real-time broadcast of missions to the fleet.
 * Includes "Ghost Dispatch" logic for marketplace aggregation.
 */
const TitanNotificationHub = () => {
  const [activeBroadcasts, setActiveBroadcasts] = useState([
    { 
      id: 'JOB_805_A', 
      item: 'King Size Mattress', 
      payout: '$85.00', 
      distance: '2.4 miles', 
      status: 'BROADCASTING',
      recipients: 5 
    },
    { 
      id: 'JOB_805_B', 
      item: 'Sectional Sofa (2-Person)', 
      payout: '$140.00', 
      distance: '0.8 miles', 
      status: 'ACCEPTED',
      recipients: 3 
    }
  ]);

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <div style={styles.headerTitle}>
          <Radio size={16} color="#39ff14" className="pulse-icon" />
          <span>REALTIME_DISPATCH_UPLINK</span>
        </div>
        <div style={styles.meta}>ACTIVE_BROADCASTS: {activeBroadcasts.length}</div>
      </header>

      <div style={styles.layout}>
        {/* --- SIMULATED MOBILE PREVIEW --- */}
        <div style={styles.phoneSection}>
          <div style={styles.phoneFrame}>
            <div style={styles.phoneScreen}>
              <div style={styles.phoneTopBar}>9:41</div>
              <div style={styles.notificationStack}>
                <div style={styles.pushNote}>
                  <div style={styles.noteHeader}>
                    <div style={styles.kLogo}>K</div>
                    <span style={styles.noteApp}>KARGGO_DISPATCH</span>
                    <span style={styles.noteTime}>now</span>
                  </div>
                  <div style={styles.noteBody}>
                    <strong>NEW MISSION DETECTED</strong>
                    <p>Heavy Lift: Sectional Sofa available in Sector 805 (Ventura). Est. Payout: $140.</p>
                  </div>
                  <div style={styles.noteActions}>
                    <button style={styles.noteBtnDecline}>DECLINE</button>
                    <button style={styles.noteBtnAccept}>ACCEPT</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div style={styles.phoneLabel}>TITAN_MOBILE_UI_PREVIEW</div>
        </div>

        {/* --- DISPATCH LOGS --- */}
        <div style={styles.logSection}>
          <div style={styles.logHeader}>TRANSMISSION_HISTORY</div>
          {activeBroadcasts.map(job => (
            <div key={job.id} style={styles.jobRow}>
              <div style={styles.jobInfo}>
                <div style={styles.jobId}>{job.id}</div>
                <div style={styles.jobItem}>{job.item}</div>
              </div>
              <div style={styles.jobStats}>
                <div style={styles.statLine}>PAYOUT: <span style={{color: '#39ff14'}}>{job.payout}</span></div>
                <div style={styles.statLine}>RECIPIENTS: {job.recipients} TITANS</div>
              </div>
              <div style={{
                ...styles.jobStatus,
                color: job.status === 'ACCEPTED' ? '#39ff14' : '#ffaa00'
              }}>
                {job.status}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: { padding: '40px', background: '#000', height: '100vh' },
  header: { display: 'flex', justifyContent: 'space-between', marginBottom: '40px', borderBottom: '1px solid #111', paddingBottom: '20px' },
  headerTitle: { display: 'flex', alignItems: 'center', gap: '12px', fontSize: '14px', fontWeight: 'bold', letterSpacing: '2px' },
  meta: { fontSize: '10px', color: '#444' },
  layout: { display: 'flex', gap: '60px', alignItems: 'flex-start' },
  
  /* PHONE UI STYLES */
  phoneSection: { display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px' },
  phoneFrame: { width: '300px', height: '600px', background: '#111', borderRadius: '40px', border: '8px solid #222', padding: '15px', position: 'relative', overflow: 'hidden', boxShadow: '0 0 50px rgba(57, 255, 20, 0.1)' },
  phoneScreen: { width: '100%', height: '100%', background: '#000', borderRadius: '25px', padding: '10px' },
  phoneTopBar: { textAlign: 'center', fontSize: '10px', fontWeight: 'bold', marginBottom: '20px' },
  notificationStack: { display: 'flex', flexDirection: 'column', gap: '10px' },
  pushNote: { background: 'rgba(20, 20, 20, 0.95)', border: '1px solid #333', borderRadius: '15px', padding: '15px', backdropFilter: 'blur(10px)' },
  noteHeader: { display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '10px' },
  kLogo: { width: '18px', height: '18px', background: '#39ff14', color: '#000', fontSize: '10px', fontWeight: 'bold', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '4px' },
  noteApp: { fontSize: '9px', fontWeight: 'bold', color: '#666' },
  noteTime: { fontSize: '9px', color: '#333', marginLeft: 'auto' },
  noteBody: { fontSize: '11px', lineHeight: '1.4', marginBottom: '15px' },
  noteActions: { display: 'flex', gap: '10px' },
  noteBtnAccept: { flex: 1, background: '#39ff14', border: 'none', padding: '8px', borderRadius: '6px', fontSize: '10px', fontWeight: 'bold', cursor: 'pointer' },
  noteBtnDecline: { flex: 1, background: '#222', color: '#fff', border: 'none', padding: '8px', borderRadius: '6px', fontSize: '10px', fontWeight: 'bold', cursor: 'pointer' },
  phoneLabel: { fontSize: '10px', color: '#444', letterSpacing: '2px' },

  /* LOG STYLES */
  logSection: { flex: 1, background: '#050505', borderRadius: '20px', border: '1px solid #111', padding: '30px' },
  logHeader: { fontSize: '10px', color: '#444', fontWeight: 'bold', marginBottom: '25px', letterSpacing: '1px' },
  jobRow: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '20px', borderBottom: '1px solid #111', transition: '0.2s' },
  jobId: { fontSize: '9px', color: '#333', marginBottom: '5px' },
  jobItem: { fontSize: '13px', fontWeight: 'bold' },
  jobStats: { textAlign: 'right' },
  statLine: { fontSize: '10px', color: '#444', marginBottom: '4px' },
  jobStatus: { fontSize: '10px', fontWeight: 'bold', minWidth: '100px', textAlign: 'right', letterSpacing: '1px' }
};

export default TitanNotificationHub;