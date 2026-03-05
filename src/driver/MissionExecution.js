import React, { useState } from 'react';
import { 
  Users, UserPlus, MapPin, 
  Navigation, Phone, ShieldCheck, 
  ChevronRight, Camera, AlertCircle
} from 'lucide-react';

/**
 * 🛰️ MISSION_EXECUTION_v1.2 (Titan Duo Edition)
 * Standard dispatch: 1 Driver + 1 Helper always assigned.
 */
const MissionExecution = ({ helperName = "MARCUS_V", helperStatus = "ARRIVED" }) => {
  const [showHelperRequest, setShowHelperRequest] = useState(false);

  return (
    <div style={styles.container}>
      {/* --- TEAM STATUS HUD --- */}
      <div style={styles.teamBar}>
        <div style={styles.unit}>
          <div style={styles.dotActive} />
          <span>LEAD_DRIVER (YOU)</span>
        </div>
        <div style={styles.unit}>
          <div style={helperStatus === 'ARRIVED' ? styles.dotActive : styles.dotPending} />
          <span>TITAN_HELPER ({helperName})</span>
        </div>
      </div>

      <header style={styles.header}>
        <h2 style={styles.address}>2100_VICTORIA_AVE</h2>
        <p style={styles.subText}>OXNARD_SECTOR // SINGLE_ITEM_MISSION</p>
      </header>

      {/* --- THE "REQUEST HELPER" OVERDRIVE --- */}
      <div style={styles.actionGrid}>
        <button style={styles.navBtn}>
          <Navigation size={18} /> OPEN_MAPS
        </button>
        <button 
          style={styles.requestBtn} 
          onClick={() => setShowHelperRequest(true)}
        >
          <UserPlus size={18} /> REQUEST_HELPER
        </button>
      </div>

      {/* --- REINFORCEMENT MODAL (Conditional) --- */}
      {showHelperRequest && (
        <div style={styles.overlay}>
          <div style={styles.modal}>
            <AlertCircle color="#39ff14" size={32} />
            <h3 style={styles.modalTitle}>ADDITIONAL_LABOR_REQUIRED?</h3>
            <p style={styles.modalSub}>This will dispatch a 2nd Helper to your GPS coordinates. Founder-controlled rates apply.</p>
            <div style={styles.modalActions}>
              <button style={styles.confirmBtn}>CONFIRM_REQUEST</button>
              <button style={styles.cancelBtn} onClick={() => setShowHelperRequest(false)}>CANCEL</button>
            </div>
          </div>
        </div>
      )}

      {/* --- PHOTO VERIFICATION --- */}
      <div style={styles.photoZone}>
        <p style={styles.zoneLabel}>REQUIRED: DUO_CONDITION_SCAN</p>
        <div style={styles.camRow}>
          <button style={styles.camBtn}><Camera size={20} /> PRE_LOAD</button>
          <button style={styles.camBtn}><Camera size={20} /> POST_LOAD</button>
        </div>
      </div>

      <footer style={styles.footer}>
        <div style={styles.shield}>
          <ShieldCheck size={12} /> 2-PERSON_LIFT_PROTOCOL_ACTIVE
        </div>
        <button style={styles.mainAction}>
          START_TRANSIT_WITH_HELPER <ChevronRight size={20} />
        </button>
      </footer>
    </div>
  );
};

const styles = {
  container: { background: '#000', minHeight: '100vh', padding: '60px 20px', color: '#fff', fontFamily: 'monospace' },
  
  teamBar: { display: 'flex', gap: '20px', marginBottom: '40px', background: '#080808', padding: '15px', borderRadius: '15px', border: '1px solid #111' },
  unit: { display: 'flex', alignItems: 'center', gap: '8px', fontSize: '8px', fontWeight: 'bold' },
  dotActive: { width: '8px', height: '8px', borderRadius: '50%', background: '#39ff14', boxShadow: '0 0 10px #39ff14' },
  dotPending: { width: '8px', height: '8px', borderRadius: '50%', background: '#ffaa00' },

  header: { marginBottom: '30px' },
  address: { fontSize: '22px', fontWeight: '900', margin: 0 },
  subText: { fontSize: '10px', color: '#444', marginTop: '5px' },

  actionGrid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', marginBottom: '40px' },
  navBtn: { background: '#111', color: '#fff', border: '1px solid #222', padding: '15px', borderRadius: '12px', fontSize: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' },
  requestBtn: { background: 'rgba(57,255,20,0.1)', color: '#39ff14', border: '1px solid #39ff14', padding: '15px', borderRadius: '12px', fontSize: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', fontWeight: 'bold' },

  photoZone: { marginBottom: '40px' },
  zoneLabel: { fontSize: '9px', color: '#666', marginBottom: '15px', textAlign: 'center' },
  camRow: { display: 'flex', gap: '15px' },
  camBtn: { flex: 1, height: '80px', background: '#050505', border: '1px dashed #222', borderRadius: '15px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '10px', color: '#fff', fontSize: '9px' },

  overlay: { position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.9)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100, padding: '20px' },
  modal: { background: '#080808', padding: '30px', borderRadius: '25px', border: '1px solid #111', textAlign: 'center', maxWidth: '350px' },
  modalTitle: { fontSize: '16px', fontWeight: '900', margin: '20px 0 10px' },
  modalSub: { fontSize: '10px', color: '#444', lineHeight: '1.5', marginBottom: '25px' },
  modalActions: { display: 'flex', flexDirection: 'column', gap: '10px' },
  confirmBtn: { background: '#39ff14', color: '#000', border: 'none', padding: '15px', borderRadius: '12px', fontWeight: '900' },
  cancelBtn: { background: 'none', color: '#444', border: 'none', padding: '10px', fontSize: '10px' },

  footer: { position: 'fixed', bottom: '40px', left: '20px', right: '20px' },
  shield: { textAlign: 'center', fontSize: '8px', color: '#444', marginBottom: '15px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '5px' },
  mainAction: { width: '100%', background: '#39ff14', color: '#000', border: 'none', padding: '22px', borderRadius: '18px', fontWeight: '900', fontSize: '14px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', boxShadow: '0 10px 30px rgba(57,255,20,0.2)' }
};

export default MissionExecution;