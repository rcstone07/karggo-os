import React, { useState } from 'react';
import { 
  User, 
  Truck, 
  Building2, 
  ShieldCheck, 
  Upload, 
  FileText, 
  CreditCard,
  ChevronRight
} from 'lucide-react';

/**
 * 🛰️ UNIFIED_ONBOARDING_v1.0
 * Purpose: Frictionless entry for Solos, Helpers, and Fleet Owners.
 */
const UnifiedOnboarding = () => {
  const [role, setRole] = useState(null); // 'DRIVER', 'HELPER', 'COMPANY'
  const [step, setStep] = useState(1);

  const roles = [
    { id: 'DRIVER', label: 'LEAD_DRIVER', icon: <Truck />, desc: 'Own a truck & want to lead missions.' },
    { id: 'HELPER', label: 'TITAN_HELPER', icon: <User />, desc: 'Want to provide muscle & earn fast.' },
    { id: 'COMPANY', label: 'FLEET_OWNER', icon: <Building2 />, desc: 'Manage multiple trucks & crews.' }
  ];

  return (
    <div style={styles.container}>
      {/* --- STEP 1: ROLE SELECTION --- */}
      {step === 1 && (
        <div style={styles.stepView}>
          <h1 style={styles.title}>CHOOSE_YOUR_PATH</h1>
          <div style={styles.roleGrid}>
            {roles.map((r) => (
              <div 
                key={r.id} 
                style={role === r.id ? styles.roleCardActive : styles.roleCard}
                onClick={() => setRole(r.id)}
              >
                <div style={styles.iconBox}>{r.icon}</div>
                <h3>{r.label}</h3>
                <p>{r.desc}</p>
              </div>
            ))}
          </div>
          <button 
            style={role ? styles.nextBtn : styles.disabledBtn} 
            disabled={!role}
            onClick={() => setStep(2)}
          >
            CONTINUE_TO_VETTING <ChevronRight size={18} />
          </button>
        </div>
      )}

      {/* --- STEP 2: DOCUMENT UPLOAD (THE GATING) --- */}
      {step === 2 && (
        <div style={styles.stepView}>
          <h1 style={styles.title}>DOCUMENT_ENCRYPTION_VAULT</h1>
          <p style={styles.sub}>Karggo requires 100% verification before mission access.</p>
          
          <div style={styles.docList}>
            <div style={styles.docItem}>
              <div style={styles.docInfo}>
                <FileText size={20} color="#39ff14" />
                <span>GOVERNMENT_ID / LICENSE</span>
              </div>
              <button style={styles.uploadBtn}><Upload size={14} /> UPLOAD</button>
            </div>

            <div style={styles.docItem}>
              <div style={styles.docInfo}>
                <ShieldCheck size={20} color="#39ff14" />
                <span>BACKGROUND_CHECK_CONSENT</span>
              </div>
              <button style={styles.uploadBtn}>AUTHORIZE</button>
            </div>

            {role !== 'HELPER' && (
              <div style={styles.docItem}>
                <div style={styles.docInfo}>
                  <Truck size={20} color="#39ff14" />
                  <span>COMMERCIAL_INSURANCE_PROOF</span>
                </div>
                <button style={styles.uploadBtn}><Upload size={14} /> UPLOAD</button>
              </div>
            )}

            <div style={styles.docItem}>
              <div style={styles.docInfo}>
                <CreditCard size={20} color="#39ff14" />
                <span>BANKING_INFO (STRIPE_IDENTITY)</span>
              </div>
              <button style={styles.uploadBtn}>CONNECT</button>
            </div>
          </div>

          <button style={styles.submitBtn} onClick={() => alert("Application Submitted for Founder Review")}>
            SUBMIT_FOR_APPROVAL
          </button>
        </div>
      )}
    </div>
  );
};

const styles = {
  container: { background: '#000', minHeight: '100vh', padding: '60px 20px', color: '#fff', fontFamily: 'monospace' },
  stepView: { maxWidth: '500px', margin: '0 auto', textAlign: 'center' },
  title: { fontSize: '24px', fontWeight: '900', letterSpacing: '4px', marginBottom: '40px' },
  sub: { fontSize: '10px', color: '#444', marginBottom: '40px' },
  
  roleGrid: { display: 'flex', flexDirection: 'column', gap: '15px', marginBottom: '40px' },
  roleCard: { background: '#080808', border: '1px solid #111', padding: '25px', borderRadius: '20px', cursor: 'pointer', textAlign: 'left', transition: '0.3s' },
  roleCardActive: { background: '#050505', border: '1px solid #39ff14', padding: '25px', borderRadius: '20px', cursor: 'pointer', textAlign: 'left', boxShadow: '0 0 20px rgba(57,255,20,0.2)' },
  iconBox: { color: '#39ff14', marginBottom: '15px' },
  
  docList: { display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '40px' },
  docItem: { background: '#080808', border: '1px solid #111', padding: '20px', borderRadius: '15px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  docInfo: { display: 'flex', alignItems: 'center', gap: '15px', fontSize: '12px', fontWeight: 'bold' },
  uploadBtn: { background: '#111', color: '#fff', border: 'none', padding: '10px 15px', borderRadius: '8px', fontSize: '10px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px' },
  
  nextBtn: { width: '100%', background: '#39ff14', color: '#000', border: 'none', padding: '20px', borderRadius: '18px', fontWeight: '900', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' },
  disabledBtn: { width: '100%', background: '#111', color: '#444', border: 'none', padding: '20px', borderRadius: '18px', fontWeight: '900' },
  submitBtn: { width: '100%', background: '#fff', color: '#000', border: 'none', padding: '20px', borderRadius: '18px', fontWeight: '900' }
};

export default UnifiedOnboarding;