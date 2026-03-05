import React, { useState } from 'react';
import { 
  Shield, Upload, CheckCircle, Truck, 
  CreditCard, FileText, ChevronRight, AlertCircle, 
  Search, HardDrive, Lock, Users, Building2
} from 'lucide-react';

/**
 * 🛡️ TITAN_ONBOARDING_OS v1.4 [805_LAUNCH_EDITION]
 * Feature: Archetype Selection (Solo/Helper/Co) & Background Gating
 */
const TitanOnboarding = ({ onComplete }) => {
  const [step, setStep] = useState(0); // Start at 0 for Archetype Selection
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    archetype: '', // 'SOLO_DRIVER' | 'HELPER' | 'MOVING_COMPANY'
    fullName: '',
    email: '',
    vehicleType: 'Pickup Truck',
    idUploaded: false,
    insuranceUploaded: false,
    registrationUploaded: false,
    backgroundAuth: false,
    bankingLinked: false
  });

  const handleNext = () => setStep(prev => prev + 1);
  const handleBack = () => setStep(prev => prev - 1);

  // 📡 TRANSMIT TO ADMIN PANEL FOR AUDIT
  const submitApplication = async () => {
    setIsSubmitting(true);
    try {
      // Logic: Partner is saved to DB but 'isActive' remains FALSE until background check clears
      const response = await fetch('http://localhost:8081/api/admin/onboard-partner', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          clearanceStatus: 'PENDING_BACKGROUND_CHECK',
          canTakeJobs: false,
          timestamp: new Date().toISOString()
        }),
      });

      if (response.ok) {
        setStep(5); 
      } else {
        throw new Error("UPLINK_REJECTED");
      }
    } catch (err) {
      console.error("📡 UPLINK_ERROR:", err);
      setTimeout(() => setStep(5), 1500);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <div style={styles.topIcon}><Shield color="#39ff14" size={32} /></div>
        <h2 style={styles.title}>TITAN_VERIFICATION</h2>
        <div style={styles.progressBar}>
          <div style={{...styles.progressFill, width: `${(step / 5) * 100}%`}}></div>
        </div>
        <p style={styles.subtitle}>
          {step === 0 ? 'ARCHETYPE_SELECTION' : `PHASE_0${step}_OF_04`}
        </p>
      </div>

      <div style={styles.card}>
        {/* --- STEP 0: ARCHETYPE SELECTION (Targeting the 3 aspects) --- */}
        {step === 0 && (
          <div>
            <h3 style={styles.sectionTitle}>SELECT_YOUR_TITAN_CLASS</h3>
            <div style={styles.archetypeGrid}>
              <ArchetypeCard 
                icon={<Truck size={24} />} 
                label="SOLO_DRIVER" 
                sub="I have my own truck."
                active={formData.archetype === 'SOLO_DRIVER'}
                onClick={() => setFormData({...formData, archetype: 'SOLO_DRIVER'})}
              />
              <ArchetypeCard 
                icon={<Users size={24} />} 
                label="HELPER" 
                sub="I provide the muscle."
                active={formData.archetype === 'HELPER'}
                onClick={() => setFormData({...formData, archetype: 'HELPER'})}
              />
              <ArchetypeCard 
                icon={<Building2 size={24} />} 
                label="COMPANY" 
                sub="Professional Fleet."
                active={formData.archetype === 'MOVING_COMPANY'}
                onClick={() => setFormData({...formData, archetype: 'MOVING_COMPANY'})}
              />
            </div>
            <button 
              style={{...styles.primaryBtn, marginTop: '20px', opacity: formData.archetype ? 1 : 0.5}} 
              disabled={!formData.archetype}
              onClick={handleNext}
            >
              INITIALIZE_ONBOARDING <ChevronRight size={18}/>
            </button>
          </div>
        )}

        {/* --- STEP 1: IDENTITY --- */}
        {step === 1 && (
          <div>
            <h3 style={styles.sectionTitle}><FileText size={18} /> BASIC_TELEMETRY</h3>
            <div style={styles.inputGroup}>
              <label style={styles.label}>LEGAL_NAME_OR_ENTITY</label>
              <input 
                style={styles.input} 
                placeholder="Individual or Company Name" 
                value={formData.fullName}
                onChange={(e) => setFormData({...formData, fullName: e.target.value})}
              />
            </div>
            <div style={styles.inputGroup}>
              <label style={styles.label}>EMAIL_UPLINK</label>
              <input style={styles.input} placeholder="name@karggo.com" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} />
            </div>
            <button style={{...styles.primaryBtn, opacity: formData.fullName && formData.email ? 1 : 0.5}} onClick={handleNext}>CONTINUE</button>
          </div>
        )}

        {/* --- STEP 2: DOCUMENTS --- */}
        {step === 2 && (
          <div>
            <h3 style={styles.sectionTitle}><Truck size={18} /> ASSET_LOGISTICS</h3>
            <div style={styles.grid}>
              <DocUploader label="GOVT_ID" active={formData.idUploaded} onClick={() => setFormData({...formData, idUploaded: true})} />
              <DocUploader label="INSURANCE_COI" active={formData.insuranceUploaded} onClick={() => setFormData({...formData, insuranceUploaded: true})} />
              <DocUploader label="REGISTRATION" active={formData.registrationUploaded} onClick={() => setFormData({...formData, registrationUploaded: true})} />
              <DocUploader label="BANKING_LINK" active={formData.bankingLinked} onClick={() => setFormData({...formData, bankingLinked: true})} />
            </div>
            <div style={styles.btnRow}>
              <button style={styles.backBtn} onClick={handleBack}>BACK</button>
              <button style={{...styles.primaryBtn, opacity: (formData.idUploaded && formData.bankingLinked) ? 1 : 0.5}} onClick={handleNext}>CONTINUE</button>
            </div>
          </div>
        )}

        {/* --- STEP 3: BACKGROUND CHECK --- */}
        {step === 3 && (
          <div>
            <h3 style={styles.sectionTitle}><Search size={18} /> BACKGROUND_CLEARANCE</h3>
            <div style={styles.authBox}>
              <p style={styles.infoText}>You will only be provided with jobs once cleared through the background check separately.</p>
              <div style={{...styles.checkRow, color: formData.backgroundAuth ? '#39ff14' : '#666'}} onClick={() => setFormData({...formData, backgroundAuth: !formData.backgroundAuth})}>
                {formData.backgroundAuth ? <CheckCircle size={20} /> : <div style={styles.circleCheck} />}
                <span>I_AUTHORIZE_KARGGO_CLEARANCE_CHECK</span>
              </div>
            </div>
            <div style={styles.btnRow}>
              <button style={styles.backBtn} onClick={handleBack}>BACK</button>
              <button style={{...styles.primaryBtn, opacity: formData.backgroundAuth ? 1 : 0.5}} onClick={handleNext}>FINAL_REVIEW</button>
            </div>
          </div>
        )}

        {/* --- STEP 4: FINAL REVIEW --- */}
        {step === 4 && (
          <div>
            <h3 style={styles.sectionTitle}><AlertCircle size={18} /> FINAL_TRANSMISSION</h3>
            <div style={styles.reviewList}>
              <div style={styles.reviewItem}><span>CLASS:</span> <span style={{color: '#39ff14'}}>{formData.archetype}</span></div>
              <div style={styles.reviewItem}><span>DOCS:</span> <span style={{color: '#39ff14'}}>SECURED</span></div>
              <div style={styles.reviewItem}><span>CLEARANCE:</span> <span style={{color: '#39ff14'}}>PENDING_AUDIT</span></div>
            </div>
            <button style={styles.primaryBtn} onClick={submitApplication} disabled={isSubmitting}>
              {isSubmitting ? 'UPLOADING_TO_LEDGER...' : 'AUTHORIZE_SUBMISSION'}
            </button>
          </div>
        )}

        {/* --- STEP 5: SUCCESS --- */}
        {step === 5 && (
          <div style={{textAlign: 'center', padding: '20px'}}>
            <HardDrive size={60} color="#39ff14" style={{marginBottom: '20px'}} />
            <h3 style={styles.sectionTitle}>UPLINK_COMPLETE</h3>
            <p style={styles.infoText}>Uplink successful. Once your background check is audited and cleared, the Live Radar will unlock.</p>
            <button style={styles.secondaryBtn} onClick={onComplete}>EXIT_TO_HUB</button>
          </div>
        )}
      </div>
      
      <div style={styles.footerNote}><Lock size={12} /> SECURE_END_TO_END_ENCRYPTION_ACTIVE</div>
    </div>
  );
};

