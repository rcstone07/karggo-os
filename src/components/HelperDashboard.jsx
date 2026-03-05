import React from 'react';
import { Users, Box, Clock, Shield, Zap } from 'lucide-react';

const HelperDashboard = () => (
  <div style={styles.viewPadding}>
    <h1 style={styles.viewTitle}>HELPER_HUD // SUPPORT_OP</h1>

    <div style={styles.assignmentBox}>
      <div style={styles.label}>NEXT_PICKUP_SYNC</div>
      <div style={styles.syncDetails}>
        <div style={styles.driverInfo}>
            <Users size={24} color="#39ff14" />
            <div>
                <div style={styles.driverName}>MARCUS_V (LEAD)</div>
                <div style={styles.vehicle}>BLACK_FORD_F150</div>
            </div>
        </div>
        <div style={styles.timeInfo}>
            <Clock size={16} />
            <span>ARRIVING: 12:45 PM</span>
        </div>
      </div>
    </div>

    <div style={styles.statsRow}>
      <div style={styles.statCard}>
        <div style={styles.label}>LIFT_TOTAL (LBS)</div>
        <div style={styles.val}>2,400</div>
        <div style={styles.bar}><div style={{...styles.progress, width: '70%'}} /></div>
      </div>
      <div style={styles.statCard}>
        <div style={styles.label}>SESSION_EARNINGS</div>
        <div style={styles.val}>$120.00</div>
        <div style={styles.sub}>READY_FOR_ESCROW</div>
      </div>
    </div>

    <button style={styles.readyBtn}><Zap size={18}/> SIGNAL_READY_FOR_PICKUP</button>
  </div>
);

const styles = {
  viewPadding: { padding: '40px', color: '#fff', fontFamily: 'monospace' },
  viewTitle: { fontSize: '18px', letterSpacing: '4px', fontWeight: '900', marginBottom: '30px' },
  assignmentBox: { background: '#050505', borderLeft: '4px solid #39ff14', padding: '25px', borderRadius: '8px', marginBottom: '25px' },
  label: { fontSize: '9px', color: '#444', letterSpacing: '2px', marginBottom: '10px' },
  syncDetails: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  driverInfo: { display: 'flex', gap: '15px', alignItems: 'center' },
  driverName: { fontSize: '16px', fontWeight: 'bold' },
  vehicle: { fontSize: '10px', color: '#333' },
  timeInfo: { fontSize: '12px', color: '#39ff14', display: 'flex', alignItems: 'center', gap: '8px' },
  statsRow: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '25px' },
  statCard: { background: '#050505', border: '1px solid #111', padding: '20px', borderRadius: '8px' },
  val: { fontSize: '24px', fontWeight: 'bold', margin: '5px 0' },
  bar: { height: '2px', background: '#111', marginTop: '10px' },
  progress: { height: '100%', background: '#39ff14' },
  sub: { fontSize: '8px', color: '#39ff14' },
  readyBtn: { width: '100%', background: 'transparent', border: '1px solid #39ff14', color: '#39ff14', padding: '20px', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }
};

export default HelperDashboard;