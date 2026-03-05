import React, { useState } from 'react';
import { 
  Box, Scan, Truck, Users, ChevronRight, 
  Zap, Clock, ShieldCheck, TrendingDown, 
  AlertCircle, Play, Pause
} from 'lucide-react';
import { KarggoTheme as theme } from '../theme/DesignSystem';

/**
 * 🛰️ AI_INVENTORY_SCANNER_v4.5 [VELOCITY_ENGINE]
 * Logic: 
 * - Standard: 2 Titans (100% Time)
 * - Pro: 3 Titans (70% Time)
 * - Blitz: 4 Titans (50% Time)
 */
const InventoryScanner = () => {
  const [missionScope, setMissionScope] = useState(null); 
  const [sessionStatus, setSessionStatus] = useState('IDLE'); 
  const [manifest, setManifest] = useState([]);
  const [maxPhysicalDifficulty, setMaxPhysicalDifficulty] = useState(1);
  const [laborScore, setLaborScore] = useState(0); 
  const [upsellLevel, setUpsellLevel] = useState(0); // 0 = Standard, 1 = +1 Titan, 2 = +2 Titans

  const addScannedItem = (name, difficulty, points) => {
    setManifest([...manifest, { id: Date.now(), name }]);
    setLaborScore(prev => prev + points);
    if (difficulty > maxPhysicalDifficulty) setMaxPhysicalDifficulty(difficulty);
  };

  // BASE LOGIC
  const mandatorySize = maxPhysicalDifficulty >= 3 ? 4 : (maxPhysicalDifficulty === 2 ? 3 : 2);
  const currentSquadSize = Math.min(4, mandatorySize + upsellLevel);

  // VELOCITY MATH
  const baseTime = laborScore * 2; // e.g., 100 points = 200 minutes
  const timeReduction = upsellLevel === 1 ? 0.7 : (upsellLevel === 2 ? 0.5 : 1);
  const estimatedMinutes = Math.round(baseTime * timeReduction);

  const canUpsell = currentSquadSize < 4;

  return (
    <div style={styles.container}>
      {/* --- HUD: SQUAD STRENGTH --- */}
      <div style={styles.viewport}>
        <div style={styles.hudTop}>
          <div style={styles.crewBadge}>
            <Users size={14} color="#39ff14" />
            <span>{currentSquadSize}_TITAN_SQUAD</span>
          </div>
          <div style={styles.velocityBadge}>
            <Clock size={14} color="#39ff14" />
            <span>{estimatedMinutes}_MIN_EST</span>
          </div>
        </div>
        
        <div style={styles.scannerInterface}>
           <div style={styles.aimBox}>
              <div style={styles.scanLine} />
           </div>
           <div style={styles.simButtons}>
              <button style={styles.miniBtn} onClick={() => addScannedItem("Standard", 1, 15)}>+ SCAN_ITEM</button>
              <button style={styles.miniBtnHeavy} onClick={() => addScannedItem("Heavy", 2, 40)}>+ SCAN_HEAVY</button>
           </div>
        </div>
      </div>

      {/* --- SPEED BOOST / REVENUE SECTION --- */}
      <div style={styles.bookingCard}>
        <h3 style={styles.sectionTitle}>MISSION_VELOCITY</h3>
        
        <div style={styles.velocityGrid}>
          {/* OPTION 1: STANDARD */}
          <div 
            style={upsellLevel === 0 ? styles.vCardActive : styles.vCard} 
            onClick={() => setUpsellLevel(0)}
          >
            <span style={styles.vLabel}>STANDARD</span>
            <span style={styles.vTime}>{baseTime}m</span>
            <span style={styles.vCrew}>{mandatorySize} MEN</span>
          </div>

          {/* OPTION 2: SPEED BOOST (Only if squad < 4) */}
          {canUpsell && (
            <div 
              style={upsellLevel === 1 ? styles.vCardBoost : styles.vCard} 
              onClick={() => setUpsellLevel(1)}
            >
              <Zap size={14} color={upsellLevel === 1 ? "#000" : "#39ff14"} />
              <span style={styles.vLabel}>BOOST</span>
              <span style={styles.vTime}>{Math.round(baseTime * 0.7)}m</span>
              <span style={styles.vCrew}>{mandatorySize + 1} MEN</span>
            </div>
          )}

          {/* OPTION 3: BLITZ (Only if squad < 4) */}
          {canUpsell && (mandatorySize + 2 <= 4) && (
            <div 
              style={upsellLevel === 2 ? styles.vCardBlitz : styles.vCard} 
              onClick={() => setUpsellLevel(2)}
            >
              <TrendingDown size={14} color={upsellLevel === 2 ? "#000" : "#39ff14"} />
              <span style={styles.vLabel}>BLITZ</span>
              <span style={styles.vTime}>{Math.round(baseTime * 0.5)}m</span>
              <span style={styles.vCrew}>4 MEN</span>
            </div>
          )}
        </div>

        <div style={styles.priceSummary}>
           <div style={styles.priceRow}>
              <span>BASE_SETTLEMENT:</span>
              <span>$140.00</span>
           </div>
           {upsellLevel > 0 && (
             <div style={styles.priceRowBoost}>
                <span>SPEED_BOOST_ADJUSTMENT:</span>
                <span>+${upsellLevel * 45}.00</span>
             </div>
           )}
           <div style={styles.totalRow}>
              <span>TOTAL_ESTIMATE:</span>
              <span style={{color: '#39ff14'}}>${140 + (upsellLevel * 45)}.00</span>
           </div>
        </div>

        <button style={styles.bookBtn}>
          CONFIRM_{currentSquadSize}_MAN_MISSION <ChevronRight size={18} />
        </button>
      </div>
    </div>
  );
};

