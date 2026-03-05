import React, { useState, useEffect } from 'react';
import { 
  Navigation, MapPin, Phone, MessageSquare, 
  Clock, ShieldCheck, Zap, MoreVertical, 
  ChevronUp, Truck
} from 'lucide-react';

/**
 * 🛰️ LIVE_MISSION_TRACKING v1.0
 * Unified interface for Customer and Mover/Titan.
 * Features: Real-time telemetry, ETA, and Direct Communication.
 */
const LiveMissionTracking = ({ missionId = "K-90512", userType = "CUSTOMER" }) => {
  const [status, setStatus] = useState('EN_ROUTE_TO_PICKUP');
  const [eta, setEta] = useState(14);
  const [titanLocation, setTitanLocation] = useState({ lat: 34.2746, lng: -119.2290 });

  // Simulate GPS Telemetry Movement
  useEffect(() => {
    const interval = setInterval(() => {
      setEta(prev => (prev > 1 ? prev - 1 : 0));
    }, 60000); // Decays every minute
    return () => clearInterval(interval);
  }, []);

  return (
    <div style={styles.container}>
      {/* MAP VIEWPORT (Representational Grid) */}
      <div style={styles.mapContainer}>
        <div style={styles.mapGrid}>
          {/* Moving Titan Node */}
          <div style={{...styles.titanNode, top: '40%', left: '30%'}}>
            <div style={styles.nodePulse} />
            <Navigation size={24} color="#39ff14" fill="#39ff14" style={{ transform: 'rotate(45deg)' }} />
          </div>
          
          {/* Destination Node */}
          <div style={{...styles.destNode, top: '70%', left: '80%'}}>
            <MapPin size={28} color="#ff4444" fill="#ff4444" />
          </div>

          <div style={styles.mapOverlay}>
            <div style={styles.statusPill}>
              <div style={styles.liveDot} />
              <span>LIVE_MISSION_TRACKING</span>
            </div>
          </div>
        </div>
      </div>

      {/* MISSION CONTROL HUD */}
      <div style={styles.hud}>
        <div style={styles.dragBar} />
        
        <header style={styles.hudHeader}>
          <div style={styles.titanProfile}>
            <div style={styles.avatar}>
              <Truck size={20} color="#39ff14" />
            </div>
            <div>
              <h3 style={styles.titanName}>Titan_Team_Alpha</h3>
              <p style={styles.vehicleInfo}>Box Truck #8820 • Verified</p>
            </div>
          </div>
          <div style={styles.actions}>
            <button style={styles.actionBtn}><Phone size={18} /></button>
            <button style={styles.actionBtn}><MessageSquare size={18} /></button>
          </div>
        </header>

        <div style={styles.missionStats}>
          <div style={styles.statCard}>
            <span style={styles.statLabel}>ESTIMATED_ARRIVAL</span>
            <div style={styles.statValueRow}>
              <Clock size={16} color="#39ff14" />
              <span style={styles.statValue}>{eta} MIN</span>
            </div>
          </div>
          <div style={styles.statCard}>
            <span style={styles.statLabel}>MISSION_STATUS</span>
            <span style={{...styles.statValue, color: '#39ff14', fontSize: '11px'}}>
              {status.replace(/_/g, ' ')}
            </span>
          </div>
        </div>

        {/* AI INVENTORY RECAP (Quick View) */}
        <div style={styles.inventoryRecap}>
           <div style={styles.recapHeader}>
              <ShieldCheck size={14} color="#39ff14" />
              <span>AI_SECURED_INVENTORY (3 ITEMS)</span>
              <ChevronUp size={14} style={{ marginLeft: 'auto' }} />
           </div>
           <div style={styles.miniList}>
              <div style={styles.miniItem}><span>Leather Sectional</span><Zap size={10} color="#39ff14"/></div>
              <div style={styles.miniItem}><span>Glass Coffee Table</span><Zap size={10} color="#39ff14"/></div>
           </div>
        </div>

        {/* MASTER ACTION */}
        <button style={styles.mainAction}>
          {userType === "CUSTOMER" ? "VIEW_FULL_DOSSIER" : "UPDATE_STATUS_TO_LOADING"}
        </button>
      </div>
    </div>
  );
};

const styles = {
  container: { height: '100vh', backgroundColor: '#000', color: '#fff', fontFamily: 'monospace', display: 'flex', flexDirection: 'column' },
  mapContainer: { flex: 1, position: 'relative', overflow: 'hidden' },
  mapGrid: { 
    width: '100%', 
    height: '100%', 
    background: '#050505',
    backgroundImage: 'radial-gradient(#111 1px, transparent 1px)',
    backgroundSize: '30px 30px',
    position: 'relative'
  },
  mapOverlay: { position: 'absolute', top: '20px', left: '20px' },
  statusPill: { background: 'rgba(0,0,0,0.8)', border: '1px solid #333', padding: '8px 15px', borderRadius: '20px', display: 'flex', alignItems: 'center', gap: '10px', fontSize: '9px', fontWeight: 'bold' },
  liveDot: { width: '6px', height: '6px', background: '#39ff14', borderRadius: '50%', animation: 'pulse 1.5s infinite' },

  titanNode: { position: 'absolute', zIndex: 10 },
  nodePulse: { position: 'absolute', width: '40px', height: '40px', background: 'rgba(57, 255, 20, 0.2)', borderRadius: '50%', top: '-8px', left: '-8px', animation: 'ping 2s infinite' },
  destNode: { position: 'absolute' },

  hud: { background: '#080808', borderTop: '1px solid #111', borderRadius: '30px 30px 0 0', padding: '30px', display: 'flex', flexDirection: 'column', gap: '25px', boxShadow: '0 -10px 30px rgba(0,0,0,0.5)' },
  dragBar: { width: '40px', height: '4px', background: '#222', borderRadius: '2px', alignSelf: 'center', marginBottom: '10px' },
  
  hudHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  titanProfile: { display: 'flex', alignItems: 'center', gap: '15px' },
  avatar: { width: '45px', height: '45px', background: '#111', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid #222' },
  titanName: { fontSize: '14px', fontWeight: 'bold', letterSpacing: '1px' },
  vehicleInfo: { fontSize: '10px', color: '#444', marginTop: '4px' },
  actions: { display: 'flex', gap: '10px' },
  actionBtn: { background: '#111', border: '1px solid #222', color: '#fff', width: '40px', height: '40px', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' },

  missionStats: { display: 'flex', gap: '20px' },
  statCard: { flex: 1, background: '#050505', border: '1px solid #111', padding: '15px', borderRadius: '15px' },
  statLabel: { fontSize: '8px', color: '#333', fontWeight: 'bold', letterSpacing: '1px', display: 'block', marginBottom: '8px' },
  statValueRow: { display: 'flex', alignItems: 'center', gap: '8px' },
  statValue: { fontSize: '16px', fontWeight: '900', letterSpacing: '1px' },

  inventoryRecap: { background: '#050505', border: '1px solid #111', borderRadius: '15px', padding: '15px' },
  recapHeader: { display: 'flex', alignItems: 'center', gap: '10px', fontSize: '9px', fontWeight: 'bold', color: '#444' },
  miniList: { marginTop: '12px', display: 'flex', flexDirection: 'column', gap: '8px' },
  miniItem: { fontSize: '11px', color: '#eee', display: 'flex', justifyContent: 'space-between', alignItems: 'center' },

  mainAction: { background: '#39ff14', color: '#000', border: 'none', padding: '20px', borderRadius: '15px', fontWeight: '900', letterSpacing: '2px', fontSize: '12px', cursor: 'pointer' }
};

export default LiveMissionTracking;