import React, { useState } from 'react';
import { UserPlus, ShieldAlert, MapPin, Users, ChevronRight, X } from 'lucide-react';

/**
 * 🛰️ LABOR_OVERRIDE_v1.0
 * Allows the Lead Driver to scale mission from 2 up to 4 Titans in real-time.
 */
const LaborOverride = ({ currentMoverCount = 2, missionId = "KG-805-77" }) => {
  const [isExpanding, setIsExpanding] = useState(false);
  const [requestSent, setRequestSent] = useState(false);

  const handleExpansion = (newTotal) => {
    // Logic: Send real-time broadcast to the nearest available Helpers in the 805
    console.log(`Scaling mission ${missionId} to ${newTotal} Titans.`);
    setRequestSent(true);
    setTimeout(() => setIsExpanding(false), 3000);
  };

  return (
    <div style={styles.container}>
      {!isExpanding ? (
        <button style={styles.triggerBtn} onClick={() => setIsExpanding(true)}>
          <UserPlus size={18} /> REQUEST_ADDITIONAL_HELPER
        </button>
      ) : (
        <div style={styles.modalOverlay}>
          <div style={styles.modal}>
            <div style={styles.modalHeader}>
              <h3 style={styles.modalTitle}>SCALE_MISSION_LABOR</h3>
              <X size={20} onClick={() => setIsExpanding(false)} style={{cursor: 'pointer'}} />
            </div>

            <p style={styles.modalSub}>
              AI detected {currentMoverCount} Titans. Requesting more? 
              <span style={styles.capNote}>(Max Cap: 4)</span>
            </p>

            <div style={styles.optionGrid}>
              {[3, 4].map((count) => (
                <button 
                  key={count} 
                  style={styles.countBtn}
                  onClick={() => handleExpansion(count)}
                  disabled={count <= currentMoverCount}
                >
                  <Users size={16} /> {count}_PERSON_TEAM
                  <span style={styles.btnSub}>+{count - currentMoverCount} Helper(s)</span>
                </button>
              ))}
            </div>

            <div style={styles.proximityIntel}>
              <MapPin size={12} color="#39ff14" />
              <span>5_HELPERS_AVAILABLE_NEARBY (VENTURA_SECTOR)</span>
            </div>
          </div>
        </div>
      )}

      {requestSent && (
        <div style={styles.successToast}>
          <ShieldAlert size={14} /> REINFORCEMENTS_DISPATCHED_TO_GPS
        </div>
      )}
    </div>
  );
};

const styles = {
  container: { width: '100%', padding: '10px 0' },
  triggerBtn: { 
    width: '100%', 
    background: 'rgba(57,255,20,0.1)', 
    color: '#39ff14', 
    border: '1px solid #39ff14', 
    padding: '18px', 
    borderRadius: '15px', 
    fontWeight: '900', 
    fontSize: '11px', 
    display: 'flex', 
    alignItems: 'center', 
    justifyContent: 'center', 
    gap: '12px' 
  },
  modalOverlay: { position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.9)', zIndex: 500, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' },
  modal: { background: '#080808', border: '1px solid #111', borderRadius: '28px', padding: '30px', width: '100%', maxWidth: '380px' },
  modalHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' },
  modalTitle: { fontSize: '14px', fontWeight: '900', letterSpacing: '1px' },
  modalSub: { fontSize: '11px', color: '#666', marginBottom: '25px', lineHeight: '1.4' },
  capNote: { color: '#39ff14', marginLeft: '5px' },
  optionGrid: { display: 'flex', flexDirection: 'column', gap: '15px', marginBottom: '25px' },
  countBtn: { 
    background: '#000', 
    border: '1px solid #222', 
    color: '#fff', 
    padding: '20px', 
    borderRadius: '18px', 
    textAlign: 'left', 
    display: 'flex', 
    flexDirection: 'column', 
    gap: '5px' 
  },
  btnSub: { fontSize: '9px', color: '#39ff14', fontWeight: 'bold' },
  proximityIntel: { display: 'flex', alignItems: 'center', gap: '10px', fontSize: '9px', color: '#444', justifyContent: 'center' },
  successToast: { 
    position: 'fixed', 
    bottom: '100px', 
    left: '20px', 
    right: '20px', 
    background: '#39ff14', 
    color: '#000', 
    padding: '15px', 
    borderRadius: '12px', 
    fontSize: '10px', 
    fontWeight: '900', 
    textAlign: 'center', 
    display: 'flex', 
    alignItems: 'center', 
    justifyContent: 'center', 
    gap: '10px',
    boxShadow: '0 0 30px rgba(57,255,20,0.4)'
  }
};

export default LaborOverride;