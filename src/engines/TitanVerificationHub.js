import React, { useState } from 'react';
import { 
  ShieldCheck, Upload, FileText, 
  CreditCard, CheckCircle, AlertCircle, 
  ChevronRight, Camera, Building2, User
} from 'lucide-react';

/**
 * 🛰️ TITAN_VERIFICATION_HUB_v1.0
 * Location: /src/engines/
 * Purpose: Automated onboarding for Drivers, Helpers, and Moving Cos.
 */
const TitanVerificationHub = ({ userType = 'SOLO_DRIVER' }) => {
  const [docs, setDocs] = useState({
    identity: { status: 'PENDING', label: 'GOVERNMENT_ID' },
    license: { status: 'EMPTY', label: 'DRIVER_LICENSE' },
    insurance: { status: 'EMPTY', label: 'LIABILITY_INSURANCE' },
    background: { status: 'EMPTY', label: 'BACKGROUND_CHECK_AUTH' },
    fleet: { status: 'EMPTY', label: 'FLEET_REGISTRATION' }, // For Moving Cos
  });

  const getProgress = () => {
    const total = userType === 'MOVING_COMPANY' ? 5 : 4;
    const completed = Object.values(docs).filter(d => d.status === 'CLEARED').length;
    return (completed / total) * 100;
  };

  return (
    <div style={styles.container}>
      {/* --- HUD HEADER --- */}
      <div style={styles.header}>
        <div style={styles.userTypeBadge}>
          {userType === 'MOVING_COMPANY' ? <Building2 size={14} /> : <User size={14} />}
          <span>{userType}_ONBOARDING</span>
        </div>
        <div style={styles.progressContainer}>
          <div style={styles.progressBar(getProgress())} />
        </div>
      </div>

      <div style={styles.content}>
        <h1 style={styles.title}>IDENTITY_ENCRYPTION_HUB</h1>
        <p style={styles.subtitle}>Upload required credentials to authorize your unit for 805 sector missions.</p>

        {/* --- DOCUMENT GRID --- */}
        <div style={styles.docGrid}>
          {Object.keys(docs).map((key) => {
            const doc = docs[key];
            if (key === 'fleet' && userType !== 'MOVING_COMPANY') return null;

            return (
              <div key={key} style={styles.docCard(doc.status)}>
                <div style={styles.docIcon}>
                  {doc.status === 'CLEARED' ? <CheckCircle color="#39ff14" size={20} /> : <FileText color="#444" size={20} />}
                </div>
                <div style={styles.docInfo}>
                  <span style={styles.docLabel}>{doc.label}</span>
                  <span style={styles.docStatus}>{doc.status}</span>
                </div>
                <button style={styles.uploadBtn}>
                  {doc.status === 'EMPTY' ? <Camera size={18} /> : <ChevronRight size={18} />}
                </button>
              </div>
            );
          })}
        </div>

        {/* --- BANKING LINK (STRIPE INTEGRATION PLACEHOLDER) --- */}
        <div style={styles.bankingCard}>
          <div style={styles.bankIcon}>
            <CreditCard color="#39ff14" />
          </div>
          <div style={styles.bankText}>
            <h4>SETTLEMENT_ROUTING</h4>
            <p>Link your banking credentials for instant mission payouts.</p>
          </div>
          <button style={styles.linkBtn}>LINK_ACCOUNT</button>
        </div>

        {/* --- FINAL SUBMISSION --- */}
        <div style={styles.footer}>
           <div style={styles.shieldMsg}>
              <ShieldCheck size={16} color="#39ff14" />
              <span>ALL_DATA_ENCRYPTED_AES_256</span>
           </div>
           <button 
             style={getProgress() === 100 ? styles.submitBtnActive : styles.submitBtnDisabled}
             disabled={getProgress() < 100}
           >
             INITIALIZE_UNIT_CLEARANCE
           </button>
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: { background: '#000', minHeight: '100vh', color: '#fff', fontFamily: 'monospace', padding: '30px' },
  header: { display: 'flex', flexDirection: 'column', gap: '20px', marginBottom: '40px' },
  userTypeBadge: { display: 'inline-flex', alignItems: 'center', gap: '10px', background: '#111', padding: '10px 20px', borderRadius: '10px', fontSize: '10px', border: '1px solid #222', width: 'fit-content' },
  progressContainer: { width: '100%', height: '4px', background: '#111', borderRadius: '2px', overflow: 'hidden' },
  progressBar: (width) => ({ width: `${width}%`, height: '100%', background: '#39ff14', transition: 'width 0.5s ease' }),

  content: { maxWidth: '500px', margin: '0 auto' },
  title: { fontSize: '20px', fontWeight: '900', letterSpacing: '2px', marginBottom: '10px' },
  subtitle: { fontSize: '11px', color: '#444', lineHeight: '1.6', marginBottom: '40px' },

  docGrid: { display: 'flex', flexDirection: 'column', gap: '15px', marginBottom: '40px' },
  docCard: (status) => ({
    background: '#080808', border: `1px solid ${status === 'CLEARED' ? '#39ff14' : '#111'}`,
    padding: '20px', borderRadius: '20px', display: 'flex', alignItems: 'center', gap: '20px'
  }),
  docIcon: { width: '40px', height: '40px', background: '#000', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center' },
  docInfo: { flex: 1 },
  docLabel: { display: 'block', fontSize: '12px', fontWeight: 'bold' },
  docStatus: { fontSize: '9px', color: '#444', marginTop: '4px' },
  uploadBtn: { background: 'transparent', border: 'none', color: '#39ff14', cursor: 'pointer' },

  bankingCard: { background: 'rgba(57,255,20,0.05)', border: '1px dashed #39ff14', padding: '25px', borderRadius: '24px', display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '40px' },
  bankIcon: { background: '#000', padding: '12px', borderRadius: '12px' },
  bankText: { flex: 1, h4: { margin: 0, fontSize: '12px' }, p: { margin: '5px 0 0 0', fontSize: '9px', color: '#444' } },
  linkBtn: { background: '#fff', color: '#000', border: 'none', padding: '8px 15px', borderRadius: '8px', fontSize: '10px', fontWeight: 'bold' },

  footer: { textAlign: 'center' },
  shieldMsg: { display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', fontSize: '10px', color: '#444', marginBottom: '20px' },
  submitBtnDisabled: { width: '100%', padding: '20px', background: '#111', color: '#333', border: 'none', borderRadius: '15px', fontWeight: '900', cursor: 'not-allowed' },
  submitBtnActive: { width: '100%', padding: '20px', background: '#39ff14', color: '#000', border: 'none', borderRadius: '15px', fontWeight: '900', cursor: 'pointer', boxShadow: '0 0 20px rgba(57,255,20,0.3)' }
};

export default TitanVerificationHub;