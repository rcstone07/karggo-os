import React from 'react';
import { Truck, MapPin, Navigation, DollarSign, Clock, Package } from 'lucide-react';

const DriverDashboard = () => (
  <div style={styles.viewPadding}>
    <h1 style={styles.viewTitle}>DRIVER_TERMINAL // LEAD_OP</h1>
    
    <div style={styles.activeMissionCard}>
      <div style={styles.missionHeader}>
        <div style={styles.liveBadge}>LIVE_MISSION</div>
        <div style={styles.payout}>$85.00 <span style={{fontSize: '10px', color: '#333'}}>(YOUR_80%)</span></div>
      </div>
      
      <div style={styles.manifest}>
        <Package size={40} color="#39ff14" strokeWidth={1} />
        <div>
          <h2 style={{fontSize: '22px', margin: '0 0 5px 0', letterSpacing: '1px'}}>KING_SIZE_MATTRESS</h2>
          <div style={styles.locRow}><MapPin size={12}/> 402 VENTURA BLVD <span style={{color: '#39ff14'}}>→</span> 12 SYCAMORE ST</div>
        </div>
      </div>
      
      <div style={styles.actionRow}>
        <button style={styles.primeBtn}><Navigation size={16}/> START_NAVIGATION</button>
        <button style={styles.secBtn}>CONTACT_HELPER</button>
      </div>
    </div>

    <div style={styles.grid}>
      <div style={styles.miniCard}>
        <div style={styles.label}>DAILY_TAKE</div>
        <div style={styles.val}>$340.00</div>
      </div>
      <div style={styles.miniCard}>
        <div style={styles.label}>EST_COMPLETION</div>
        <div style={styles.val}>45 MIN</div>
      </div>
    </div>
  </div>
);

const styles = {
  viewPadding: { padding: '40px', color: '#fff', fontFamily: 'monospace' },
  viewTitle: { fontSize: '18px', letterSpacing: '4px', fontWeight: '900', marginBottom: '30px' },
  activeMissionCard: { background: '#080808', border: '1px solid #39ff14', padding: '30px', borderRadius: '12px', marginBottom: '25px', boxShadow: '0 0 30px rgba(57, 255, 20, 0.05)' },
  missionHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '25px' },
  liveBadge: { background: '#39ff14', color: '#000', padding: '4px 10px', fontSize: '9px', fontWeight: 'bold', borderRadius: '2px' },
  payout: { fontSize: '20px', fontWeight: 'bold', color: '#39ff14' },
  manifest: { display: 'flex', gap: '20px', alignItems: 'center', marginBottom: '30px', borderBottom: '1px solid #111', paddingBottom: '20px' },
  locRow: { fontSize: '11px', color: '#666', display: 'flex', alignItems: 'center', gap: '5px' },
  actionRow: { display: 'flex', gap: '15px' },
  primeBtn: { flex: 1, background: '#39ff14', border: 'none', color: '#000', padding: '15px', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' },
  secBtn: { flex: 1, background: 'transparent', border: '1px solid #222', color: '#eee', padding: '15px', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer' },
  grid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' },
  miniCard: { background: '#050505', border: '1px solid #111', padding: '20px', borderRadius: '8px' },
  label: { fontSize: '9px', color: '#444', letterSpacing: '2px', marginBottom: '5px' },
  val: { fontSize: '20px', fontWeight: 'bold' }
};

export default DriverDashboard;