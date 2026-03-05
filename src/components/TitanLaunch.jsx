import React, { useState, useEffect } from 'react';
import { 
  Zap, ShieldCheck, Cpu, 
  Fingerprint, Loader2, ChevronRight,
  Globe, Truck
} from 'lucide-react';

/**
 * 🛰️ TITAN_LAUNCH_SEQUENCE v1.0
 * The high-impact entry point for the Karggo App.
 */
const TitanLaunch = ({ onInitialize }) => {
  const [stage, setStage] = useState('SPLASH'); // SPLASH -> AUTH -> INITIALIZING
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (stage === 'INITIALIZING') {
      const interval = setInterval(() => {
        setProgress(prev => {
          if (prev >= 100) {
            clearInterval(interval);
            setTimeout(() => onInitialize(), 500);
            return 100;
          }
          return prev + 1.5;
        });
      }, 30);
      return () => clearInterval(interval);
    }
  }, [stage]);

  return (
    <div style={styles.container}>
      {/* --- STAGE 1: THE BRAND STATEMENT --- */}
      {stage === 'SPLASH' && (
        <div style={styles.contentWrap}>
          <div style={styles.logoPulse}>
            <div style={styles.kBox}>K</div>
          </div>
          <h1 style={styles.brandTitle}>KARGGO</h1>
          <p style={styles.tagline}>LOGISTICS_REDEFINED_2026</p>
          
          <div style={styles.footerAction}>
            <button 
              style={styles.initBtn} 
              onClick={() => setStage('AUTH')}
            >
              INITIALIZE_TITAN_ID <ChevronRight size={18} />
            </button>
          </div>
        </div>
      )}

      {/* --- STAGE 2: BIOMETRIC AUTH SIMULATION --- */}
      {stage === 'AUTH' && (
        <div style={styles.contentWrap}>
          <div style={styles.authRing}>
             <Fingerprint size={60} color="#39ff14" style={styles.fingerprint} />
             <div style={styles.scanningLine} />
          </div>
          <h2 style={styles.authTitle}>SCANNING_BIOMETRICS...</h2>
          <p style={styles.authSub}>Verifying identity against Ventura Sector Database.</p>
          
          <button 
            style={styles.verifyBtn} 
            onClick={() => setStage('INITIALIZING')}
          >
            CONFIRM_IDENTITY
          </button>
        </div>
      )}

      {/* --- STAGE 3: BOOT SEQUENCE --- */}
      {stage === 'INITIALIZING' && (
        <div style={styles.contentWrap}>
          <div style={styles.bootLog}>
             <p style={styles.logLine}>[OK] CONNECTING_TO_KARGGO_MESH</p>
             <p style={styles.logLine}>[OK] SYNCING_LIVE_MAP_TILES</p>
             <p style={styles.logLine}>[OK] SECURING_WALLET_UPLINK</p>
             <p style={styles.logLine}>[OK] FETCHING_SECTOR_DEMAND</p>
          </div>
          
          <div style={styles.loadingBarContainer}>
            <div style={{...styles.loadingBarFill, width: `${progress}%`}} />
          </div>
          
          <div style={styles.loadingFooter}>
            <Loader2 size={16} className="animate-spin" color="#39ff14" />
            <span>BOOTING_OS_v4.2.0... {Math.round(progress)}%</span>
          </div>
        </div>
      )}
    </div>
  );
};

const styles = {
  container: { backgroundColor: '#000', height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontFamily: 'monospace', overflow: 'hidden' },
  contentWrap: { display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', width: '80%' },
  
  // SPLASH
  logoPulse: { width: '80px', height: '80px', background: '#39ff14', borderRadius: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '20px', boxShadow: '0 0 30px rgba(57,255,20,0.3)' },
  kBox: { fontSize: '42px', fontWeight: '900', color: '#000' },
  brandTitle: { fontSize: '32px', letterSpacing: '8px', margin: '0 0 10px 0', fontWeight: '900' },
  tagline: { fontSize: '10px', color: '#444', letterSpacing: '4px' },
  footerAction: { position: 'absolute', bottom: '80px', width: '100%', display: 'flex', justifyContent: 'center' },
  initBtn: { background: 'transparent', border: '1px solid #222', color: '#fff', padding: '15px 30px', borderRadius: '12px', fontSize: '12px', letterSpacing: '2px', display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' },

  // AUTH
  authRing: { width: '150px', height: '150px', border: '2px solid #111', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', marginBottom: '40px', overflow: 'hidden' },
  fingerprint: { opacity: 0.8 },
  scanningLine: { position: 'absolute', top: 0, width: '100%', height: '2px', background: '#39ff14', boxShadow: '0 0 15px #39ff14', animation: 'scan 2s infinite ease-in-out' },
  authTitle: { fontSize: '14px', letterSpacing: '2px', color: '#fff', marginBottom: '10px' },
  authSub: { fontSize: '10px', color: '#444', maxWidth: '200px', lineHeight: '1.6' },
  verifyBtn: { marginTop: '40px', background: '#fff', color: '#000', border: 'none', padding: '12px 30px', borderRadius: '8px', fontWeight: 'bold', fontSize: '12px' },

  // INITIALIZING
  bootLog: { textAlign: 'left', width: '100%', marginBottom: '40px' },
  logLine: { fontSize: '10px', color: '#39ff14', margin: '5px 0', opacity: 0.8 },
  loadingBarContainer: { width: '100%', height: '2px', background: '#111', borderRadius: '2px', marginBottom: '15px' },
  loadingBarFill: { height: '100%', background: '#39ff14', boxShadow: '0 0 10px #39ff14' },
  loadingFooter: { display: 'flex', alignItems: 'center', gap: '10px', fontSize: '9px', color: '#444' }
};

export default TitanLaunch;