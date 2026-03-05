import React from 'react';
import { ShieldCheck, Zap, Navigation, ChevronRight } from 'lucide-react';

/**
 * ⚡ ACTIVATION_SPLASH v1.0
 * Purpose: The "First Launch" experience after Admin Approval.
 */
const ActivationSplash = ({ onStart }) => {
  return (
    <div style={styles.overlay}>
      <div style={styles.container}>
        <div style={styles.glitchBox}>
          <ShieldCheck size={80} color="#39ff14" />
        </div>
        
        <h1 style={styles.statusText}>STATUS: ACTIVE</h1>
        <h2 style={styles.title}>805_SECTOR_UNLOCKED</h2>
        
        <div style={styles.intelBox}>
          <div style={styles.intelRow}>
            <span style={styles.label}>CREDENTIALS:</span>
            <span style={styles.value}>VERIFIED_BY_ADMIN</span>
          </div>
          <div style={styles.intelRow}>
            <span style={styles.label}>PAYOUT_UPLINK:</span>
            <span style={styles.value}>STRIPE_CONNECTED</span>
          </div>
          <div style={styles.intelRow}>
            <span style={styles.label}>RADAR_RANGE:</span>
            <span style={styles.value}>50_MILES</span>
          </div>
        </div>

        <p style={styles.missionBrief}>
          Welcome to the fleet. Your background check is cleared. You are now authorized to accept missions and release payouts.
        </p>

        <button style={styles.launchBtn} onClick={onStart}>
          ENTER_LIVE_RADAR <Navigation size={20} fill="#000" />
        </button>
      </div>
    </div>
  );
};

const styles = {
  overlay: { position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: '#000', zIndex: 10000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '30px' },
  container: { textAlign: 'center', maxWidth: '400px', fontFamily: 'monospace' },
  statusText: { fontSize: '10px', letterSpacing: '4px', color: '#39ff14', marginBottom: '10px', fontWeight: 'bold' },
  title: { fontSize: '24px', letterSpacing: '2px', color: '#fff', marginBottom: '40px', fontWeight: '900' },
  intelBox: { background: '#080808', border: '1px solid #111', padding: '20px', borderRadius: '15px', marginBottom: '30px', textAlign: 'left' },
  intelRow: { display: 'flex', justifyContent: 'space-between', marginBottom: '10px', fontSize: '10px' },
  label: { color: '#444' },
  value: { color: '#39ff14', fontWeight: 'bold' },
  missionBrief: { fontSize: '12px', color: '#666', lineHeight: '1.6', marginBottom: '40px' },
  launchBtn: { width: '100%', padding: '20px', background: '#39ff14', color: '#000', border: 'none', borderRadius: '18px', fontWeight: '900', fontSize: '14px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '15px', cursor: 'pointer', boxShadow: '0 0 20px rgba(57, 255, 20, 0.3)' }
};

export default ActivationSplash;