import React, { useState } from 'react';
import { 
  Zap, 
  Navigation, 
  MapPin, 
  Users, 
  ShieldAlert, 
  ChevronRight,
  Clock
} from 'lucide-react';

/**
 * 🛰️ REINFORCEMENT_HUD_v1.0
 * View for the 3rd and 4th Titans joining an active Duo mission.
 */
const ReinforcementHUD = ({ missionId = "KG-805-77", leadDriver = "ALEX_R" }) => {
  const [isAccepted, setIsAccepted] = useState(false);

  return (
    <div style={styles.container}>
      {!isAccepted ? (
        <div style={styles.alertBox}>
          <div style={styles.pulseRing}>
            <Zap size={32} color="#39ff14" fill="#39ff14" />
          </div>
          <h1 style={styles.alertTitle}>REINFORCEMENTS_REQUIRED</h1>
          <p style={styles.alertSub}>MISSION_IN_PROGRESS // {missionId}</p>
          
          <div style={styles.missionContext}>
            <div style={styles.contextRow}>
              <Users size={14} color="#39ff14" />
              <span>JOINING: 2_MAN_CORE (Total: 4 Titans)</span>
            </div>
            <div style={styles.contextRow}>
              <MapPin size={14} color="#39ff14" />
              <span>LOC: 2100_VICTORIA_AVE // OXNARD</span>
            </div>
            <div style={styles.contextRow}>
              <Clock size={14} color="#39ff14" />
              <span>EST_LABOR_TIME: 45_MINS</span>
            </div>
          </div>

          <div style={styles.payoutBadge}>
            <span style={styles.pLabel}>FLAT_REINFORCEMENT_FEE</span>
            <span style={styles.pValue}>$45.00</span>
          </div>

          <button style={styles.acceptBtn} onClick={() => setIsAccepted(true)}>
            ACCEPT_REINFORCEMENT_CALL <ChevronRight size={18} />
          </button>
        </div>
      ) : (
        <div style={styles.activeNav}>
          <header style={styles.navHeader}>
            <ShieldAlert size={16} color="#39ff14" />
            <span>EN_ROUTE_TO_SUPPORT: {leadDriver}</span>
          </header>
          
          <div style={styles.mapStub}>
            {/* GPS ROUTING TO THE LEAD DRIVER'S TRUCK */}
            <div style={styles.gpsInfo}>
              <Navigation size={20} color="#39ff14" />
              <div>
                <p style={styles.dist}>1.2 MILES</p>
                <p style={styles.time}>ETA: 4 MINS</p>
              </div>
            </div>
          </div>

          <button style={styles.arrivalBtn}>
            ARRIVED_AT_EXTRACTION_ZONE
          </button>
        </div>
      )}
    </div>
  );
};

const styles = {
  container: { background: '#000', minHeight: '100vh', padding: '40px 20px', color: '#fff', fontFamily: 'monospace' },
  
  // ALERT STATE
  alertBox: { textAlign: 'center', background: '#080808', border: '1px solid #111', borderRadius: '30px', padding: '40px 20px' },
  pulseRing: { width: '80px', height: '80px', borderRadius: '50%', background: 'rgba(57,255,20,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px', border: '1px solid #39ff14', boxShadow: '0 0 20px rgba(57,255,20,0.3)' },
  alertTitle: { fontSize: '18px', fontWeight: '900', letterSpacing: '2px', marginBottom: '5px' },
  alertSub: { fontSize: '9px', color: '#444', marginBottom: '30px' },
  
  missionContext: { textAlign: 'left', background: '#000', padding: '20px', borderRadius: '15px', marginBottom: '30px', border: '1px solid #111' },
  contextRow: { display: 'flex', alignItems: 'center', gap: '12px', fontSize: '10px', marginBottom: '12px', color: '#888' },
  
  payoutBadge: { background: 'rgba(57,255,20,0.05)', border: '1px dashed #39ff14', padding: '15px', borderRadius: '12px', marginBottom: '30px' },
  pLabel: { fontSize: '8px', color: '#666', display: 'block' },
  pValue: { fontSize: '24px', fontWeight: '900', color: '#39ff14' },
  
  acceptBtn: { width: '100%', background: '#39ff14', color: '#000', border: 'none', padding: '20px', borderRadius: '18px', fontWeight: '900', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' },

  // ACTIVE STATE
  activeNav: { display: 'flex', flexDirection: 'column', gap: '20px' },
  navHeader: { display: 'flex', alignItems: 'center', gap: '10px', fontSize: '10px', fontWeight: 'bold', color: '#39ff14', background: '#080808', padding: '15px', borderRadius: '12px' },
  mapStub: { height: '300px', background: '#050505', border: '1px solid #111', borderRadius: '25px', position: 'relative', display: 'flex', alignItems: 'flex-end', padding: '20px' },
  gpsInfo: { background: '#000', border: '1px solid #39ff14', padding: '15px', borderRadius: '15px', display: 'flex', alignItems: 'center', gap: '15px' },
  dist: { fontSize: '14px', fontWeight: '900', margin: 0 },
  time: { fontSize: '9px', color: '#39ff14', margin: 0 },
  arrivalBtn: { background: '#fff', color: '#000', border: 'none', padding: '20px', borderRadius: '18px', fontWeight: '900' }
};

export default ReinforcementHUD;