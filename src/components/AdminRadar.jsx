import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Circle } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { 
  Truck, AlertTriangle, ShieldCheck, Activity, 
  Radio, Target, Layers, Navigation, Zap, Wind, Weight, Users, Clock
} from 'lucide-react';

/**
 * 🛰️ ADMIN_RADAR_INTEL v4.6 [HYBRID_DISPATCH]
 * Logic: AI Minimum Safety + Customer Speed Override
 * - 2M: Standard Minimum
 * - 3M/4M: Auto-triggered by weight (250lb/450lb)
 * - USER_BOOST: Manual increase by customer to reduce mission duration
 */
const AdminRadar = () => {
  const sectorCenter = [34.1706, -118.8376]; 

  // Combined Logic: Safety Min vs. User Preference
  const calculateFinalCrew = (weight, isOversized, userRequestedCrew) => {
    const aiSafetyMin = weight >= 450 ? 4 : (weight >= 250 || isOversized ? 3 : 2);
    // Return whichever is higher: what the AI requires for safety, or what the user paid for to save time
    return Math.max(aiSafetyMin, userRequestedCrew || 2);
  };

  const [fleet, setFleet] = useState([
    { 
      id: 'T-101', 
      partner: 'Titan_Hauling_LLC', 
      pos: [34.1706, -118.8376], 
      status: 'IN_TRANSIT', 
      load: { item: 'Designer Sofa', weight: 180, oversized: false },
      userRequestedCrew: 4, // USER OVERRIDE: Wants it done fast
      efficiency: 98
    },
    { 
      id: 'T-104', 
      partner: 'Cyber_Movers_Inc', 
      pos: [34.1850, -118.8750], 
      status: 'LOADING', 
      load: { item: 'Gun Safe', weight: 510, oversized: false },
      userRequestedCrew: 2, // AI will override this to 4 for safety
      efficiency: 92
    },
    { 
      id: 'T-202', 
      partner: '805_Rapid_Relo', 
      pos: [34.1620, -118.8450], 
      status: 'IN_TRANSIT', 
      load: { item: 'Dining Table', weight: 260, oversized: true },
      userRequestedCrew: 3, // Matches AI requirement
      efficiency: 95
    }
  ]);

  const createTitanIcon = (status, weight, oversized, userReq) => {
    const finalCrew = calculateFinalCrew(weight, oversized, userReq);
    const aiMin = weight >= 450 ? 4 : (weight >= 250 || oversized ? 3 : 2);
    const isBoosted = finalCrew > aiMin; // Visual flag for customer override
    
    const color = status === 'BOTTLE_NECK' ? '#ff4444' : isBoosted ? '#00d4ff' : '#39ff14';
    
    return L.divIcon({
      className: 'custom-titan-icon',
      html: `
        <div style="
          position: relative; width: 46px; height: 46px; background: #000;
          border: 2px solid ${color}; border-radius: 12px;
          display: flex; flex-direction: column; align-items: center; justify-content: center;
          box-shadow: 0 0 15px ${color}44;
        ">
          <div style="color: ${color}; font-size: 16px;">${isBoosted ? '🚀' : '🚚'}</div>
          <div style="font-size: 10px; color: ${color}; font-weight: 900;">${finalCrew}M</div>
          ${isBoosted ? `<div class="boost-glow"></div>` : ''}
        </div>
      `,
      iconSize: [46, 46],
      iconAnchor: [23, 23]
    });
  };

  return (
    <div style={styles.radarWrapper}>
      <div style={styles.radarHeader}>
        <div style={styles.headerTop}>
          <div style={styles.statusPing}><Radio size={14} color="#39ff14" className="antenna-glow" /></div>
          <div>
            <div style={styles.glitchTitle}>KARGGO_COMMAND_v4.6</div>
            <div style={styles.activePings}>MODE: <span style={{color: '#00d4ff'}}>CUSTOMER_PRIORITY_SYNC</span></div>
          </div>
        </div>
      </div>

      <MapContainer center={sectorCenter} zoom={13} style={styles.mapContainer} zoomControl={false}>
        <TileLayer url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png" />

        {fleet.map((titan) => {
          const aiMin = titan.load.weight >= 450 ? 4 : (titan.load.weight >= 250 || titan.load.oversized ? 3 : 2);
          const finalCrew = Math.max(aiMin, titan.userRequestedCrew);
          const isUserBoosted = titan.userRequestedCrew > aiMin;

          return (
            <Marker key={titan.id} position={titan.pos} icon={createTitanIcon(titan.status, titan.load.weight, titan.load.oversized, titan.userRequestedCrew)}>
              <Popup className="cyber-popup">
                <div style={styles.popupContent}>
                  <div style={styles.popHeader}>
                    {isUserBoosted ? <Zap size={12} color="#00d4ff" /> : <ShieldCheck size={12} color="#39ff14" />}
                    {isUserBoosted ? 'CUSTOMER_SPEED_BOOST' : 'AI_SAFETY_VALIDATED'}
                  </div>
                  <div style={styles.popEntity}>{titan.load.item}</div>
                  <div style={styles.popDivider} />
                  <div style={styles.popGrid}>
                    <span style={styles.popLabel}>AI_MIN_REQ:</span><span style={styles.popVal}>{aiMin} Man</span>
                    <span style={styles.popLabel}>FINAL_DISPATCH:</span><span style={{...styles.popVal, color: isUserBoosted ? '#00d4ff' : '#39ff14'}}>{finalCrew} Man</span>
                    <span style={styles.popLabel}>REASON:</span><span style={styles.popVal}>{isUserBoosted ? 'USER_TIME_PREFERENCE' : 'LOAD_REQUIREMENT'}</span>
                  </div>
                  {isUserBoosted && (
                    <div style={styles.boostNote}>
                      <Clock size={10} /> EST. TIME SAVINGS: 35%
                    </div>
                  )}
                </div>
              </Popup>
            </Marker>
          );
        })}
      </MapContainer>

      <style>{`
        .boost-glow {
          position: absolute; width: 100%; height: 100%;
          box-shadow: inset 0 0 10px #00d4ff; border-radius: 10px;
          animation: pulse 1.5s infinite;
        }
        @keyframes pulse { 0% { opacity: 0.3; } 50% { opacity: 0.7; } 100% { opacity: 0.3; } }
        .cyber-popup .leaflet-popup-content-wrapper { background: #050505 !important; color: #fff !important; border: 1px solid #111 !important; font-family: 'monospace'; border-radius: 12px; }
      `}</style>
    </div>
  );
};

