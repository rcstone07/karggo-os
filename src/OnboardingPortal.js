import React, { useState } from 'react';
import { 
  ShieldCheck, Upload, Truck, UserCircle, 
  FileText, CheckCircle2, AlertTriangle, ChevronRight 
} from 'lucide-react';

const OnboardingPortal = () => {
  const [step, setStep] = useState(1);
  const [category, setCategory] = useState(null); // FP, ID, or TH
  const [docs, setDocs] = useState({
    idFront: null,
    insurance: null,
    backgroundAuth: false
  });

  const nextStep = () => setStep(step + 1);

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <div style={styles.logo}>KARGGO_TITAN_ONBOARDING</div>
        <div style={styles.progressTrack}>
           <div style={{...styles.progressLine, width: `${(step / 3) * 100}%`}}></div>
        </div>
      </header>

      <main style={styles.main}>
        {/* --- STEP 1: ROLE SELECTION --- */}
        {step === 1 && (
          <section style={styles.view}>
            <h1 style={styles.title}>SELECT_YOUR_CLASSIFICATION</h1>
            <div style={styles.grid}>
              <div 
                style={{...styles.roleCard, borderColor: category === 'FP' ? '#39ff14' : '#111'}}
                onClick={() => setCategory('FP')}
              >
                <Truck size={24} color="#39ff14" />
                <h3>FLEET_PARTNER</h3>
                <p>I own a moving company with 2+ trucks.</p>
              </div>
              <div 
                style={{...styles.roleCard, borderColor: category === 'ID' ? '#39ff14' : '#111'}}
                onClick={() => setCategory('ID')}
              >
                <UserCircle size={24} color="#00ccff" />
                <h3>INDIE_DRIVER</h3>
                <p>Owner-operator with a single truck/van.</p>
              </div>
              <div 
                style={{...styles.roleCard, borderColor: category === 'TH' ? '#39ff14' : '#111'}}
                onClick={() => setCategory('TH')}
              >
                <ShieldCheck size={24} color="#ffaa00" />
                <h3>TITAN_HELPER</h3>
                <p>Labor only. I do not provide a vehicle.</p>
              </div>
            </div>
            <button 
              disabled={!category} 
              style={{...styles.primaryBtn, opacity: category ? 1 : 0.3}} 
              onClick={nextStep}
            >
              CONTINUE_TO_VETTING <ChevronRight size={18} />
            </button>
          </section>
        )}

        {/* --- STEP 2: DOCUMENT UPLOAD --- */}
        {step === 2 && (
          <section style={styles.view}>
            <h1 style={styles.title}>SECURE_DOCUMENT_UPLINK</h1>
            <p style={styles.subtext}>Ventura County compliance requires high-res scans of the following:</p>
            
            <div style={styles.uploadBox}>
              <FileText size={20} color="#444" />
              <div style={{flex: 1}}>
                <h4>GOVERNMENT_ID</h4>
                <p>Front side of Driver's License</p>
              </div>
              <button style={styles.uploadBtn}><Upload size={14} /> UPLOAD</button>
            </div>

            {category !== 'TH' && (
              <div style={styles.uploadBox}>
                <ShieldCheck size={20} color="#444" />
                <div style={{flex: 1}}>
                  <h4>COMMERCIAL_INSURANCE</h4>
                  <p>Certificate of Liability (COI)</p>
                </div>
                <button style={styles.uploadBtn}><Upload size={14} /> UPLOAD</button>
              </div>
            )}

            <div style={styles.consentBox}>
              <input 
                type="checkbox" 
                onChange={(e) => setDocs({...docs, backgroundAuth: e.target.checked})} 
              />
              <span>I authorize Karggo to conduct a background check via Checkr.</span>
            </div>

            <button 
              disabled={!docs.backgroundAuth} 
              style={{...styles.primaryBtn, opacity: docs.backgroundAuth ? 1 : 0.3}} 
              onClick={nextStep}
            >
              SUBMIT_FOR_CLEARANCE
            </button>
          </section>
        )}

        {/* --- STEP 3: PENDING STATE --- */}
        {step === 3 && (
          <section style={styles.view}>
            <div style={styles.successCard}>
              <CheckCircle2 size={64} color="#39ff14" />
              <h1 style={{...styles.title, marginTop: '20px'}}>VETTING_IN_PROGRESS</h1>
              <p style={styles.statusText}>
                Our Ventura Sector Admin is reviewing your documents. 
                You will receive a notification within 24-48 hours once cleared.
              </p>
              <div style={styles.infoAlert}>
                <AlertTriangle size={16} color="#ffaa00" />
                <span>Do not go to loading docks until status is ACTIVE.</span>
              </div>
            </div>
          </section>
        )}
      </main>
    </div>
  );
};

const styles = {
  container: { height: '100vh', backgroundColor: '#000', color: '#fff', fontFamily: 'monospace', display: 'flex', flexDirection: 'column' },
  header: { padding: '50px 20px 0px' },
  logo: { fontSize: '12px', letterSpacing: '2px', color: '#39ff14', marginBottom: '20px' },
  progressTrack: { height: '2px', background: '#111', width: '100%', position: 'relative' },
  progressLine: { height: '100%', background: '#39ff14', transition: '0.5s ease' },
  main: { flex: 1, padding: '30px', display: 'flex', flexDirection: 'column', justifyContent: 'center' },
  view: { width: '100%', maxWidth: '500px', margin: '0 auto' },
  title: { fontSize: '16px', letterSpacing: '2px', marginBottom: '30px', textAlign: 'center' },
  grid: { display: 'flex', flexDirection: 'column', gap: '15px', marginBottom: '40px' },
  roleCard: { background: '#080808', border: '1px solid #111', padding: '20px', borderRadius: '12px', cursor: 'pointer', transition: '0.3s' },
  subtext: { fontSize: '11px', color: '#666', marginBottom: '25px', textAlign: 'center' },
  uploadBox: { background: '#080808', border: '1px solid #111', padding: '15px', borderRadius: '12px', display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '15px' },
  uploadBtn: { background: '#111', border: '1px solid #222', color: '#fff', fontSize: '10px', padding: '8px 12px', borderRadius: '4px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '5px' },
  consentBox: { display: 'flex', gap: '10px', alignItems: 'flex-start', margin: '30px 0', fontSize: '11px', color: '#888' },
  primaryBtn: { width: '100%', background: '#39ff14', color: '#000', padding: '18px', borderRadius: '8px', border: 'none', fontWeight: 'bold', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', cursor: 'pointer' },
  successCard: { textAlign: 'center', padding: '40px 20px' },
  statusText: { fontSize: '12px', color: '#666', lineHeight: '1.6', marginBottom: '30px' },
  infoAlert: { background: 'rgba(255,170,0,0.05)', border: '1px solid #ffaa00', padding: '15px', borderRadius: '8px', fontSize: '10px', color: '#ffaa00', display: 'flex', alignItems: 'center', gap: '10px' }
};

export default OnboardingPortal;