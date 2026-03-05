import React, { useState } from 'react';
import { Camera, ShieldCheck, PenTool, AlertCircle, CheckCircle2 } from 'lucide-react';

/**
 * 🛡️ CHAIN_OF_CUSTODY_v1.0
 * Purpose: Pre-lift damage verification and liability sign-off.
 */
const ChainOfCustody = ({ onVerified }) => {
  const [photosTaken, setPhotosTaken] = useState(0);
  const [isSigned, setIsSigned] = useState(false);

  const handleVerification = () => {
    if (photosTaken >= 4 && isSigned) {
      onVerified(); // Triggers mission start in the engine
    }
  };

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <ShieldCheck color="#39ff14" size={24} />
        <h2 style={styles.title}>PRE_LIFT_VERIFICATION</h2>
      </header>

      {/* 1. PHOTO EVIDENCE (4-POINT SCAN) */}
      <div style={styles.section}>
        <div style={styles.labelGroup}>
          <span style={styles.step}>STEP_01</span>
          <h3 style={styles.sectionTitle}>4_POINT_CONDITION_SCAN</h3>
        </div>
        <p style={styles.desc}>Capture all angles to document pre-existing defects.</p>
        <div style={styles.photoGrid}>
          {[1, 2, 3, 4].map((i) => (
            <div key={i} style={photosTaken >= i ? styles.photoBoxActive : styles.photoBox} onClick={() => setPhotosTaken(i)}>
              {photosTaken >= i ? <CheckCircle2 size={16} color="#39ff14" /> : <Camera size={16} color="#444" />}
            </div>
          ))}
        </div>
      </div>

      {/* 2. CUSTOMER HANDSHAKE */}
      <div style={styles.section}>
        <div style={styles.labelGroup}>
          <span style={styles.step}>STEP_02</span>
          <h3 style={styles.sectionTitle}>LIABILITY_SIGN_OFF</h3>
        </div>
        <div style={styles.legalBox}>
          <p>By signing, the Customer confirms the item condition is accurately documented. Karggo Titans are cleared for transport under Sector 805 Insurance Gating.</p>
        </div>
        <div style={styles.signatureArea} onClick={() => setIsSigned(true)}>
          {isSigned ? <span style={styles.signedText}>SECURE_DIGITAL_SIGNATURE_RECORDED</span> : <><PenTool size={16} /> <span>TAP_TO_SIGN_ID_0442</span></>}
        </div>
      </div>

      <button 
        style={(photosTaken >= 4 && isSigned) ? styles.startBtnActive : styles.startBtn}
        onClick={handleVerification}
      >
        COMMENCE_TITAN_LIFT
      </button>
    </div>
  );
};

const styles = {
  container: { background: '#080808', border: '1px solid #111', borderRadius: '30px', padding: '30px', color: '#fff', fontFamily: 'monospace' },
  header: { display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '30px', borderBottom: '1px solid #111', paddingBottom: '20px' },
  title: { fontSize: '14px', fontWeight: '900', letterSpacing: '2px' },
  section: { marginBottom: '35px' },
  labelGroup: { display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' },
  step: { fontSize: '8px', background: '#39ff14', color: '#000', padding: '2px 6px', borderRadius: '4px', fontWeight: '900' },
  sectionTitle: { fontSize: '12px', fontWeight: 'bold' },
  desc: { fontSize: '10px', color: '#666', marginBottom: '15px' },
  photoGrid: { display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '10px' },
  photoBox: { aspectRatio: '1/1', background: '#000', border: '1px dashed #222', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' },
  photoBoxActive: { aspectRatio: '1/1', background: '#000', border: '1px solid #39ff14', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center' },
  legalBox: { background: '#000', padding: '15px', borderRadius: '12px', border: '1px solid #111', fontSize: '9px', color: '#888', lineHeight: '1.4', marginBottom: '15px' },
  signatureArea: { height: '60px', background: '#000', border: '1px solid #222', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', fontSize: '10px', color: '#444', cursor: 'pointer' },
  signedText: { color: '#39ff14', fontWeight: 'bold' },
  startBtn: { width: '100%', background: '#111', color: '#444', border: 'none', padding: '20px', borderRadius: '15px', fontWeight: '900' },
  startBtnActive: { width: '100%', background: '#39ff14', color: '#000', border: 'none', padding: '20px', borderRadius: '15px', fontWeight: '900', cursor: 'pointer', boxShadow: '0 0 20px rgba(57,255,20,0.3)' }
};

export default ChainOfCustody;