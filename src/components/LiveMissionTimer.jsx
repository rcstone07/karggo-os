import React, { useState, useEffect } from 'react';
import { 
  Clock, Navigation, CheckCircle, Activity, 
  ChevronRight, Package, ShieldCheck, DollarSign, 
  Users, Camera, AlertTriangle 
} from 'lucide-react';

/**
 * ⚡ KARGGO LIVE_MISSION_HUD v2.1 [KARGGO_805_CORE]
 * Feature: 3-Photo Gated Completion, AI Crew Scaling Awareness, & Dynamic Settlement
 */
const LiveMissionTimer = ({ mission, onComplete, platformFeePct = 0.15 }) => {
  const [seconds, setSeconds] = useState(0);
  const [phaseIndex, setPhaseIndex] = useState(0);
  const [isSettling, setIsSettling] = useState(false);
  const [photos, setPhotos] = useState([]); // Array to hold proof-of-delivery 
  
  const phases = [
    { id: 'EN_ROUTE', label: 'APPROACHING_SOURCE' },
    { id: 'LOADING', label: 'CARGO_SECUREMENT' }, 
    { id: 'TRANSIT', label: 'IN_TRANSIT_TO_DEST' },
    { id: 'UNLOADING', label: 'VERIFICATION_REQUIRED' } // Gated by 3 photos
  ];

  // ⏱️ TIME-IN-STATUS ENGINE
  useEffect(() => {
    let timer;
    if (phaseIndex >= 1 && !isSettling) { 
      timer = setInterval(() => setSeconds(prev => prev + 1), 1000);
    }
    return () => clearInterval(timer);
  }, [phaseIndex, isSettling]);

  const formatTime = (s) => {
    const mins = Math.floor(s / 60);
    const secs = s % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  // Proof of Delivery logic
  const handleCapture = () => {
    if (photos.length < 3) {
      setPhotos([...photos, `proof_${photos.length + 1}.jpg`]);
    }
  };

  /**
   * 💸 DYNAMIC SETTLEMENT UPLINK
   * Released only after 3-photo proof if customer is unavailable
   */
  const finalizeMission = async () => {
    if (photos.length < 3) return; // Strict block
    
    setIsSettling(true);
    try {
      const karggoShare = mission.totalPrice * platformFeePct;
      const moverPool = mission.totalPrice - karggoShare;

      const response = await fetch(`http://localhost:8081/api/admin/release-settlement/${mission.id}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          settlementAmount: moverPool,
          karggoRevenue: karggoShare,
          titanCount: mission.titanCount || 2,
          proofUrls: photos 
        })
      });
      
      const data = await response.json();
      if (data.success) onComplete();
    } catch (err) {
      console.error("📡 SETTLEMENT_FAILURE: Re-attempting 805_CORE connection...");
      setIsSettling(false);
    }
  };

  const nextPhase = () => {
    if (phaseIndex < phases.length - 1) {
      setPhaseIndex(prev => prev + 1);
    } else {
      finalizeMission();
    }
  };

  const isFinalPhase = phaseIndex === phases.length - 1;
  const canFinalize = !isFinalPhase || photos.length >= 3;

  return (
    <div style={styles.container}>
      {/* --- UPPER HUD: STATUS BREADCRUMB --- */}
      <div style={styles.header}>
        <Activity size={18} color="#39ff14" className="pulse-animation" />
        <h2 style={styles.status}>{phases[phaseIndex].id}</h2>
      </div>

      {/* --- THE MISSION CLOCK --- */}
      <div style={styles.timerDisplay}>
        <div style={styles.glowCircle}>
          <h1 style={styles.timeText}>{formatTime(seconds)}</h1>
          <span style={styles.timeLabel}>EXTRACTION_ELAPSED</span>
        </div>
        {mission.titanCount > 2 && (
          <div style={styles.boostTag}>🚀 {mission.titanCount}M_SPEED_BONUS</div>
        )}
      </div>

      {/* --- PROOF OF DELIVERY (PHASE 4 GATE) --- */}
      {isFinalPhase && (
        <div style={styles.photoGate}>
          <div style={styles.gateInfo}>
            <AlertTriangle size={14} color="#ffaa00" />
            <span>3_PHOTOS_REQUIRED_FOR_SETTLEMENT</span>
          </div>
          <div style={styles.photoGrid}>
            {[0, 1, 2].map(i => (
              <div key={i} style={{...styles.slot, borderColor: photos[i] ? '#39ff14' : '#222'}} onClick={handleCapture}>
                {photos[i] ? <CheckCircle size={20} color="#39ff14" /> : <Camera size={20} color="#333" />}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* --- ACTIVE CARGO MANIFEST --- */}
      <div style={styles.manifestCard}>
        <div style={styles.manifestHeader}>
          <div style={styles.manifestLabel}>
            <Users size={14} color="#39ff14" />
            <span>TITAN_TEAM: {mission.titanCount || 2}</span>
          </div>
          <div style={styles.payoutTag}>
            <DollarSign size={12} />
            {(mission.totalPrice * (1 - platformFeePct)).toFixed(2)}
          </div>
        </div>
        <h3 style={styles.itemName}>{mission.itemDescription}</h3>
        <div style={styles.metaInfo}>
          <div style={styles.locationRow}>
            <Navigation size={14} color="#666" />
            <span>{mission.territory || 'SECTOR_805_LOCKED'}</span>
          </div>
          <div style={styles.weightClass}>
            <span>{mission.weight} LBS</span>
          </div>
        </div>
      </div>

      {/* --- COMMAND BUTTON --- */}
      <div style={{width: '100%'}}>
        <button 
          style={{
              ...styles.actionBtn, 
              backgroundColor: !canFinalize ? '#111' : '#39ff14',
              color: !canFinalize ? '#444' : '#000',
              opacity: isSettling ? 0.7 : 1
          }} 
          onClick={nextPhase}
          disabled={isSettling || !canFinalize}
        >
          {isSettling ? 'PROCESSING_805_DISTRIBUTION...' : (isFinalPhase ? 'FINALIZE_&_RELEASE_FUNDS' : 'ADVANCE_PHASE')}
          {!isSettling && <ChevronRight size={20} />}
        </button>
      </div>

      <style>
        {`
          @keyframes pulse {
            0% { opacity: 1; transform: scale(1); }
            50% { opacity: 0.5; transform: scale(0.95); }
            100% { opacity: 1; transform: scale(1); }
          }
          .pulse-animation { animation: pulse 2s infinite ease-in-out; }
        `}
      </style>
    </div>
  );
};

const styles = {
  container: { backgroundColor: '#000', height: '100vh', padding: '40px 25px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'space-between', fontFamily: 'monospace' },
  header: { display: 'flex', alignItems: 'center', gap: '10px', background: 'rgba(57, 255, 20, 0.05)', border: '1px solid #39ff14', padding: '12px 24px', borderRadius: '40px' },
  status: { fontSize: '10px', letterSpacing: '3px', color: '#39ff14', margin: 0, fontWeight: 'bold' },
  timerDisplay: { position: 'relative', margin: '20px 0' },
  glowCircle: { width: '200px', height: '200px', borderRadius: '50%', border: '1px solid #1a1a1a', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' },
  timeText: { fontSize: '56px', fontWeight: '900', margin: 0, color: '#fff' },
  timeLabel: { fontSize: '8px', color: '#444', letterSpacing: '2px' },
  boostTag: { position: 'absolute', bottom: '-10px', left: '50%', transform: 'translateX(-50%)', background: '#00d4ff', color: '#000', padding: '4px 12px', borderRadius: '10px', fontSize: '9px', fontWeight: '900' },
  photoGate: { width: '100%', background: 'rgba(255,170,0,0.05)', border: '1px solid rgba(255,170,0,0.2)', borderRadius: '20px', padding: '20px' },
  gateInfo: { display: 'flex', alignItems: 'center', gap: '8px', fontSize: '9px', color: '#ffaa00', marginBottom: '15px', fontWeight: 'bold' },
  photoGrid: { display: 'flex', gap: '15px', justifyContent: 'center' },
  slot: { width: '60px', height: '60px', borderRadius: '12px', border: '2px dashed #222', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' },
  manifestCard: { background: '#0a0a0a', border: '1px solid #1a1a1a', width: '100%', padding: '25px', borderRadius: '24px' },
  manifestHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' },
  manifestLabel: { display: 'flex', alignItems: 'center', gap: '8px', fontSize: '9px', color: '#444' },
  payoutTag: { fontSize: '12px', color: '#39ff14', fontWeight: 'bold' },
  itemName: { fontSize: '1.2rem', fontWeight: 'bold', margin: '0 0 10px 0', color: '#fff' },
  metaInfo: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  locationRow: { display: 'flex', alignItems: 'center', gap: '8px', fontSize: '11px', color: '#666' },
  weightClass: { fontSize: '10px', color: '#39ff14', fontWeight: 'bold' },
  actionBtn: { width: '100%', padding: '24px', borderRadius: '20px', border: 'none', fontWeight: '900', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', fontSize: '14px', cursor: 'pointer' }
};

export default LiveMissionTimer;