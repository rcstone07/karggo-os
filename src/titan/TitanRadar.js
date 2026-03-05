import React, { useState, useEffect } from 'react';
import { 
  Radar, 
  MapPin, 
  Users, 
  Box, 
  Zap, 
  Clock, 
  ChevronRight,
  ShieldCheck,
  TrendingDown,
  Navigation
} from 'lucide-react';

/**
 * 🛰️ TITAN_RADAR_v2.0 [VELOCITY_AWARE]
 * Purpose: Real-time mission dispatch with Velocity Mode indicators.
 * Logic: Identifies if a mission is Standard, Boost, or Blitz for the 805 Sector.
 */
const TitanRadar = () => {
  const [incomingMission, setIncomingMission] = useState(null);

  // Simulate receiving a BLITZ mission from the AI Scanner
  useEffect(() => {
    const timer = setTimeout(() => {
      setIncomingMission({
        id: "MSN-805-BLITZ",
        location: "Lake Sherwood, CA",
        mode: "BLITZ", // STANDARD, BOOST, BLITZ
        squadSize: 4,
        payout: "$285.00",
        estTime: "45 MIN",
        items: [
          { name: "PELOTON_TREADMILL", weight: "Heavy" },
          { name: "SQUAT_RACK_PRO", weight: "Heavy" },
          { name: "KETTLEBELL_SET_6", weight: "Standard" }
        ]
      });
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div style={styles.container}>
      {/* --- RADAR VISUALIZER --- */}
      <div style={styles.radarViewport}>
        <div style={styles.radarSweep} />
        <div style={styles.concentricCircle1} />
        <div style={styles.concentricCircle2} />
        
        {!incomingMission ? (
          <div style={styles.statusBox}>
            <Radar size={32} color="#39ff14" className="pulse" />
            <span style={styles.statusText}>UPLINK_ACTIVE_SCANNING_805...</span>
          </div>
        ) : (
          <div style={styles.pingLocation}>
            <div style={styles.pingCore} />
            <div style={styles.pingRing} />
          </div>
        )}
      </div>

      {/* --- DYNAMIC MISSION MODAL --- */}
      {incomingMission && (
        <div style={styles.missionCard}>
          <div style={styles.velocityRibbon(incomingMission.mode)}>
             <Zap size={14} fill={incomingMission.mode === 'BLITZ' ? "#000" : "#39ff14"} />
             <span>{incomingMission.mode}_MISSION_ACTIVE</span>
          </div>

          <div style={styles.cardMain}>
            <div style={styles.headerRow}>
              <div>
                <h2 style={styles.payoutText}>{incomingMission.payout}</h2>
                <span style={styles.locationLabel}>
                  <MapPin size={12} color="#39ff14" /> {incomingMission.location}
                </span>
              </div>
              <div style={styles.timeBox}>
                <Clock size={14} />
                <span>{incomingMission.estTime}</span>
              </div>
            </div>

            <div style={styles.squadRequirements}>
              <div style={styles.squadLeft}>
                <Users size={16} color="#39ff14" />
                <span>{incomingMission.squadSize}_TITAN_SQUAD_REQUIRED</span>
              </div>
              <div style={styles.slots}>
                {/* Visualizing 4 slots, showing 1/4 or 0/4 depending on signup */}
                <div style={styles.slotFill} />
                <div style={styles.slotEmpty} />
                <div style={styles.slotEmpty} />
                <div style={styles.slotEmpty} />
              </div>
            </div>

            <div style={styles.manifestPreview}>
              <div style={styles.manifestHeader}>AI_SCAN_MANIFEST</div>
              <div style={styles.manifestScroll}>
                {incomingMission.items.map((item, i) => (
                  <div key={i} style={styles.manifestItem}>
                    <Box size={10} color="#444" />
                    <span>{item.name}</span>
                    <span style={styles.itemTag}>{item.weight}</span>
                  </div>
                ))}
              </div>
            </div>

            <div style={styles.actionRow}>
              <button style={styles.ignoreBtn}>PASS</button>
              <button style={styles.acceptBtn}>
                CLAIM_SLOT <Navigation size={18} />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* --- FOOTER STATUS --- */}
      <div style={styles.footerHud}>
        <div style={styles.onlineDot} />
        <span>TITAN_ID: 9920 // STATUS: READY_FOR_DISPATCH</span>
      </div>
    </div>
  );
};

const styles = {
  container: { background: '#000', height: '100vh', color: '#fff', fontFamily: 'monospace', overflow: 'hidden', position: 'relative' },
  
  // RADAR CSS
  radarViewport: { height: '50vh', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' },
  radarSweep: { position: 'absolute', width: '250px', height: '250px', borderRight: '2px solid #39ff14', borderRadius: '50%', animation: 'rotate 4s linear infinite' },
  concentricCircle1: { position: 'absolute', width: '200px', height: '200px', border: '1px solid #111', borderRadius: '50%' },
  concentricCircle2: { position: 'absolute', width: '100px', height: '100px', border: '1px solid #111', borderRadius: '50%' },
  
  statusBox: { textAlign: 'center', zIndex: 10, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '15px' },
  statusText: { fontSize: '8px', color: '#444', letterSpacing: '2px' },
  
  pingLocation: { position: 'absolute', top: '25%', right: '30%', zIndex: 20 },
  pingCore: { width: '10px', height: '10px', background: '#39ff14', borderRadius: '50%', boxShadow: '0 0 15px #39ff14' },
  pingRing: { position: 'absolute', top: '-5px', left: '-5px', width: '20px', height: '20px', border: '1px solid #39ff14', borderRadius: '50%', animation: 'ping 1.5s infinite' },

  // MISSION MODAL
  missionCard: { position: 'absolute', bottom: 0, width: '100%', background: '#080808', borderTop: '1px solid #111', borderRadius: '30px 30px 0 0' },
  velocityRibbon: (mode) => ({
    background: mode === 'BLITZ' ? '#39ff14' : (mode === 'BOOST' ? '#111' : '#000'),
    color: mode === 'BLITZ' ? '#000' : '#39ff14',
    padding: '8px', textAlign: 'center', fontSize: '10px', fontWeight: 'bold', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '10px', borderRadius: '30px 30px 0 0'
  }),
  cardMain: { padding: '25px' },
  headerRow: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '20px' },
  payoutText: { fontSize: '28px', margin: 0, fontWeight: '900' },
  locationLabel: { fontSize: '10px', color: '#666', marginTop: '5px', display: 'flex', alignItems: 'center', gap: '5px' },
  timeBox: { display: 'flex', alignItems: 'center', gap: '8px', background: '#000', padding: '8px 12px', borderRadius: '10px', fontSize: '10px', border: '1px solid #111' },

  squadRequirements: { background: '#000', border: '1px solid #111', padding: '15px', borderRadius: '15px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' },
  squadLeft: { fontSize: '10px', display: 'flex', alignItems: 'center', gap: '10px' },
  slots: { display: 'flex', gap: '5px' },
  slotFill: { width: '8px', height: '16px', background: '#39ff14', borderRadius: '2px' },
  slotEmpty: { width: '8px', height: '16px', background: '#222', borderRadius: '2px' },

  manifestPreview: { background: '#050505', padding: '15px', borderRadius: '12px', marginBottom: '25px' },
  manifestHeader: { fontSize: '8px', color: '#444', marginBottom: '10px', letterSpacing: '1px' },
  manifestScroll: { display: 'flex', flexDirection: 'column', gap: '8px' },
  manifestItem: { display: 'flex', alignItems: 'center', gap: '10px', fontSize: '10px' },
  itemTag: { fontSize: '8px', color: '#39ff14', marginLeft: 'auto' },

  actionRow: { display: 'flex', gap: '12px' },
  ignoreBtn: { flex: 1, background: '#111', color: '#444', border: 'none', padding: '18px', borderRadius: '15px', fontWeight: 'bold' },
  acceptBtn: { flex: 2, background: '#39ff14', color: '#000', border: 'none', padding: '18px', borderRadius: '15px', fontWeight: '900', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' },

  footerHud: { position: 'absolute', bottom: '15px', width: '100%', textAlign: 'center', fontSize: '8px', color: '#222', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' },
  onlineDot: { width: '4px', height: '4px', background: '#39ff14', borderRadius: '50%' }
};

export default TitanRadar;