const styles = {
  container: { background: '#000', height: '100vh', color: '#fff', fontFamily: 'monospace' },
  viewport: { height: '40vh', background: '#050505', position: 'relative', overflow: 'hidden' },
  hudTop: { position: 'absolute', top: '40px', left: '20px', right: '20px', display: 'flex', gap: '10px' },
  crewBadge: { background: '#000', border: '1px solid #39ff14', padding: '8px 15px', borderRadius: '10px', fontSize: '10px', display: 'flex', alignItems: 'center', gap: '8px' },
  velocityBadge: { background: '#000', border: '1px solid #111', padding: '8px 15px', borderRadius: '10px', fontSize: '10px', display: 'flex', alignItems: 'center', gap: '8px' },
  
  scannerInterface: { height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' },
  aimBox: { width: '140px', height: '140px', border: '1px solid rgba(57,255,20,0.2)', borderRadius: '30px', position: 'relative' },
  scanLine: { position: 'absolute', width: '100%', height: '1px', background: '#39ff14', boxShadow: '0 0 10px #39ff14', top: '50%' },
  simButtons: { position: 'absolute', bottom: '15px', display: 'flex', gap: '8px' },
  miniBtn: { background: '#111', color: '#fff', border: 'none', padding: '8px 12px', borderRadius: '8px', fontSize: '8px' },
  miniBtnHeavy: { background: '#111', color: '#ff3131', border: '1px solid #ff3131', padding: '8px 12px', borderRadius: '8px', fontSize: '8px' },

  bookingCard: { padding: '25px', background: '#080808', borderTop: '1px solid #111', flex: 1, display: 'flex', flexDirection: 'column' },
  sectionTitle: { fontSize: '10px', color: '#444', letterSpacing: '2px', marginBottom: '15px' },

  velocityGrid: { display: 'flex', gap: '10px', marginBottom: '25px' },
  vCard: { flex: 1, background: '#000', border: '1px solid #222', padding: '15px 10px', borderRadius: '12px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '5px', cursor: 'pointer' },
  vCardActive: { flex: 1, background: '#111', border: '1px solid #fff', padding: '15px 10px', borderRadius: '12px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '5px', cursor: 'pointer' },
  vCardBoost: { flex: 1, background: '#39ff14', border: '1px solid #39ff14', padding: '15px 10px', borderRadius: '12px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '5px', cursor: 'pointer', color: '#000' },
  vCardBlitz: { flex: 1, background: '#fff', border: '1px solid #fff', padding: '15px 10px', borderRadius: '12px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '5px', cursor: 'pointer', color: '#000' },
  vLabel: { fontSize: '8px', fontWeight: '900' },
  vTime: { fontSize: '14px', fontWeight: 'bold' },
  vCrew: { fontSize: '8px', opacity: 0.6 },

  priceSummary: { background: '#000', padding: '20px', borderRadius: '15px', border: '1px solid #111', marginBottom: '20px' },
  priceRow: { display: 'flex', justifyContent: 'space-between', fontSize: '10px', color: '#666', marginBottom: '8px' },
  priceRowBoost: { display: 'flex', justifyContent: 'space-between', fontSize: '10px', color: '#39ff14', marginBottom: '8px' },
  totalRow: { display: 'flex', justifyContent: 'space-between', fontSize: '14px', fontWeight: 'bold', borderTop: '1px solid #111', paddingTop: '10px' },

  bookBtn: { width: '100%', padding: '22px', background: '#39ff14', color: '#000', border: 'none', borderRadius: '15px', fontWeight: '900', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', marginTop: 'auto' }
};

export default InventoryScanner;