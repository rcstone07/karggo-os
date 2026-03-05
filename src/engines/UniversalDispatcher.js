import React, { useState } from 'react';
import { 
  Users, Truck, Zap, AlertTriangle, 
  Box, Home, ShieldCheck, UserPlus, 
  TrendingUp, Info, Lock
} from 'lucide-react';

/**
 * 🛰️ UNIVERSAL_DISPATCHER_v6.5 [PRODUCTION_READY]
 * Location: /src/engines/
 * * CORE RULES:
 * 1. SINGLE_ITEMS: Solo Driver + (1 to 3 Helpers). Restricted from Moving Companies.
 * 2. STRUCTURES (Home/Apt/Office/Storage): Moving Co + (0 to 4 Helpers). Restricted from Solo Drivers.
 * 3. MAX_CAPACITY: 4 Titans total for all single-category missions.
 */
const UniversalDispatcher = ({ missionType = 'SINGLE', currentRole = 'SOLO_DRIVER' }) => {
  const [mission] = useState({
    id: "MSN-805-OMEGA",
    category: missionType, // SINGLE, HOME, APT, OFFICE, STORAGE
    velocity: 'BLITZ',     // STANDARD, BOOST, BLITZ
    laborPoints: 120,      // AI-calculated weight/difficulty score
  });

  // LOGIC GATE: FIREWALL
  const isStructure = ['HOME', 'APT', 'OFFICE', 'STORAGE'].includes(missionType);
  const isSingle = missionType === 'SINGLE';

  const blockMovingCo = currentRole === 'MOVING_COMPANY' && isSingle;
  const blockSoloDriver = currentRole === 'SOLO_DRIVER' && isStructure;

  // LOGIC: SQUAD SCALING (Max 4)
  const getRequiredTitans = () => {
    // If it's a Blitz or high labor points, max out at 4.
    if (mission.velocity === 'BLITZ' || mission.laborPoints > 100) return 4;
    if (mission.velocity === 'BOOST' || mission.laborPoints > 60) return 3;
    return 2; // Karggo Hard Minimum (Driver + Helper)
  };

  const requiredCount = getRequiredTitans();

  if (blockMovingCo || blockSoloDriver) {
    return (
      <div style={styles.lockContainer}>
        <Lock size={48} color="#ff3131" />
        <h2 style={styles.lockTitle}>DISPATCH_RESTRICTED</h2>
        <p style={styles.lockText}>
          {blockMovingCo 
            ? "Moving Companies are unauthorized for Single-Item missions." 
            : "Solo Driver Units are unauthorized for Structure Relocations."}
        </p>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      {/* --- HUD --- */}
      <div style={styles.header}>
        <div style={styles.scopeBadge}>
          {isSingle ? <Box size={14} color="#39ff14" /> : <Home size={14} color="#39ff14" />}
          <span>{missionType}_MISSION</span>
        </div>
        <div style={styles.velocityBadge}>
          <Zap size={12} fill="#000" /> {mission.velocity}
        </div>
      </div>

      {/* --- SQUAD CONFIGURATION --- */}
      <div style={styles.squadCard}>
        <div style={styles.squadHeader}>
          <Users size={20} color="#39ff14" />
          <div>
            <h3 style={styles.squadTitle}>SQUAD_MANIFEST</h3>
            <span style={styles.squadSub}>Target Strength: {requiredCount} Titans</span>
          </div>
        </div>

        <div style={styles.visualRoster}>
          {[...Array(4)].map((_, i) => (
            <div key={i} style={i < requiredCount ? styles.slotActive : styles.slotEmpty}>
              <div style={styles.slotLabel}>TITAN_0{i + 1}</div>
              <div style={styles.slotRole}>
                {i === 0 
                  ? (isSingle ? 'DRIVER' : 'MOVING_CO') 
                  : (i < requiredCount ? 'HELPER' : 'OPEN')}
              </div>
            </div>
          ))}
        </div>

        <div style={styles.intelBox}>
          <Info size={16} color="#39ff14" />
          <p>
            {isSingle 
              ? `Single-Item Blitz: Scaling Solo Driver unit with ${requiredCount - 1} additional Titans.`
              : `Structure Relocation: Moving Company lead with ${requiredCount - 2 > 0 ? requiredCount - 2 : '0'} independent bridge helpers.`}
          </p>
        </div>
      </div>

      {/* --- SETTLEMENT --- */}
      <div style={styles.footer}>
        <div style={styles.payoutGroup}>
          <span style={styles.pLabel}>EST_SETTLEMENT</span>
          <span style={styles.pValue}>$285.00</span>
        </div>
        <button style={styles.acceptBtn}>
          {isSingle ? 'CLAIM_DRIVER_MISSION' : 'ACCEPT_COMPANY_MISSION'}
        </button>
      </div>
    </div>
  );
};

const styles = {
  container: { background: '#000', minHeight: '100vh', color: '#fff', fontFamily: 'monospace', padding: '30px' },
  header: { display: 'flex', justifyContent: 'space-between', marginBottom: '30px' },
  scopeBadge: { background: '#111', padding: '8px 15px', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '10px', fontSize: '10px', border: '1px solid #222' },
  velocityBadge: { background: '#39ff14', color: '#000', padding: '8px 15px', borderRadius: '8px', fontSize: '10px', fontWeight: '900', display: 'flex', alignItems: 'center', gap: '5px' },
  
  squadCard: { background: '#080808', border: '1px solid #111', padding: '25px', borderRadius: '24px' },
  squadHeader: { display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '30px' },
  squadTitle: { fontSize: '14px', margin: 0, letterSpacing: '1px' },
  squadSub: { fontSize: '9px', color: '#444' },

  visualRoster: { display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '10px', marginBottom: '30px' },
  slotActive: { background: '#000', border: '1px solid #39ff14', padding: '15px 5px', borderRadius: '12px', textAlign: 'center' },
  slotEmpty: { background: '#000', border: '1px solid #111', padding: '15px 5px', borderRadius: '12px', textAlign: 'center', opacity: 0.3 },
  slotLabel: { fontSize: '8px', color: '#444', marginBottom: '5px' },
  slotRole: { fontSize: '9px', fontWeight: 'bold', color: '#39ff14' },

  intelBox: { background: 'rgba(57,255,20,0.05)', padding: '15px', borderRadius: '12px', display: 'flex', gap: '12px', alignItems: 'center' },
  footer: { position: 'fixed', bottom: 0, left: 0, width: '100%', background: '#080808', borderTop: '1px solid #111', padding: '20px 30px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  pLabel: { fontSize: '9px', color: '#444' },
  pValue: { fontSize: '20px', fontWeight: '900' },
  acceptBtn: { background: '#39ff14', color: '#000', border: 'none', padding: '15px 25px', borderRadius: '12px', fontWeight: '900', fontSize: '11px' },
  
  lockContainer: { background: '#000', height: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '40px' },
  lockTitle: { color: '#ff3131', fontSize: '18px', marginTop: '20px', letterSpacing: '3px' },
  lockText: { color: '#444', fontSize: '12px', marginTop: '10px', maxWidth: '300px' }
};

export default UniversalDispatcher;