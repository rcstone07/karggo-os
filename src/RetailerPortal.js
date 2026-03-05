import React, { useState } from 'react';
import { 
  Store, Plus, truck, Package, 
  History, Clock, CheckCircle, Send 
} from 'lucide-react';

const RetailerPortal = () => {
  const [activeMissions, setActiveMissions] = useState([
    { id: 'KRG-TX-88', item: 'L-Sectional', status: 'TITAN_EN_ROUTE', customer: 'Sarah J.' },
    { id: 'KRG-TX-92', item: 'Dining Table', status: 'PENDING_PICKUP', customer: 'Mike R.' }
  ]);

  return (
    <div style={styles.container}>
      {/* --- RETAIL HEADER --- */}
      <header style={styles.header}>
        <div style={styles.storeInfo}>
          <div style={styles.storeIcon}><Store size={20} /></div>
          <div>
            <h1 style={styles.storeName}>WEST_ELM_VENTURA</h1>
            <span style={styles.partnerID}>PARTNER_ID: #WE-805</span>
          </div>
        </div>
        <button style={styles.newMissionBtn}>
          <Plus size={18} /> NEW_DELIVERY_REQUEST
        </button>
      </header>

      <div style={styles.dashboardGrid}>
        {/* --- ACTIVE DELIVERIES --- */}
        <section style={styles.mainCard}>
          <div style={styles.cardHeader}>
            <Clock size={16} color="#39ff14" />
            <h3>ACTIVE_STORE_MISSIONS</h3>
          </div>
          
          <div style={styles.missionList}>
            {activeMissions.map((m) => (
              <div key={m.id} style={styles.missionRow}>
                <div style={styles.missionInfo}>
                  <span style={styles.mID}>{m.id}</span>
                  <span style={styles.mItem}>{m.item}</span>
                  <span style={styles.mCustomer}>FOR: {m.customer}</span>
                </div>
                <div style={styles.statusGroup}>
                   <div style={styles.statusPulse} />
                   <span style={styles.statusText}>{m.status}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* --- PARTNER STATS (Your Revenue Driver) --- */}
        <aside style={styles.statsSidebar}>
          <div style={styles.statMiniCard}>
            <span style={styles.statLabel}>MISSIONS_THIS_MONTH</span>
            <span style={styles.statValue}>42</span>
          </div>
          <div style={styles.statMiniCard}>
            <span style={styles.statLabel}>AVG_PICKUP_TIME</span>
            <span style={styles.statValue}>18_MIN</span>
          </div>
          <div style={styles.statMiniCard}>
            <span style={{...styles.statLabel, color: '#39ff14'}}>TOTAL_REVENUE_GENERATED</span>
            <span style={{...styles.statValue, color: '#39ff14'}}>$7,560</span>
          </div>
        </aside>
      </div>

      {/* --- QUICK ACTIONS --- */}
      <footer style={styles.quickActions}>
        <div style={styles.actionItem}><Package size={16} /> <span>INVENTORY_LOG</span></div>
        <div style={styles.actionItem}><History size={16} /> <span>PAST_DELIVERIES</span></div>
        <div style={styles.actionItem}><Send size={16} /> <span>CONTACT_KARGGO_OPS</span></div>
      </footer>
    </div>
  );
};

const styles = {
  container: { backgroundColor: '#000', minHeight: '100vh', color: '#fff', fontFamily: 'monospace', padding: '40px' },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px', borderBottom: '1px solid #111', paddingBottom: '30px' },
  storeInfo: { display: 'flex', alignItems: 'center', gap: '20px' },
  storeIcon: { width: '45px', height: '45px', background: '#39ff14', color: '#000', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center' },
  storeName: { fontSize: '18px', fontWeight: 'bold', margin: 0, letterSpacing: '1px' },
  partnerID: { fontSize: '10px', color: '#444' },
  newMissionBtn: { background: '#fff', color: '#000', border: 'none', padding: '12px 24px', borderRadius: '10px', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' },

  dashboardGrid: { display: 'grid', gridTemplateColumns: '1fr 300px', gap: '30px' },
  mainCard: { background: '#050505', border: '1px solid #111', borderRadius: '24px', padding: '30px' },
  cardHeader: { display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '30px', borderBottom: '1px solid #0f0f0f', paddingBottom: '15px' },
  missionList: { display: 'flex', flexDirection: 'column', gap: '15px' },
  missionRow: { background: '#0a0a0a', padding: '20px', borderRadius: '15px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', border: '1px solid #111' },
  missionInfo: { display: 'flex', flexDirection: 'column', gap: '4px' },
  mID: { fontSize: '9px', color: '#39ff14' },
  mItem: { fontSize: '14px', fontWeight: 'bold' },
  mCustomer: { fontSize: '10px', color: '#444' },
  statusGroup: { display: 'flex', alignItems: 'center', gap: '10px', background: '#000', padding: '8px 15px', borderRadius: '30px', border: '1px solid #111' },
  statusPulse: { width: '6px', height: '6px', background: '#39ff14', borderRadius: '50%', boxShadow: '0 0 10px #39ff14' },
  statusText: { fontSize: '9px', fontWeight: 'bold' },

  statsSidebar: { display: 'flex', flexDirection: 'column', gap: '15px' },
  statMiniCard: { background: '#080808', border: '1px solid #111', padding: '20px', borderRadius: '20px' },
  statLabel: { display: 'block', fontSize: '8px', color: '#444', marginBottom: '10px', letterSpacing: '1px' },
  statValue: { fontSize: '20px', fontWeight: 'bold' },

  quickActions: { position: 'fixed', bottom: '30px', left: '40px', right: '40px', display: 'flex', gap: '40px', justifyContent: 'center', borderTop: '1px solid #111', paddingTop: '20px' },
  actionItem: { display: 'flex', alignItems: 'center', gap: '10px', fontSize: '10px', color: '#444', cursor: 'pointer' }
};

export default RetailerPortal;