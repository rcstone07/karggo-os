import React, { useState } from 'react';
import { 
  Camera, CheckCircle2, AlertCircle, 
  Lock, Unlock, DollarSign, Image as ImageIcon,
  UserX, MapPin
} from 'lucide-react';

/**
 * 🛰️ AUTO_SETTLEMENT_ENFORCER_v1.0
 * Purpose: Automated Proof-of-Delivery (PoD) verification.
 * Rule: 3 Photos required if customer is unavailable.
 */
const AutoSettlementEnforcer = ({ missionId, customerPresent }) => {
  const [photos, setPhotos] = useState([]);
  const [isLocked, setIsLocked] = useState(true);

  // Requirement Logic
  const requiredCount = customerPresent ? 1 : 3;
  const isComplete = photos.length >= requiredCount;

  const styles = {
    container: { background: '#080808', border: '1px solid #111', padding: '30px', borderRadius: '24px', width: '400px' },
    header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' },
    photoGrid: { display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '10px', marginBottom: '25px' },
    photoSlot: { height: '80px', background: '#000', border: '1px dotted #222', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center' },
    statusBox: (locked) => ({
      background: locked ? 'rgba(255,49,49,0.05)' : 'rgba(57,255,20,0.05)',
      padding: '15px', borderRadius: '12px', border: locked ? '1px solid #ff3131' : '1px solid #39ff14',
      display: 'flex', alignItems: 'center', gap: '12px', fontSize: '11px'
    })
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <span style={{fontSize: '10px', color: '#444'}}>MISSION_ID: {missionId}</span>
        {!customerPresent && <div style={{fontSize: '9px', color: '#ff3131', background: 'rgba(255,49,49,0.1)', padding: '4px 8px', borderRadius: '4px'}}>CUSTOMER_UNAVAILABLE</div>}
      </div>

      <h3 style={{fontSize: '14px', marginBottom: '10px'}}>REQUIRED_PROOF_OF_DELIVERY</h3>
      <p style={{fontSize: '10px', color: '#666', marginBottom: '20px'}}>
        {customerPresent 
          ? "Standard completion: 1 photo of delivered item required." 
          : "Protocol 805-B: 3 photos of items at address required for unattended delivery."}
      </p>

      <div style={styles.photoGrid}>
        {[...Array(3)].map((_, i) => (
          <div key={i} style={styles.photoSlot}>
            {photos[i] ? <CheckCircle2 size={18} color="#39ff14" /> : <Camera size={18} color="#111" />}
          </div>
        ))}
      </div>

      <div style={styles.statusBox(isLocked)}>
        {isComplete ? <Unlock size={18} color="#39ff14" /> : <Lock size={18} color="#ff3131" />}
        <div>
          <span style={{fontWeight: 'bold', display: 'block'}}>{isComplete ? "PAYOUT_AUTHORIZED" : "PAYOUT_LOCKED"}</span>
          <span style={{color: isComplete ? '#39ff14' : '#ff3131'}}>{photos.length} / {requiredCount} SCANS_UPLOADED</span>
        </div>
      </div>
      
      {isComplete && (
        <button style={{width: '100%', background: '#39ff14', color: '#000', border: 'none', padding: '15px', borderRadius: '12px', fontWeight: '900', marginTop: '20px', cursor: 'pointer'}}>
          FINALIZE_AND_SETTLE
        </button>
      )}
    </div>
  );
};

export default AutoSettlementEnforcer;