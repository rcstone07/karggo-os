import React, { useState, useEffect } from 'react';
import { 
  MapPin, Clock, CheckCircle2, Circle, 
  Phone, MessageSquare, ShieldCheck, 
  Navigation, Zap, Activity 
} from 'lucide-react';

/**
 * 🛰️ ACTIVE_MISSION_COMMAND v1.0
 * The Customer's "Eye in the Sky" during the move.
 */
const ActiveMissionCommand = ({ missionId, crewCount }) => {
  const [currentStep, setCurrentStep] = useState(2); // 0: Dispatch, 1: Arrival, 2: Loading, 3: Transit, 4: Delivery
  
  const missionSteps = [
    { label: 'TITAN_DISPATCH', sub: 'Units en route to Origin' },
    { label: 'PRE_FLIGHT_CHECK', sub: 'Inventory verification & Padding' },
    { label: 'LOAD_PHASE', sub: 'Strategic payload placement' },
    { label: 'TRANSIT_VECTORS', sub: 'GPS-monitored transport' },
    { label: 'MISSION_COMPLETE', sub: 'Final placement & Sign-off' }
  ];

  return (
    <div style={styles.container}>
      {/* --- LIVE HUD --- */}
      <div style={styles.hudHeader}>
        <div style={styles.liveStatus}>
          <Activity size={12} color="#39ff14" className="animate-pulse" />
          <span>LIVE_MISSION_FEED</span>
        </div>
        <div style={styles.missionId}>ID_{missionId}</div>
      </div>

      {/* --- TACTICAL MAP (SIMULATED) --- */}
      <div style={styles.mapContainer}>
        <div style={styles.mapGraphic}>
           {/* Mock Map Lines */}
           <div style={styles.mapLine} />
           <div style={styles.destinationPin}><MapPin size={20} color="#fff" /></div>
           <div style={styles.truckMarker}>
              <Navigation size={18} fill="#39ff14" color="#39ff14" />
              <div style={styles.truckPulse} />
           </div>
        </div>
        <div style={styles.etaBox}>
           <span style={styles.etaLabel}>EST_COMPLETION</span>
           <span style={styles.etaTime}>14:45 PM</span>
        </div>
      </div>

      {/* --- MISSION CHECKLIST --- */}
      <div style={styles.checklist}>
        {missionSteps.map((step, index) => (
          <div key={index} style={{
            ...styles.stepRow,
            opacity: index > currentStep ? 0.3 : 1
          }}>
            <div style={styles.stepIcon}>
              {index < currentStep ? (
                <CheckCircle2 size={20} color="#39ff14" />
              ) : index === currentStep ? (
                <div style={styles.activeRing}><div style={styles.activeCore} /></div>
              ) : (
                <Circle size={20} color="#222" />
              )}
            </div>
            <div style={styles.stepInfo}>
              <span style={styles.stepLabel}>{step.label}</span>
              <span style={styles.stepSub}>{step.sub}</span>
            </div>
            {index === currentStep && <Zap size={14} color="#39ff14" />}
          </div>
        ))}
      </div>

      {/* --- CREW COMS --- */}
      <div style={styles.crewComs}>
        <div style={styles.crewHeader}>
          <div style={styles.crewAvatars}>
            {[...Array(crewCount)].map((_, i) => (
              <div key={i} style={styles.avatarMini} />
            ))}
          </div>
          <span style={styles.crewCountText}>{crewCount}_TITANS_ACTIVE</span>
        </div>
        <div style={styles.comBtns}>
          <button style={styles.comBtn}><Phone size={18} /> CALL_LEAD</button>
          <button style={styles.comBtn}><MessageSquare size={18} /> MSG_CREW</button>
        </div>
      </div>

      {/* --- SAFETY SHIELD --- */}
      <div style={styles.safetyFooter}>
        <ShieldCheck size={14} color="#39ff14" />
        <span>KARGGO_C-CORP_CARGO_INSURANCE_ENABLED</span>
      </div>
    </div>
  );
};

const styles = {
  container: { background: '#000', minHeight: '100vh', color: '#fff', fontFamily: 'monospace', padding: '50px 20px 30px' },
  
  hudHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '25px' },
  liveStatus: { display: 'flex', alignItems: 'center', gap: '8px', fontSize: '9px', color: '#39ff14', fontWeight: 'bold', letterSpacing: '1px' },
  missionId: { fontSize: '9px', color: '#444' },

  mapContainer: { height: '220px', background: '#080808', borderRadius: '30px', border: '1px solid #111', position: 'relative', overflow: 'hidden', marginBottom: '30px' },
  mapGraphic: { position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(#111 1px, transparent 1px)', backgroundSize: '20px 20px' },
  mapLine: { position: 'absolute', top: '50%', left: '20%', right: '20%', height: '1px', background: 'rgba(57,255,20,0.1)', borderBottom: '1px dashed rgba(57,255,20,0.3)' },
  destinationPin: { position: 'absolute', right: '15%', top: '45%' },
  truckMarker: { position: 'absolute', left: '30%', top: '45%', display: 'flex', flexDirection: 'column', alignItems: 'center' },
  truckPulse: { width: '40px', height: '40px', border: '1px solid #39ff14', borderRadius: '50%', position: 'absolute', top: '-10px', animation: 'ripple 2s infinite', opacity: 0.5 },
  etaBox: { position: 'absolute', bottom: '20px', left: '20px', background: '#000', padding: '10px 15px', borderRadius: '15px', border: '1px solid #111', display: 'flex', flexDirection: 'column' },
  etaLabel: { fontSize: '7px', color: '#444' },
  etaTime: { fontSize: '14px', fontWeight: 'bold', color: '#fff' },

  checklist: { display: 'flex', flexDirection: 'column', gap: '20px', marginBottom: '40px' },
  stepRow: { display: 'flex', alignItems: 'flex-start', gap: '15px' },
  stepIcon: { marginTop: '2px' },
  activeRing: { width: '20px', height: '20px', border: '2px solid #39ff14', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' },
  activeCore: { width: '8px', height: '8px', background: '#39ff14', borderRadius: '50%' },
  stepInfo: { flex: 1, display: 'flex', flexDirection: 'column' },
  stepLabel: { fontSize: '13px', fontWeight: 'bold', letterSpacing: '1px' },
  stepSub: { fontSize: '9px', color: '#444', marginTop: '3px' },

  crewComs: { background: '#050505', border: '1px solid #111', padding: '25px', borderRadius: '25px', marginBottom: '30px' },
  crewHeader: { display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' },
  crewAvatars: { display: 'flex', marginLeft: '5px' },
  avatarMini: { width: '25px', height: '25px', background: '#39ff14', border: '3px solid #000', borderRadius: '50%', marginLeft: '-8px' },
  crewCountText: { fontSize: '10px', color: '#fff', fontWeight: 'bold' },
  comBtns: { display: 'flex', gap: '10px' },
  comBtn: { flex: 1, background: '#111', border: '1px solid #222', color: '#fff', padding: '12px', borderRadius: '12px', fontSize: '9px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', cursor: 'pointer' },

  safetyFooter: { textAlign: 'center', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', fontSize: '8px', color: '#222' }
};

export default ActiveMissionCommand;