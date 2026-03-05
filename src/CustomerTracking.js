import React, { useState, useEffect } from 'react';
import { 
  MapPin, Clock, Phone, MessageSquare, 
  ShieldCheck, Star, Zap, ChevronRight,
  Navigation, Box, AlertCircle
} from 'lucide-react';

/**
 * 📡 CUSTOMER_LIVE_TRACKING
 * Feature: Real-time map telemetry, Titan Scorecards, and Mission Timers.
 * Purpose: Provide 100% transparency for the 3rd party aggregator model.
 */
const CustomerTracking = () => {
  const [missionStatus, setMissionStatus] = useState('IN_TRANSIT');
  const [timeInStatus, setTimeInStatus] = useState(0);

  // Simulated Timer for "Time-in-Status" Tracker
  useEffect(() => {
    const timer = setInterval(() => setTimeInStatus(prev => prev + 1), 60000);
    return () => clearInterval(timer);
  }, []);

  const missionData = {
    id: 'K-90512',
    eta: '14 MIN',
    partner: 'Titan_Hauling_LLC',
    operatives: [
      { name: 'Jax Teller', rating: 4.9, bio: 'Elite Lead Operative', jobs: 142 },
      { name: 'Chibs Telford', rating: 4.8, bio: 'Heavy Lift Specialist', jobs: 89 }
    ],
    item: 'King Size Sectional'
  };

  return (
    <div style={styles.container}>
      {/* --- LIVE TELEMETRY MAP (PLACEHOLDER FOR LEAFLET) --- */}
      <div style={styles.mapView}>
        <div style={styles.mapOverlay}>
            <div style={styles.etaBadge}>
                <Navigation size={14} color="#39ff14" />
                <span>ETA: {missionData.eta}</span>
            </div>
            <div style={styles.statusPulse}>
                <div className="pulse-dot" />
                LIVE_UPLINK
            </div>
        </div>
        {/* Map Logic would go here, similar to Admin Radar */}
        <div style={styles.mapGraphic}>
            <div style={styles.truckIcon}>🚛</div>
        </div>
      </div>

      {/* --- MISSION INTELLIGENCE PANEL --- */}
      <div style={styles.intelPanel}>
        <div style={styles.panelHeader}>
            <div>
                <div style={styles.missionId}>MISSION_{missionData.id}</div>
                <div style={styles.statusText}>{missionStatus} // {timeInStatus}m</div>
            </div>
            <div style={styles.partnerBadge}>
                <Zap size={12} color="#39ff14" />
                {missionData.partner}
            </div>
        </div>

        {/* TITAN SCORECARDS */}
        <div style={styles.scorecardSection}>
            <div style={styles.sectionLabel}>ASSIGNED_TITANS</div>
            <div style={styles.titanGrid}>
                {missionData.operatives.map((titan, i) => (
                    <div key={i} style={styles.titanCard}>
                        <div style={styles.avatar}>{titan.name[0]}</div>
                        <div style={styles.titanInfo}>
                            <div style={styles.tName}>{titan.name}</div>
                            <div style={styles.tStats}>
                                <Star size={10} color="#ffaa00" fill="#ffaa00" />
                                {titan.rating} • {titan.jobs} MISSIONS
                            </div>
                        </div>
                        <ShieldCheck size={16} color="#39ff14" style={{marginLeft: 'auto'}} />
                    </div>
                ))}
            </div>
        </div>

        {/* ACTION HUD */}
        <div style={styles.actionHud}>
            <button style={styles.chatBtn}><MessageSquare size={18} /> MESSAGE_CREW</button>
            <button style={styles.callBtn}><Phone size={18} /></button>
        </div>

        <div style={styles.itemBrief}>
            <Box size={14} color="#444" />
            <span>TRANSPORTING: {missionData.item.toUpperCase()}</span>
            <AlertCircle size={14} color="#444" style={{marginLeft: 'auto'}} />
        </div>
      </div>

      <style>{`
        @keyframes pulse-ring {
          0% { transform: scale(0.5); opacity: 0; }
          50% { opacity: 0.5; }
          100% { transform: scale(1.5); opacity: 0; }
        }
        .pulse-dot {
          width: 8px;
          height: 8px;
          background: #39ff14;
          border-radius: 50%;
          position: relative;
        }
        .pulse-dot::after {
          content: '';
          position: absolute;
          width: 20px;
          height: 20px;
          border: 2px solid #39ff14;
          border-radius: 50%;
          top: -6px;
          left: -6px;
          animation: pulse-ring 1.5s infinite;
        }
      `}</style>
    </div>
  );
};

