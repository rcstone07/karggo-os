import React, { useState } from 'react';
import { 
  ShieldCheck, Upload, FileText, Check, 
  Lock, Camera, User, CreditCard 
} from 'lucide-react';

/**
 * 🔒 ONBOARDING_FLOW v1.0
 * Purpose: Secure document collection for Drivers & Helpers.
 * Status: Jobs remain locked until Admin clearance.
 */
const OnboardingFlow = ({ role = "DRIVER" }) => {
  const [step, setStep] = useState(1);
  const [uploads, setUploads] = useState({
    id: false,
    license: false,
    insurance: role === "DRIVER", // Helpers don't need vehicle insurance
    background: false
  });

  const handleUpload = (type) => {
    // Simulated upload logic
    setUploads(prev => ({ ...prev, [type]: true }));
  };

  const isComplete = Object.values(uploads).every(v => v === true);

  return (
    <div style={styles.container}>
      <div style={styles.glassCard}>
        <header style={styles.header}>
          <div style={styles.stepIndicator}>STEP_0{step}_OF_03</div>
          <h1 style={styles.title}>{role}_REGISTRATION</h1>
          <p style={styles.subtitle}>Identity & Liability Verification Required.</p>
        </header>

        {step === 1 && (
          <div style={styles.section}>
            <h3 style={styles.sectionTitle}><User size={16}/> PERSONAL_PROFILE</h3>
            <input style={styles.input} placeholder="FULL_LEGAL_NAME" />
            <input style={styles.input} placeholder="SSN_OR_TAX_ID (ENCRYPTED)" type="password" />
            <button style={styles.nextBtn} onClick={() => setStep(2)}>CONTINUE_TO_DOCS</button>
          </div>
        )}

        {step === 2 && (
          <div style={styles.section}>
            <h3 style={styles.sectionTitle}><FileText size={16}/> DOCUMENT_UPLINK</h3>
            
            <UploadRow 
              label="GOVERNMENT_ID" 
              done={uploads.id} 
              onAction={() => handleUpload('id')} 
            />
            <UploadRow 
              label="DRIVERS_LICENSE" 
              done={uploads.license} 
              onAction={() => handleUpload('license')} 
            />
            {role === "DRIVER" && (
              <UploadRow 
                label="COMMERCIAL_INSURANCE" 
                done={uploads.insurance} 
                onAction={() => handleUpload('insurance')} 
              />
            )}
            <UploadRow 
              label="BGC_AUTHORIZATION" 
              done={uploads.background} 
              onAction={() => handleUpload('background')} 
            />

            <button 
              style={{...styles.nextBtn, opacity: isComplete ? 1 : 0.3}} 
              disabled={!isComplete}
              onClick={() => setStep(3)}
            >
              SUBMIT_FOR_CLEARANCE
            </button>
          </div>
        )}

        {step === 3 && (
          <div style={styles.pendingState}>
            <div style={styles.radarPulse}>
              <ShieldCheck size={48} color="#39ff14" />
            </div>
            <h2 style={styles.pendingTitle}>VETTING_IN_PROGRESS</h2>
            <p style={styles.pendingText}>
              Your documents have been encrypted and sent to the KARGGO_ADMIN for review. 
              The Mission Board will unlock once your background check is cleared.
            </p>
            <div style={styles.lockInfo}>
              <Lock size={12} /> STATUS: SYSTEM_LOCKED
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

const UploadRow = ({ label, done, onAction }) => (
  <div style={styles.row}>
    <span style={{color: done ? '#39ff14' : '#444'}}>{label}</span>
    <button onClick={onAction} style={{...styles.uploadBtn, borderColor: done ? '#39ff14' : '#222'}}>
      {done ? <Check size={14} color="#39ff14"/> : <Upload size={14} color="#444"/>}
    </button>
  </div>
);

const styles = {
  container: { height: '100vh', background: '#000', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' },
  glassCard: { width: '100%', maxWidth: '450px', background: '#050505', border: '1px solid #111', borderRadius: '24px', padding: '40px', position: 'relative', overflow: 'hidden' },
  header: { marginBottom: '40px' },
  stepIndicator: { fontSize: '9px', color: '#39ff14', letterSpacing: '2px', marginBottom: '10px' },
  title: { fontSize: '24px', fontWeight: '900', letterSpacing: '4px', margin: 0 },
  subtitle: { fontSize: '11px', color: '#444', marginTop: '5px' },
  section: { display: 'flex', flexDirection: 'column', gap: '15px' },
  sectionTitle: { fontSize: '10px', letterSpacing: '2px', color: '#333', display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' },
  input: { background: '#000', border: '1px solid #111', padding: '18px', borderRadius: '12px', color: '#39ff14', fontFamily: 'monospace', outline: 'none' },
  nextBtn: { background: '#39ff14', border: 'none', color: '#000', padding: '20px', borderRadius: '12px', fontWeight: '900', fontSize: '12px', cursor: 'pointer', marginTop: '20px' },
  row: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#0a0a0a', padding: '15px 20px', borderRadius: '12px', fontSize: '11px', fontWeight: 'bold' },
  uploadBtn: { background: 'none', border: '1px solid', borderRadius: '8px', padding: '8px', cursor: 'pointer', display: 'flex', alignItems: 'center' },
  pendingState: { textAlign: 'center', padding: '20px 0' },
  radarPulse: { width: '100px', height: '100px', background: '#39ff1408', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 30px' },
  pendingTitle: { fontSize: '18px', letterSpacing: '3px', color: '#39ff14' },
  pendingText: { fontSize: '12px', color: '#444', lineHeight: '1.6', marginTop: '15px' },
  lockInfo: { marginTop: '30px', fontSize: '10px', color: '#ff4444', border: '1px solid #ff444433', padding: '8px 15px', borderRadius: '20px', display: 'inline-flex', alignItems: 'center', gap: '10px' }
};

export default OnboardingFlow;