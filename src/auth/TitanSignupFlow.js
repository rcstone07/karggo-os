import React, { useState } from 'react';
import { 
  Camera, FileText, Shield, User, 
  Truck, Building2, ChevronRight, 
  CheckCircle, UploadCloud, Info
} from 'lucide-react';
import { KarggoTheme as theme } from '../theme/DesignSystem';

/**
 * 🛰️ TITAN_SIGNUP_FLOW_v1.0 [805_ONBOARDING]
 * Purpose: Fast-track enrollment for Drivers, Helpers, and Moving Companies.
 */
const TitanSignupFlow = () => {
  const [step, setStep] = useState(1);
  const [userType, setUserType] = useState(null); // DRIVER, HELPER, COMPANY

  const nextStep = () => setStep(step + 1);

  return (
    <div style={styles.container}>
      <div style={styles.progressHeader}>
        <div style={{...styles.progressBar, width: `${(step/4)*100}%` }} />
      </div>

      <div style={styles.card}>
        {/* STEP 1: ARCHETYPE SELECTION */}
        {step === 1 && (
          <div style={styles.content}>
            <h2 style={styles.title}>CHOOSE_YOUR_RANK</h2>
            <p style={styles.subtitle}>Select how you will operate in the 805 sector.</p>
            
            <div style={styles.optionGrid}>
              <OptionCard 
                icon={<Truck />} 
                title="LEAD_DRIVER" 
                desc="I have a truck + 1 helper." 
                active={userType === 'DRIVER'}
                onClick={() => setUserType('DRIVER')}
              />
              <OptionCard 
                icon={<User />} 
                title="SQUAD_HELPER" 
                desc="Individual labor reinforcement." 
                active={userType === 'HELPER'}
                onClick={() => setUserType('HELPER')}
              />
              <OptionCard 
                icon={<Building2 />} 
                title="MOVING_COMPANY" 
                desc="Fleet owner with multiple crews." 
                active={userType === 'COMPANY'}
                onClick={() => setUserType('COMPANY')}
              />
            </div>
            <button 
              style={userType ? styles.nextBtnActive : styles.nextBtn} 
              disabled={!userType} 
              onClick={nextStep}
            >
              CONTINUE_TO_CREDENTIALS <ChevronRight size={18}/>
            </button>
          </div>
        )}

        {/* STEP 2: DOCUMENT UPLOAD (THE CORE) */}
        {step === 2 && (
          <div style={styles.content}>
            <h2 style={styles.title}>UPLINK_CREDENTIALS</h2>
            <p style={styles.subtitle}>Upload your ID, Insurance, and License for C-Corp Audit.</p>
            
            <div style={styles.uploadList}>
              <UploadSlot label="GOVERNMENT_ID" status="REQUIRED" icon={<User size={16}/>} />
              <UploadSlot label="TRUCK_INSURANCE" status="REQUIRED" icon={<Shield size={16}/>} />
              <UploadSlot label="DRIVERS_LICENSE" status="REQUIRED" icon={<FileText size={16}/>} />
              <UploadSlot label="BANKING_DETAILS" status="REQUIRED" icon={<UploadCloud size={16}/>} />
            </div>

            <div style={styles.infoBox}>
              <Info size={14} color={theme.colors.primary} />
              <span>You will be cleared for missions once background check is verified.</span>
            </div>

            <button style={styles.nextBtnActive} onClick={nextStep}>
              FINALIZE_SUBMISSION
            </button>
          </div>
        )}

        {/* STEP 3: FINAL CONFIRMATION */}
        {step === 3 && (
          <div style={styles.successView}>
            <CheckCircle size={60} color={theme.colors.primary} style={{marginBottom: '20px'}} />
            <h2 style={styles.title}>UPLINK_SUCCESSFUL</h2>
            <p style={styles.subtitle}>
              Your profile is now in the 805_AUDIT_QUEUE. <br/> 
              We will notify you via the app once your radar is unlocked.
            </p>
            <button style={styles.finishBtn} onClick={() => window.location.reload()}>
              BACK_TO_HQ
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

// --- SUB-COMPONENTS ---

const OptionCard = ({ icon, title, desc, active, onClick }) => (
  <div 
    onClick={onClick}
    style={{
      ...styles.optionCard, 
      borderColor: active ? theme.colors.primary : '#111',
      background: active ? 'rgba(57,255,20,0.05)' : '#050505'
    }}
  >
    <div style={{ color: active ? theme.colors.primary : '#444' }}>{icon}</div>
    <h4 style={styles.optTitle}>{title}</h4>
    <p style={styles.optDesc}>{desc}</p>
  </div>
);

const UploadSlot = ({ label, status, icon }) => (
  <div style={styles.uploadSlot}>
    <div style={styles.slotLeft}>
      {icon}
      <span style={styles.slotLabel}>{label}</span>
    </div>
    <button style={styles.cameraBtn}><Camera size={16} /></button>
  </div>
);

const styles = {
  container: { background: '#000', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px', fontFamily: 'monospace' },
  progressHeader: { position: 'fixed', top: 0, left: 0, width: '100%', height: '4px', background: '#111' },
  progressBar: { height: '100%', background: '#39ff14', transition: '0.5s ease' },
  
  card: { background: '#080808', border: '1px solid #111', borderRadius: '30px', padding: '40px', width: '100%', maxWidth: '480px' },
  title: { fontSize: '20px', fontWeight: '900', letterSpacing: '2px', color: '#fff', marginBottom: '10px', textAlign: 'center' },
  subtitle: { fontSize: '11px', color: '#444', textAlign: 'center', marginBottom: '40px', lineHeight: '1.5' },

  optionGrid: { display: 'flex', flexDirection: 'column', gap: '15px', marginBottom: '40px' },
  optionCard: { padding: '20px', border: '1px solid #111', borderRadius: '15px', cursor: 'pointer', transition: '0.2s' },
  optTitle: { fontSize: '13px', fontWeight: 'bold', margin: '10px 0 5px 0', color: '#fff' },
  optDesc: { fontSize: '10px', color: '#444' },

  uploadList: { display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '30px' },
  uploadSlot: { background: '#000', border: '1px solid #111', padding: '15px', borderRadius: '12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  slotLeft: { display: 'flex', alignItems: 'center', gap: '15px', color: '#666' },
  slotLabel: { fontSize: '11px', fontWeight: 'bold' },
  cameraBtn: { background: '#111', border: 'none', color: '#39ff14', padding: '10px', borderRadius: '8px', cursor: 'pointer' },

  infoBox: { background: 'rgba(57,255,20,0.05)', padding: '15px', borderRadius: '12px', display: 'flex', gap: '10px', alignItems: 'center', fontSize: '10px', color: '#39ff14', marginBottom: '30px' },

  nextBtn: { width: '100%', padding: '20px', background: '#111', color: '#444', border: 'none', borderRadius: '15px', fontWeight: 'bold', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', cursor: 'not-allowed' },
  nextBtnActive: { width: '100%', padding: '20px', background: '#39ff14', color: '#000', border: 'none', borderRadius: '15px', fontWeight: 'bold', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', cursor: 'pointer', boxShadow: '0 0 20px rgba(57,255,20,0.3)' },

  successView: { textAlign: 'center', padding: '20px' },
  finishBtn: { background: 'transparent', border: '1px solid #222', color: '#fff', padding: '15px 30px', borderRadius: '12px', marginTop: '20px', cursor: 'pointer' }
};

export default TitanSignupFlow;