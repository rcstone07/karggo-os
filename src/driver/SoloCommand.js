import React, { useState } from 'react';
// 🛰️ Verified Lucide Imports for 2026
import { 
  Zap, 
  Navigation, 
  DollarSign, 
  Settings, 
  Award, 
  Box, 
  ChevronRight, 
  Activity, 
  MapPin 
} from 'lucide-react';

/**
 * 🛰️ SOLO_TITAN_COMMAND_v1.1
 * Fixed imports and added global keyframe animations for the Scanner.
 */
const SoloCommand = ({ driverName = "TITAN_01", vehicleModel = "FORD_F150_2024", titanGrade = "4.9" }) => {
  const [isOnline, setIsOnline] = useState(false);

  return (
    <div style={styles.container}>
      {/* Global CSS for the Scanner Animation */}
      <style>
        {`
          @keyframes scanLine {
            0% { top: 0%; opacity: 0; }
            50% { opacity: 1; }
            100% { top: 100%; opacity: 0; }
          }
        `}
      </style>

      {/* --- ELITE STATUS HEADER --- */}
      <header style={styles.header}>
        <div style={styles.profileArea}>
          <div style={styles.avatarGlow}>
            <div style={styles.avatar} />
          </div>
          <div>
            <h2 style={styles.driverName}>{driverName}</h2>
            <div style={styles.gradeBadge}>
              <Award size={10} color="#39ff14" /> 
              <span>GRADE: {titanGrade} // ELITE_SOLO</span>
            </div>
          </div>
        </div>
        <button 
          onClick={() => setIsOnline(!isOnline)}
          style={isOnline ? styles.onlineBtn : styles.offlineBtn}
        >
          {isOnline ? 'MISSION_READY' : 'GO_ACTIVE'}
        </button>
      </header>

      {/* --- THE ASSET VISUALIZER --- */}
      <div style={styles.assetCard}>
        <div style={styles.assetInfo}>
          <span style={styles.assetTag}>ACTIVE_ASSET: {vehicleModel}</span>
          <span style={styles.vinTag}>VIN_VERIFIED_10YR_COMPLIANT</span>
        </div>
        <div style={styles.visualizerArea}>
           <div style={styles.mock3DVehicle}>
              <Navigation size={60} color="#39ff14" fill="#39ff14" style={{ transform: 'rotate(45deg)' }} />
           </div>
           <div style={styles.scannerLine} />
        </div>
      </div>

      {/* --- LIVE ANALYTICS HUD --- */}
      <div style={styles.analyticsGrid}>
        <div style={styles.statBox}>
          <span style={styles.sLabel}>SHIFT_EARNINGS</span>
          <span style={styles.sValue}>$342.50</span>
        </div>
        <div style={styles.statBox}>
          <span style={styles.sLabel}>MISSIONS_COMPLETED</span>
          <span style={styles.sValue}>4</span>
        </div>
        <div style={styles.statBox}>
          <span style={styles.sLabel}>EXP_UPLIFT</span>
          <span style={styles.sValue}>+450</span>
        </div>
      </div>

      {/* --- ACTIVE MISSION RADAR --- */}
      <div style={styles.missionSection}>
        <div style={styles.sectionHeader}>
          <Activity size={14} color="#39ff14" />
          <span>AVAILABLE_MISSIONS_IN_805</span>
        </div>

        {isOnline ? (
          <div style={styles.missionCard}>
            <div style={styles.mTop}>
              <div style={styles.mType}>SINGLE_ITEM_TRANSPORT</div>
              <div style={styles.mPrice}>$85.00</div>
            </div>
            <div style={styles.mLocation}>
              <MapPin size={12} color="#444" />
              <span>OXNARD_BLVD {'>'} VENTURA_AVE</span>
            </div>
            <div style={styles.mMeta}>
              <Box size={12} color="#39ff14" /> 
              <span>65 CU_FT // NO_STAIRS</span>
            </div>
            <button style={styles.acceptBtn}>
              ACCEPT_MISSION <ChevronRight size={18} />
            </button>
          </div>
        ) : (
          <div style={styles.idleState}>
            SIGNAL_OFFLINE // CONNECT_TO_SAT_LINK_FOR_MISSIONS
          </div>
        )}
      </div>
    </div>
  );
};