const styles = {
  container: { background: '#000', height: '100vh', display: 'flex', flexDirection: 'column', fontFamily: 'monospace', color: '#fff' },
  mapView: { flex: 1, background: '#050505', position: 'relative', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center' },
  mapOverlay: { position: 'absolute', top: '20px', left: '20px', right: '20px', display: 'flex', justifyContent: 'space-between', zIndex: 10 },
  etaBadge: { background: 'rgba(0,0,0,0.8)', border: '1px solid #111', padding: '12px 20px', borderRadius: '30px', display: 'flex', alignItems: 'center', gap: '10px', fontSize: '12px', fontWeight: 'bold', color: '#39ff14' },
  statusPulse: { background: 'rgba(0,0,0,0.8)', padding: '12px 20px', borderRadius: '30px', display: 'flex', alignItems: 'center', gap: '15px', fontSize: '10px', fontWeight: 'bold', color: '#fff', border: '1px solid #111' },
  
  mapGraphic: { width: '100%', height: '100%', background: 'radial-gradient(circle, #111 1px, transparent 1px)', backgroundSize: '30px 30px', display: 'flex', alignItems: 'center', justifyContent: 'center' },
  truckIcon: { fontSize: '40px', filter: 'drop-shadow(0 0 15px #39ff14)' },

  intelPanel: { background: '#050505', borderTop: '1px solid #111', padding: '40px', borderRadius: '40px 40px 0 0', boxShadow: '0 -20px 40px rgba(0,0,0,0.5)' },
  panelHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '30px' },
  missionId: { fontSize: '10px', color: '#444', letterSpacing: '2px', fontWeight: 'bold' },
  statusText: { fontSize: '18px', fontWeight: '900', color: '#fff', marginTop: '5px' },
  partnerBadge: { background: '#000', border: '1px solid #111', padding: '8px 15px', borderRadius: '8px', fontSize: '10px', color: '#888', display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 'bold' },

  scorecardSection: { marginBottom: '30px' },
  sectionLabel: { fontSize: '9px', color: '#222', letterSpacing: '2px', fontWeight: 'bold', marginBottom: '15px' },
  titanGrid: { display: 'flex', flexDirection: 'column', gap: '12px' },
  titanCard: { background: '#000', border: '1px solid #111', padding: '15px', borderRadius: '15px', display: 'flex', alignItems: 'center', gap: '15px' },
  avatar: { width: '35px', height: '35px', background: '#111', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#39ff14', fontWeight: 'bold' },
  tName: { fontSize: '13px', fontWeight: 'bold' },
  tStats: { fontSize: '10px', color: '#444', display: 'flex', alignItems: 'center', gap: '5px', marginTop: '3px' },

  actionHud: { display: 'flex', gap: '15px', marginBottom: '30px' },
  chatBtn: { flex: 1, background: '#39ff14', color: '#000', border: 'none', padding: '18px', borderRadius: '15px', fontWeight: '900', fontSize: '12px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' },
  callBtn: { background: '#111', border: 'none', color: '#fff', padding: '18px', borderRadius: '15px', cursor: 'pointer' },

  itemBrief: { borderTop: '1px solid #111', paddingTop: '20px', display: 'flex', alignItems: 'center', gap: '12px', fontSize: '10px', color: '#444', fontWeight: 'bold' }
};

export default CustomerTracking;