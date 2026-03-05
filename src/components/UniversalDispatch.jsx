import React, { useState } from 'react';
import { 
  Zap, Shield, Truck, Package, 
  MapPin, Clock, Star, Trophy 
} from 'lucide-react';

/**
 * 🛰️ UNIVERSAL_DISPATCH_v3.0
 * The "Pinnacle" logic: Routes missions to Independent Titans OR Registered Corps.
 */
const UniversalDispatch = ({ missionData }) => {
  const [matchingTier, setMatchingTier] = useState(missionData.scale || 'CORE');

  const tiers = {
    CORE: { label: 'TITAN_SOLO', capacity: 'Single Item', icon: <Package />, color: '#39ff14' },
    ELITE: { label: 'TITAN_DUO', capacity: 'Small Apt / Studio', icon: <Truck />, color: '#00ccff' },
    COMMAND: { label: 'TITAN_CORP', capacity: 'Home / Office', icon: <Shield />, color: '#ffaa00' }
  };

  return (
    <div style={styles.container}>
      {/* --- MISSION INTELLIGENCE --- */}
      <div style={styles.missionHeader}>
        <div style={styles.badge}>MISSION_ID: {missionData.id || 'K-805-PRIME'}</div>
        <h2 style={styles.mainTitle}>SELECT_MISSION_FORCE</h2>
      </div>

      <div style={styles.tierContainer}>
        {Object.entries(tiers).map(([key, tier]) => (
          <div 
            key={key} 
            style={{
              ...styles.tierCard, 
              borderColor: matchingTier === key ? tier.color : '#111',
              opacity: matchingTier === key ? 1 : 0.4
            }}
          >
            <div style={{...styles.tierIcon, color: tier.color}}>{tier.icon}</div>
            <div style={styles.tierMeta}>
              <span style={styles.tierName}>{tier.label}</span>
              <span style={styles.tierDesc}>{tier.capacity}</span>
            </div>
            {matchingTier === key && (
              <div style={styles.livePulse}>
                <div style={{...styles.pulseDot, backgroundColor: tier.color}} />
                <span>3_UNITS_IN_RANGE</span>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* --- THE FUN PART: GAMIFIED PROGRESS --- */}
      <div style={styles.experienceBox}>
        <div style={styles.expHeader}>
          <Trophy size={16} color="#39ff14" />
          <span>YOU'RE_IN_GOOD_HANDS</span>
        </div>
        <p style={styles.expText}>
          Your Mission is backed by the **Karggo $1M Guarantee**. 
          Sit back, grab a coffee, and watch your Titans work.
        </p>
      </div>

      <button style={styles.confirmBtn}>
        REQUEST_INSTANT_RESERVE <Zap size={18} fill="#000" />
      </button>
    </div>
  );
};

const styles = {
  container: { background: '#000', padding: '30px', color: '#fff', fontFamily: 'monospace', borderRadius: '30px', border: '1px solid #111' },
  missionHeader: { marginBottom: '30px' },
  badge: { fontSize: '9px', color: '#39ff14', border: '1px solid #39ff14', padding: '4px 8px', borderRadius: '4px', display: 'inline-block', marginBottom: '10px' },
  mainTitle: { fontSize: '24px', letterSpacing: '2px', fontWeight: '900' },
  
  tierContainer: { display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '30px' },
  tierCard: { background: '#080808', border: '1px solid #111', padding: '20px', borderRadius: '20px', display: 'flex', alignItems: 'center', gap: '20px', transition: '0.3s' },
  tierIcon: { width: '40px', height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#000', borderRadius: '12px', border: '1px solid #111' },
  tierMeta: { flex: 1, display: 'flex', flexDirection: 'column' },
  tierName: { fontSize: '14px', fontWeight: 'bold', letterSpacing: '1px' },
  tierDesc: { fontSize: '10px', color: '#444' },
  
  livePulse: { display: 'flex', alignItems: 'center', gap: '8px', fontSize: '9px', fontWeight: 'bold' },
  pulseDot: { width: '6px', height: '6px', borderRadius: '50%' },

  experienceBox: { background: 'linear-gradient(145deg, #0a0a0a 0%, #000 100%)', padding: '20px', borderRadius: '18px', border: '1px solid #1a1a1a', marginBottom: '30px' },
  expHeader: { display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px', fontSize: '12px', fontWeight: 'bold', color: '#39ff14' },
  expText: { fontSize: '11px', color: '#666', lineHeight: '1.6' },

  confirmBtn: { width: '100%', background: '#39ff14', color: '#000', border: 'none', padding: '20px', borderRadius: '16px', fontWeight: '900', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px', cursor: 'pointer' }
};

export default UniversalDispatch;