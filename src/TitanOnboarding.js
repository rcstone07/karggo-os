import React, { useState } from 'react';
import { 
  ShieldCheck, Upload, FileText, Smartphone, 
  CreditCard, Truck, User, Building2, 
  CheckCircle, ChevronRight, AlertCircle, Info
} from 'lucide-react';

/**
 * 🛰️ TITAN_ONBOARDING_v1.0 [FRICTIONLESS_ENTRY]
 * Purpose: Rapid document ingestion for 805 Sector Assets.
 * logic: Separates Solo Drivers, Helpers, and Fleet Cos for specialized document requirements.
 */
const TitanOnboarding = () => {
  const [step, setStep] = useState(1);
  const [assetType, setAssetType] = useState(null); // SOLO_DRIVER, HELPER, MOVING_COMPANY
  const [uploads, setUploads] = useState({
    identity: null,
    license: null,
    insurance: null,
    background_auth: false
  });

  const styles = {
    container: { background: '#000', minHeight: '100vh', color: '#fff', fontFamily: 'monospace', padding: '40px 20px' },
    card: { maxWidth: '500px', margin: '0 auto' },
    title: { fontSize: '24px', fontWeight: '900', letterSpacing: '4px', textAlign: 'center', marginBottom: '10px' },
    subtitle: { fontSize: '10px', color: '#444', textAlign: 'center', marginBottom: '40px', letterSpacing: '1px' },
    
    // ASSET SELECTOR
    typeGrid: { display: 'grid', gridTemplateColumns: '1fr', gap: '15px' },
    typeBtn: (active) => ({
      background: active ? 'rgba(57,255,20,0.05)' : '#080808',
      border: active ? '1px solid #39ff14' : '1px solid #111',
      padding: '25px', borderRadius: '20px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '20px', transition: '0.2s'
    }),
    
    // UPLOAD GRID
    uploadItem: { background: '#080808', border: '1px solid #111', padding: '20px', borderRadius: '15px', marginBottom: '12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
    statusBadge: (done) => ({ fontSize: '9px', color: done ? '#39ff14' : '#444', display: 'flex', alignItems: 'center', gap: '5px' }),
    
    actionBtn: { width: '100%', background: '#39ff14', color: '#000', border: 'none', padding: '20px', borderRadius: '15px', fontWeight: '900', fontSize: '12px', cursor: 'pointer', marginTop: '30px' }
  };

  const handleUpload = (key) => {
    setUploads(prev => ({ ...prev, [key]: true }));
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <div style={{display: 'flex', justifyContent: 'center', marginBottom: '20px'}}>
          <ShieldCheck size={48} color="#39ff14" />
        </div>
        <h1 style={styles.title}>KARGGO_TITAN_ENTRY</h1>
        <p style={styles.subtitle}>805_SECTOR_ONBOARDING_PROTOCOL</p>

        {/* STEP 1: ASSET CLASSIFICATION */}
        {step === 1 && (
          <div style={styles.typeGrid}>
            {[
              { id: 'SOLO_DRIVER', label: 'SOLO_DRIVER', icon: <Truck />, desc: 'Own a truck/van and want to drive.' },
              { id: 'HELPER', label: 'TITAN_HELPER', icon: <User />, desc: 'No vehicle? Help with heavy lifts.' },
              { id: 'MOVING_COMPANY', label: 'MOVING_COMPANY', icon: <Building2 />, desc: 'Fleet management for companies.' }
            ].map((type) => (
              <button key={type.id} onClick={() => setAssetType(type.id)} style={styles.typeBtn(assetType === type.id)}>
                <div style={{color: assetType === type.id ? '#39ff14' : '#444'}}>{type.icon}</div>
                <div style={{textAlign: 'left'}}>
                  <div style={{fontSize: '14px', fontWeight: 'bold', color: assetType === type.id ? '#fff' : '#444'}}>{type.label}</div>
                  <div style={{fontSize: '9px', color: '#222'}}>{type.desc}</div>
                </div>
              </button>
            ))}
            <button 
              style={{...styles.actionBtn, opacity: assetType ? 1 : 0.2}} 
              disabled={!assetType} 
              onClick={() => setStep(2)}
            >
              INITIALIZE_SCAN <ChevronRight size={16} />
            </button>
          </div>
        )}

        {/* STEP 2: DOCUMENT INGESTION */}
        {step === 2 && (
          <div>
            <div style={{marginBottom: '30px', background: 'rgba(57,255,20,0.02)', padding: '15px', borderRadius: '10px', border: '1px solid #111'}}>
              <div style={{fontSize: '10px', color: '#39ff14', display: 'flex', alignItems: 'center', gap: '8px'}}>
                <Info size={14} /> SECURITY_REQUIREMENT
              </div>
              <p style={{fontSize: '9px', color: '#444', marginTop: '5px'}}>Documents must be high-resolution. AI will flag blurry scans instantly.</p>
            </div>

            <div style={styles.uploadItem}>
              <div>
                <span style={{fontSize: '11px', fontWeight: 'bold'}}>GOVERNMENT_ID</span>
                <span style={{fontSize: '9px', color: '#222', display: 'block'}}>Passport or National ID</span>
              </div>
              <button onClick={() => handleUpload('identity')} style={{background: 'transparent', border: 'none', cursor: 'pointer'}}>
                {uploads.identity ? <CheckCircle color="#39ff14" size={20} /> : <Upload color="#444" size={20} />}
              </button>
            </div>

            <div style={styles.uploadItem}>
              <div>
                <span style={{fontSize: '11px', fontWeight: 'bold'}}>DRIVER_LICENSE</span>
                <span style={{fontSize: '9px', color: '#222', display: 'block'}}>Required for Solo/Moving Cos.</span>
              </div>
              <button onClick={() => handleUpload('license')} style={{background: 'transparent', border: 'none', cursor: 'pointer'}}>
                {uploads.license ? <CheckCircle color="#39ff14" size={20} /> : <Upload color="#444" size={20} />}
              </button>
            </div>

            {assetType !== 'HELPER' && (
              <div style={styles.uploadItem}>
                <div>
                  <span style={{fontSize: '11px', fontWeight: 'bold'}}>INSURANCE_COI</span>
                  <span style={{fontSize: '9px', color: '#222', display: 'block'}}>Vehicle & Liability proof</span>
                </div>
                <button onClick={() => handleUpload('insurance')} style={{background: 'transparent', border: 'none', cursor: 'pointer'}}>
                  {uploads.insurance ? <CheckCircle color="#39ff14" size={20} /> : <Upload color="#444" size={20} />}
                </button>
              </div>
            )}

            <div style={{...styles.uploadItem, border: '1px solid #111', background: uploads.background_auth ? 'rgba(57,255,20,0.05)' : '#000'}}>
              <div style={{display: 'flex', gap: '15px', alignItems: 'center'}}>
                <input 
                  type="checkbox" 
                  onChange={(e) => setUploads({...uploads, background_auth: e.target.checked})}
                  style={{width: '18px', height: '18px', accentColor: '#39ff14'}}
                />
                <div>
                  <span style={{fontSize: '11px', fontWeight: 'bold'}}>BACKGROUND_CHECK_AUTH</span>
                  <span style={{fontSize: '9px', color: '#444', display: 'block'}}>Authorize 3rd-party screening</span>
                </div>
              </div>
            </div>

            <button 
              style={{...styles.actionBtn, opacity: (uploads.identity && uploads.license && uploads.background_auth) ? 1 : 0.2}} 
              disabled={!(uploads.identity && uploads.license && uploads.background_auth)}
              onClick={() => setStep(3)}
            >
              SUBMIT_FOR_CLEARANCE
            </button>
          </div>
        )}

        {/* STEP 3: SUCCESS / PENDING STATUS */}
        {step === 3 && (
          <div style={{textAlign: 'center', padding: '40px 0'}}>
            <CheckCircle size={64} color="#39ff14" style={{marginBottom: '20px'}} />
            <h2 style={{fontSize: '20px', letterSpacing: '2px'}}>APPLICATION_EN_ROUTE</h2>
            <p style={{fontSize: '11px', color: '#444', marginTop: '10px', lineHeight: '1.6'}}>
              Your documents are being analyzed by the clearance engine. You will receive a signal once your background check is cleared.
            </p>
            <div style={{marginTop: '40px', background: '#080808', padding: '20px', borderRadius: '15px', border: '1px solid #111'}}>
               <span style={{fontSize: '9px', color: '#444'}}>ESTIMATED_CLEARANCE</span>
               <div style={{fontSize: '14px', fontWeight: 'bold', color: '#39ff14'}}>24-48_HOURS</div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default TitanOnboarding;