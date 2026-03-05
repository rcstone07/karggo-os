import React, { useState, useEffect } from 'react';
import { 
  AlertCircle, 
  Clock, 
  UserCheck, 
  Zap, 
  ShieldAlert,
  ArrowRight
} from 'lucide-react';

/**
 * 🛰️ CONSENT_MONITOR_v1.0 [ADMIN_CORE]
 * Purpose: Real-time tracking of "Implicit Consent" windows in Sector 805.
 */
const ConsentMonitor = ({ activeOverrides = [] }) => {
  // Mock data for the 805 Sector
  const [pendingMissions, setPendingMissions] = useState([
    {
      id: "KRG-805-X1",
      customer: "John D. (Oxnard)",
      item: "Modular Sectional",
      originalPrice: 150.00,
      newPrice: 225.00,
      reason: "STAIR_SAFETY",
      timeLeft: 42,
      titanLead: "Vance"
    },
    {
      id: "KRG-805-V2",
      customer: "Sarah L. (Ventura)",
      item: "Commercial Safe",
      originalPrice: 200.00,
      newPrice: 350.00,
      reason: "HEAVY_LIFT",
      timeLeft: 12,
      titanLead: "Rodriguez"
    }
  ]);

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h3 style={styles.title}>LIVE_CONSENT_GATES</h3>
        <div style={styles.badge}>{pendingMissions.length} ACTIVE</div>
      </div>

      <div style={styles.list}>
        {pendingMissions.map((m) => (
          <div key={m.id} style={styles.missionCard}>
            <div style={styles.cardMain}>
              <div style={styles.info}>
                <span style={styles.missionId}>{m.id}</span>
                <span style={styles.customerName}>{m.customer}</span>
                <p style={styles.reason}>REASON: {m.reason}</p>
              </div>

              <div style={styles.financials}>
                <div style={styles.priceRow}>
                  <span style={styles.oldPrice}>${m.originalPrice}</span>
                  <ArrowRight size={12} color="#444" />
                  <span style={styles.newPrice}>${m.newPrice}</span>
                </div>
                <span style={styles.payoutTag}>+1 TITAN DISPATCHED</span>
              </div>
            </div>

            <div style={styles.timerBarContainer}>
              <div 
                style={{
                  ...styles.timerFill, 
                  width: `${(m.timeLeft / 60) * 100}%`,
                  backgroundColor: m.timeLeft < 15 ? '#ff3131' : '#39ff14'
                }} 
              />
              <div style={styles.timerText}>
                <Clock size={10} />
                <span>AUTO-EXECUTE IN {m.timeLeft}S</span>
              </div>
            </div>

            <div style={styles.adminActions}>
              <button style={styles.ghostBtn}>FREEZE_TIMER</button>
              <button style={styles.forceBtn}>FORCE_APPROVE</button>
            </div>
          </div>
        ))}
      </div>
      
      {pendingMissions.length === 0 && (
        <div style={styles.emptyState}>
          <UserCheck size={24} color="#222" />
          <p>ALL_SECTOR_CONSENTS_CLEARED</p>
        </div>
      )}
    </div>
  );
};

const styles = {
  container: { background: '#0a0a0a', borderRadius: '20px', border: '1px solid #111', padding: '20px', marginTop: '20px' },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' },
  title: { fontSize: '11px', letterSpacing: '2px', color: '#444', margin: 0 },
  badge: { fontSize: '9px', background: '#39ff14', color: '#000', padding: '2px 8px', borderRadius: '4px', fontWeight: 'bold' },
  
  list: { display: 'flex', flexDirection: 'column', gap: '15px' },
  missionCard: { background: '#000', border: '1px solid #1a1a1a', borderRadius: '15px', padding: '15px', position: 'relative', overflow: 'hidden' },
  cardMain: { display: 'flex', justifyContent: 'space-between', marginBottom: '15px' },
  
  info: { display: 'flex', flexDirection: 'column', gap: '4px' },
  missionId: { fontSize: '10px', color: '#39ff14', fontWeight: 'bold' },
  customerName: { fontSize: '13px', color: '#fff' },
  reason: { fontSize: '9px', color: '#666', margin: '4px 0 0 0' },

  financials: { textAlign: 'right' },
  priceRow: { display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '5px' },
  oldPrice: { fontSize: '12px', color: '#444', textDecoration: 'line-through' },
  newPrice: { fontSize: '14px', color: '#39ff14', fontWeight: 'bold' },
  payoutTag: { fontSize: '8px', color: '#222', background: '#111', padding: '2px 6px', borderRadius: '4px' },

  timerBarContainer: { height: '24px', background: '#111', borderRadius: '6px', position: 'relative', marginBottom: '15px', display: 'flex', alignItems: 'center', justifyContent: 'center' },
  timerFill: { position: 'absolute', left: 0, top: 0, bottom: 0, borderRadius: '6px', transition: 'width 1s linear, background-color 0.5s' },
  timerText: { position: 'relative', zIndex: 1, fontSize: '9px', fontWeight: 'bold', color: '#fff', display: 'flex', alignItems: 'center', gap: '6px' },

  adminActions: { display: 'flex', gap: '10px' },
  ghostBtn: { flex: 1, background: 'transparent', border: '1px solid #222', color: '#444', padding: '8px', borderRadius: '8px', fontSize: '9px', cursor: 'pointer' },
  forceBtn: { flex: 1, background: '#fff', border: 'none', color: '#000', padding: '8px', borderRadius: '8px', fontSize: '9px', fontWeight: 'bold', cursor: 'pointer' },

  emptyState: { textAlign: 'center', padding: '40px 0', opacity: 0.5, fontSize: '10px', letterSpacing: '2px' }
};

export default ConsentMonitor;