const styles = {
  radarWrapper: { height: '100vh', position: 'relative', background: '#000' },
  radarHeader: { position: 'absolute', top: '40px', left: '40px', zIndex: 1000, background: 'rgba(0,0,0,0.9)', padding: '25px', borderLeft: '4px solid #39ff14', border: '1px solid #111' },
  glitchTitle: { fontSize: '18px', letterSpacing: '5px', fontWeight: '900', color: '#fff' },
  activePings: { fontSize: '9px', color: '#333', marginTop: '5px' },
  mapContainer: { height: '100%', width: '100%' },
  popHeader: { fontSize: '9px', display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '10px', fontWeight: 'bold' },
  popEntity: { fontSize: '16px', fontWeight: '900', color: '#fff' },
  popDivider: { height: '1px', background: '#111', margin: '12px 0' },
  popGrid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' },
  popLabel: { fontSize: '10px', color: '#444' },
  popVal: { fontSize: '10px', color: '#eee', textAlign: 'right', fontWeight: 'bold' },
  boostNote: { marginTop: '15px', background: 'rgba(0,212,255,0.1)', color: '#00d4ff', padding: '10px', borderRadius: '8px', fontSize: '9px', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '10px', border: '1px solid rgba(0,212,255,0.2)' }
};

export default AdminRadar;