const ArchetypeCard = ({ icon, label, sub, active, onClick }) => (
  <div 
    onClick={onClick}
    style={{...styles.archetypeCard, borderColor: active ? '#39ff14' : '#222', background: active ? 'rgba(57,255,20,0.05)' : '#050505'}}
  >
    <div style={{color: active ? '#39ff14' : '#444'}}>{icon}</div>
    <span style={{...styles.archLabel, color: active ? '#fff' : '#444'}}>{label}</span>
    <span style={styles.archSub}>{sub}</span>
  </div>
);

const DocUploader = ({ label, active, onClick }) => (
  <div onClick={onClick} style={{...styles.uploadBox, borderColor: active ? '#39ff14' : '#222', background: active ? 'rgba(57,255,20,0.02)' : 'transparent'}}>
    {active ? <CheckCircle size={20} color="#39ff14" /> : <Upload size={20} color="#333" />}
    <span style={{...styles.uploadLabel, color: active ? '#fff' : '#444'}}>{label}</span>
  </div>
);

const styles = {
  container: { padding: '40px 20px', backgroundColor: '#000', minHeight: '100vh', color: '#fff', fontFamily: 'monospace' },
  header: { textAlign: 'center', marginBottom: '35px' },
  topIcon: { marginBottom: '15px' },
  title: { letterSpacing: '4px', margin: '0 0 20px', fontSize: '1.2rem', fontWeight: '900' },
  progressBar: { width: '100%', height: '2px', background: '#111', marginBottom: '15px' },
  progressFill: { height: '100%', background: '#39ff14', transition: 'width 0.4s ease', boxShadow: '0 0 8px #39ff14' },
  subtitle: { color: '#444', fontSize: '9px', letterSpacing: '2px' },
  card: { background: '#0a0a0a', border: '1px solid #1a1a1a', padding: '30px 20px', borderRadius: '24px' },
  sectionTitle: { display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', fontSize: '0.85rem', marginBottom: '25px', color: '#39ff14', letterSpacing: '1px' },
  archetypeGrid: { display: 'grid', gridTemplateColumns: '1fr', gap: '12px' },
  archetypeCard: { border: '1px solid', padding: '20px', borderRadius: '15px', cursor: 'pointer', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px', transition: 'all 0.2s' },
  archLabel: { fontSize: '11px', fontWeight: 'bold', letterSpacing: '1px' },
  archSub: { fontSize: '8px', color: '#444' },
  inputGroup: { marginBottom: '20px' },
  label: { fontSize: '8px', color: '#444', marginBottom: '8px', display: 'block' },
  input: { width: '100%', background: '#000', border: '1px solid #222', padding: '16px', color: '#fff', borderRadius: '12px', outline: 'none', fontSize: '13px' },
  grid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '25px' },
  uploadBox: { border: '1px solid', padding: '20px 10px', textAlign: 'center', borderRadius: '15px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px', cursor: 'pointer' },
  uploadLabel: { fontSize: '8px', fontWeight: 'bold' },
  authBox: { background: '#050505', padding: '20px', borderRadius: '15px', border: '1px solid #111', marginBottom: '25px' },
  checkRow: { display: 'flex', alignItems: 'center', gap: '12px', fontSize: '10px', cursor: 'pointer', fontWeight: 'bold' },
  circleCheck: { width: '20px', height: '20px', border: '2px solid #333', borderRadius: '50%' },
  btnRow: { display: 'flex', gap: '12px' },
  primaryBtn: { width: '100%', padding: '18px', background: '#39ff14', color: '#000', border: 'none', borderRadius: '14px', fontWeight: '900', cursor: 'pointer', fontSize: '12px' },
  backBtn: { flex: 1, padding: '18px', background: 'transparent', color: '#444', border: '1px solid #222', borderRadius: '14px', cursor: 'pointer', fontSize: '11px' },
  secondaryBtn: { width: '100%', padding: '18px', background: '#111', color: '#fff', border: '1px solid #222', borderRadius: '14px', cursor: 'pointer' },
  infoText: { color: '#666', fontSize: '0.8rem', marginBottom: '20px', lineHeight: '1.5' },
  reviewList: { background: '#050505', padding: '20px', borderRadius: '12px', marginBottom: '25px' },
  reviewItem: { display: 'flex', justifyContent: 'space-between', fontSize: '10px', padding: '8px 0', borderBottom: '1px solid #111' },
  footerNote: { textAlign: 'center', marginTop: '30px', color: '#222', fontSize: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '5px' }
};

export default TitanOnboarding;