const styles = {
  container: { background: '#000', minHeight: '100vh', padding: '50px 20px', color: '#fff', fontFamily: 'monospace' },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px' },
  profileArea: { display: 'flex', alignItems: 'center', gap: '15px' },
  avatarGlow: { padding: '2px', background: 'linear-gradient(45deg, #39ff14, #000)', borderRadius: '50%' },
  avatar: { width: '45px', height: '45px', borderRadius: '50%', background: '#111' },
  driverName: { fontSize: '16px', fontWeight: '900', margin: 0, letterSpacing: '1px' },
  gradeBadge: { display: 'flex', alignItems: 'center', gap: '5px', fontSize: '8px', color: '#39ff14', marginTop: '4px' },
  onlineBtn: { background: '#39ff14', color: '#000', border: 'none', padding: '12px 20px', borderRadius: '12px', fontWeight: '900', fontSize: '10px', cursor: 'pointer' },
  offlineBtn: { background: '#111', color: '#444', border: 'none', padding: '12px 20px', borderRadius: '12px', fontWeight: '900', fontSize: '10px', cursor: 'pointer' },
  assetCard: { background: 'linear-gradient(180deg, #080808 0%, #000 100%)', border: '1px solid #111', borderRadius: '24px', padding: '25px', marginBottom: '25px', position: 'relative', overflow: 'hidden' },
  assetInfo: { display: 'flex', flexDirection: 'column', gap: '5px', position: 'relative', zIndex: 2 },
  assetTag: { fontSize: '10px', fontWeight: 'bold', color: '#fff' },
  vinTag: { fontSize: '7px', color: '#39ff14', letterSpacing: '1px' },
  visualizerArea: { height: '120px', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' },
  mock3DVehicle: { opacity: 0.8 },
  scannerLine: { position: 'absolute', top: 0, left: 0, right: 0, height: '2px', background: '#39ff14', boxShadow: '0 0 15px #39ff14', animation: 'scanLine 3s linear infinite' },
  analyticsGrid: { display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '10px', marginBottom: '30px' },
  statBox: { background: '#050505', border: '1px solid #111', padding: '15px 10px', borderRadius: '18px', textAlign: 'center' },
  sLabel: { fontSize: '6px', color: '#444', display: 'block', marginBottom: '8px' },
  sValue: { fontSize: '14px', fontWeight: 'bold', color: '#39ff14' },
  missionSection: { marginTop: '20px' },
  sectionHeader: { display: 'flex', alignItems: 'center', gap: '10px', fontSize: '10px', color: '#444', marginBottom: '20px', letterSpacing: '1px' },
  missionCard: { background: '#080808', border: '1px solid #1a1a1a', borderRadius: '24px', padding: '25px' },
  mTop: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' },
  mType: { fontSize: '12px', fontWeight: 'bold' },
  mPrice: { fontSize: '18px', fontWeight: '900', color: '#39ff14' },
  mLocation: { display: 'flex', alignItems: 'center', gap: '8px', fontSize: '10px', color: '#666', marginBottom: '10px' },
  mMeta: { display: 'flex', alignItems: 'center', gap: '10px', fontSize: '9px', color: '#333', marginBottom: '20px' },
  acceptBtn: { width: '100%', background: '#fff', color: '#000', border: 'none', padding: '18px', borderRadius: '14px', fontWeight: '900', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', cursor: 'pointer' },
  idleState: { textAlign: 'center', padding: '40px', color: '#222', fontSize: '10px', border: '1px dashed #111', borderRadius: '24px' }
};

export default SoloCommand;