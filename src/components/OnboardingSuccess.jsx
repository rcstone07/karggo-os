import React from 'react';
import { 
  CheckCircle, Rocket, ShieldCheck, 
  ArrowRight, CreditCard, Star 
} from 'lucide-react';

/**
 * 🛰️ ONBOARDING_SUCCESS v1.0
 * The final destination after the C-Corp/Stripe handshake.
 */
const OnboardingSuccess = ({ onStartMissions }) => {
  return (
    <div style={styles.container}>
      <div style={styles.content}>
        {/* --- SUCCESS ICON --- */}
        <div style={styles.iconCircle}>
          <CheckCircle size={48} color="#39ff14" />
        </div>

        <h1 style={styles.title}>UPLINK_ESTABLISHED</h1>
        <p style={styles.sub}>Your Titan Identity has been verified by Karggo Corp.</p>

        {/* --- STATUS CARDS --- */}
        <div style={styles.statusGrid}>
          <div style={styles.statusCard}>
            <ShieldCheck size={18} color="#39ff14" />
            <div style={styles.statusInfo}>
              <span style={styles.statusLabel}>BACKGROUND_CHECK</span>
              <span style={styles.statusValue}>CLEARED</span>
            </div>
          </div>

          <div style={styles.statusCard}>
            <CreditCard size={18} color="#39ff14" />
            <div style={styles.statusInfo}>
              <span style={styles.statusLabel}>PAYMENT_VAULT</span>
              <span style={styles.statusValue}>ACTIVE</span>
            </div>
          </div>
        </div>

        {/* --- THE NEXT STEP --- */}
        <div style={styles.missionBrief}>
          <Star size={14} color="#ffaa00" />
          <span>You are now eligible for Lead & Support missions in the Ventura Sector.</span>
        </div>

        <button style={styles.launchBtn} onClick={onStartMissions}>
          ENTER_MISSION_HUB <Rocket size={20} />
        </button>
      </div>

      <footer style={styles.footer}>
        <p>© 2026 KARGGO_LOGISTICS_CORP // SECURE_PLATFORM</p>
      </footer>
    </div>
  );
};

const styles = {
  container: { backgroundColor: '#000', height: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: '#fff', fontFamily: 'monospace', padding: '20px' },
  content: { maxWidth: '400px', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center' },
  iconCircle: { width: '100px', height: '100px', background: 'rgba(57,255,20,0.05)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '30px', border: '1px solid rgba(57,255,20,0.2)' },
  title: { fontSize: '28px', letterSpacing: '4px', margin: '0 0 10px 0', fontWeight: '900' },
  sub: { fontSize: '11px', color: '#444', marginBottom: '40px', lineHeight: '1.6' },
  
  statusGrid: { width: '100%', display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '40px' },
  statusCard: { background: '#080808', border: '1px solid #111', padding: '15px 20px', borderRadius: '16px', display: 'flex', alignItems: 'center', gap: '15px', textAlign: 'left' },
  statusInfo: { display: 'flex', flexDirection: 'column' },
  statusLabel: { fontSize: '8px', color: '#444', letterSpacing: '1px' },
  statusValue: { fontSize: '12px', fontWeight: 'bold', color: '#fff', marginTop: '2px' },
  
  missionBrief: { display: 'flex', alignItems: 'center', gap: '10px', fontSize: '10px', color: '#666', marginBottom: '40px', padding: '0 20px' },
  
  launchBtn: { background: '#39ff14', color: '#000', border: 'none', padding: '20px 40px', borderRadius: '14px', fontWeight: 'bold', fontSize: '14px', display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer', width: '100%', justifyContent: 'center', boxShadow: '0 0 20px rgba(57,255,20,0.2)' },
  
  footer: { position: 'absolute', bottom: '30px', fontSize: '8px', color: '#222', letterSpacing: '2px' }
};

export default OnboardingSuccess;