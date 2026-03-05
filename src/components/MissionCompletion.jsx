import React, { useState } from 'react';
import { 
  Camera, CheckCircle2, AlertCircle, MapPin, 
  UserX, ShieldCheck, Image as ImageIcon, Scan,
  ArrowRight, Landmark
} from 'lucide-react';

/**
 * 🛰️ MISSION_COMPLETION_ENGINE v1.0
 * Logic:
 * - Customer Available: Standard Sign-off
 * - Customer Missing: 3-Photo/Scan Verification Requirement
 * - Role: Verification & Payout Trigger
 */
const MissionCompletion = ({ missionId = "KRG-805-ALPHA", crewSize = 3 }) => {
  const [isCustomerPresent, setIsCustomerPresent] = useState(true);
  const [verificationPhotos, setVerificationPhotos] = useState([]);
  const [missionLocked, setMissionLocked] = useState(false);

  // Requirement: 3 photos if customer is missing
  const isProofComplete = isCustomerPresent || verificationPhotos.length >= 3;

  const handlePhotoUpload = () => {
    if (verificationPhotos.length < 3) {
      // Simulating a photo capture/upload
      const newPhoto = `PHOTO_00${verificationPhotos.length + 1}`;
      setVerificationPhotos([...verificationPhotos, newPhoto]);
    }
  };

  const finalizeMission = () => {
    if (isProofComplete) {
      setMissionLocked(true);
      console.log(`MISSION_${missionId}_COMPLETED: Finalizing Payout for ${crewSize}M Crew.`);
    }
  };

  return (
    <div style={styles.completionWrapper}>
      <div style={styles.header}>
        <div style={styles.headerTitle}>
          <CheckCircle2 size={18} color="#39ff14" />
          <span>MISSION_FINALIZATION_HUB</span>
        </div>
        <div style={styles.missionTag}>{missionId}</div>
      </div>

      <div style={styles.mainContent}>
        {/* --- CUSTOMER STATUS TOGGLE --- */}
        <div 
          style={{
            ...styles.statusToggle, 
            borderColor: isCustomerPresent ? '#39ff14' : '#ffaa00'
          }}
          onClick={() => setIsCustomerPresent(!isCustomerPresent)}
        >
          {isCustomerPresent ? (
            <div style={styles.statusInner}><ShieldCheck size={20} /> CUSTOMER_PRESENT_FOR_DELIVERY</div>
          ) : (
            <div style={styles.statusInner}><UserX size={20} color="#ffaa00" /> CUSTOMER_UNAVAILABLE_AT_SITE</div>
          )}
        </div>

        {/* --- PROOF OF DELIVERY SECTION --- */}
        <div style={styles.proofSection}>
          <div style={styles.sectionLabel}>
            {isCustomerPresent 
              ? "REQUIRED: CUSTOMER_SIGNATURE_SCAN" 
              : "REQUIRED: 3_PHOTO_VISUAL_VERIFICATION"}
          </div>

          {!isCustomerPresent && (
            <div style={styles.photoGrid}>
              {[0, 1, 2].map((index) => (
                <div 
                  key={index} 
                  style={{
                    ...styles.photoSlot,
                    borderColor: verificationPhotos[index] ? '#39ff14' : '#111',
                    background: verificationPhotos[index] ? 'rgba(57,255,20,0.05)' : '#080808'
                  }}
                  onClick={handlePhotoUpload}
                >
                  {verificationPhotos[index] ? (
                    <ImageIcon size={24} color="#39ff14" />
                  ) : (
                    <Camera size={24} color="#222" />
                  )}
                  <span style={styles.slotLabel}>
                    {verificationPhotos[index] ? `VERIFIED_${index + 1}` : `TAKE_PHOTO_0${index + 1}`}
                  </span>
                </div>
              ))}
            </div>
          )}

          {isCustomerPresent && (
            <div style={styles.signaturePad}>
               <Scan size={40} color="#39ff14" />
               <span style={{fontSize: '10px', color: '#333'}}>READY_FOR_BIOMETRIC_OR_DIGITAL_SIGN</span>
            </div>
          )}
        </div>

        {/* --- COMPLETION ACTION --- */}
        <div style={styles.footer}>
          {!isProofComplete && !isCustomerPresent && (
            <div style={styles.warningBox}>
              <AlertCircle size={14} />
              <span>LOG: MUST SUBMIT 3 PHOTOS TO COMPLETE WITHOUT CUSTOMER</span>
            </div>
          )}

          <button 
            style={{
              ...styles.finishBtn,
              opacity: isProofComplete ? 1 : 0.4,
              cursor: isProofComplete ? 'pointer' : 'not-allowed'
            }}
            disabled={!isProofComplete || missionLocked}
            onClick={finalizeMission}
          >
            {missionLocked ? 'MISSION_ARCHIVED_&_PAID' : 'FINALIZE_MISSION_UP_LINK'}
            <ArrowRight size={16} />
          </button>
        </div>
      </div>

      {missionLocked && (
        <div style={styles.successOverlay}>
           <div style={styles.successCard}>
              <Landmark size={40} color="#39ff14" />
              <h3 style={{margin: '20px 0 10px 0'}}>PAYMENT_TRIGGERED</h3>
              <p style={{fontSize: '10px', color: '#444'}}>CREDITING: DRIVER + {crewSize - 1} HELPERS</p>
           </div>
        </div>
      )}
    </div>
  );
};

const styles = {
  completionWrapper: { background: '#000', color: '#fff', padding: '30px', borderRadius: '32px', border: '1px solid #111', maxWidth: '500px', margin: '20px auto', fontFamily: 'monospace', position: 'relative', overflow: 'hidden' },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' },
  headerTitle: { display: 'flex', alignItems: 'center', gap: '10px', fontSize: '12px', fontWeight: 'bold' },
  missionTag: { background: '#111', padding: '5px 10px', borderRadius: '4px', fontSize: '10px', color: '#39ff14' },
  statusToggle: { background: '#050505', border: '1px solid', padding: '20px', borderRadius: '16px', cursor: 'pointer', transition: '0.3s' },
  statusInner: { display: 'flex', alignItems: 'center', gap: '15px', fontSize: '12px', fontWeight: 'bold' },
  proofSection: { marginTop: '30px' },
  sectionLabel: { fontSize: '9px', color: '#333', marginBottom: '15px', letterSpacing: '1px' },
  photoGrid: { display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '10px' },
  photoSlot: { height: '100px', border: '1px dashed #222', borderRadius: '12px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '10px', cursor: 'pointer' },
  slotLabel: { fontSize: '8px', color: '#444', fontWeight: 'bold' },
  signaturePad: { height: '120px', background: '#050505', border: '1px solid #111', borderRadius: '12px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '15px' },
  footer: { marginTop: '40px' },
  warningBox: { display: 'flex', alignItems: 'center', gap: '10px', background: 'rgba(255, 170, 0, 0.1)', color: '#ffaa00', padding: '12px', borderRadius: '8px', fontSize: '9px', marginBottom: '20px' },
  finishBtn: { width: '100%', background: '#39ff14', color: '#000', border: 'none', padding: '18px', borderRadius: '14px', fontWeight: '900', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '15px', fontSize: '12px' },
  successOverlay: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.95)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 10 },
  successCard: { textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center' }
};

export default MissionCompletion;