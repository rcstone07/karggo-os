import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Circle } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { 
  Truck, AlertTriangle, ShieldCheck, Activity, 
  Radio, Target, Layers, Navigation, Zap, Wind 
} from 'lucide-react';

/**
 * 🛰️ ADMIN_RADAR_INTEL v4.1 [GEOSPATIAL_ACTIVE]
 * Sector: 805_GEOSPATIAL_SURVEILLANCE
 * Focus: Thousand Oaks / Ventura Hub
 */
const AdminRadar = () => {
  // Center: Thousand Oaks, CA (805 Heart)
  const sectorCenter = [34.1706, -118.8376]; 

  const [fleet, setFleet] = useState([
    { id: 'T-101', partner: 'Titan_Hauling_LLC', lead: 'Jax Teller', pos: [34.1706, -118.8376], status: 'IN_TRANSIT', efficiency: 98, speed: '42mph', crew: 2 },
    { id: 'T-104', partner: 'Cyber_Movers_Inc', lead: 'Sarah Connor', pos: [34.1850, -118.8750], status: 'LOADING', efficiency: 95, speed: '0mph', crew: 4 },
    { id: 'T-805', partner: 'Neo_Cargo_Group', lead: 'James Holden', pos: [34.1500, -118.8000], status: 'BOTTLE_NECK', efficiency: 64, speed: '2mph', crew: 2 },
    { id: 'T-911', partner: 'Titan_Hauling_LLC', lead: 'Chibs Telford', pos: [34.2000, -118.8200], status: 'IDLE', efficiency: 100, speed: '0mph', crew: 2 },
  ]);

  // 🛡️ Custom Marketplace Icon Logic (Leaflet DIV Icons)
  const createTitanIcon = (status, crew) => {
    const color = status === 'BOTTLE_NECK' ? '#ff4444' : status === 'IDLE' ? '#444' : '#39ff14';
    return L.divIcon({
      className: 'custom-titan-icon',
      html: `
        <div style="
          position: relative;
          width: 40px;
          height: 40px;
          background: #000;
          border: 2px solid ${color};
          border-radius: 10px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          box-shadow: 0 0 15px ${color}44;
        ">
          <div style="color: ${color}; font-size: 14px; font-weight: bold;">
             ${status === 'BOTTLE_NECK' ? '⚠️' : crew === 4 ? '📦' : '🚚'}
          </div>
          <div style="font-size: 7px; color: ${color}; font-weight: 900; margin-top: -2px;">${crew}M</div>
          ${status === 'IN_TRANSIT' ? `<div class="pulse-ring" style="border-color: ${color}"></div>` : ''}
          ${status === 'BOTTLE_NECK' ? `<div class="alert-pulse-ring"></div>` : ''}
        </div>
      `,
      iconSize: [40, 40],
      iconAnchor: [20, 20]
    });
  };

  return (
    <div style={styles.radarWrapper}>
      {/* --- RADAR COMMAND OVERLAY --- */}
      <div style={styles.radarHeader}>
        <div style={styles.headerTop}>
          <div style={styles.statusPing}>
            <Radio size={14} className="antenna-glow" color="#39ff14" />
          </div>
          <div style={styles.titleGroup}>
            <div style={styles.glitchTitle}>SECTOR_805_RADAR</div>
            <div style={styles.activePings}>UPLINK: <span style={{color: '#39ff14'}}>STABLE_2026</span></div>
          </div>
        </div>
        <div style={styles.metricsRow}>
            <div style={styles.miniMetric}>
                <span style={styles.mLabel}>FLEET:</span>
                <span style={styles.mVal}>{fleet.length}</span>
            </div>
            <div style={styles.miniMetric}>
                <span style={styles.mLabel}>ALERT:</span>
                <span style={{...styles.mVal, color: '#ff4444'}}>1</span>
            </div>
        </div>
      </div>

      {/* --- FLEET TELEMETRY SIDEBAR --- */}
      <div style={styles.telemetrySidebar}>
        <div style={styles.sidebarHeader}>
            <div style={{display: 'flex', alignItems: 'center', gap: '10px'}}>
              <Layers size={14} color="#39ff14" /> 
              <span>LIVE_NODES</span>
            </div>
            <Zap size={12} color="#444" />
        </div>
        <div style={styles.telemetryList}>
            {fleet.map(titan => (
            <div key={titan.id} style={{
              ...styles.telemetryCard,
              borderColor: titan.status === 'BOTTLE_NECK' ? '#ff4444' : '#111'
            }}>
                <div style={styles.cardHeader}>
                    <span style={styles.tPartner}>{titan.partner.replace('_', ' ')}</span>
                    <div style={{
                      ...styles.statusIndicator, 
                      backgroundColor: titan.status === 'BOTTLE_NECK' ? '#ff4444' : titan.status === 'IN_TRANSIT' ? '#39ff14' : '#444'
                    }} />
                </div>
                <div style={styles.tLead}>{titan.id} • {titan.crew}M Crew</div>
                <div style={styles.cardData}>
                    <div style={styles.dataItem}><Navigation size={10} color="#333" /> {titan.speed}</div>
                    <div style={styles.dataItem}><Activity size={10} color="#333" /> {titan.efficiency}%</div>
                </div>
            </div>
            ))}
        </div>
        <div style={styles.sidebarFooter}>
            <Wind size={12} color="#222" />
            <span>ENCRYPTED_GEO_SYNC</span>
        </div>
      </div>

      <MapContainer 
        center={sectorCenter} 
        zoom={13} 
        style={styles.mapContainer}
        zoomControl={false}
      >
        <TileLayer
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
          attribution='&copy; KARGGO_OS_v4.1'
        />

        {fleet.map((titan) => (
          <React.Fragment key={titan.id}>
            <Marker 
              position={titan.pos} 
              icon={createTitanIcon(titan.status, titan.crew)}
            >
              <Popup className="cyber-popup">
                <div style={styles.popupContent}>
                  <div style={styles.popHeader}><Target size={12} color="#39ff14" /> TITAN_COMMS</div>
                  <div style={styles.popEntity}>{titan.partner}</div>
                  <div style={styles.popDivider} />
                  <div style={styles.popGrid}>
                    <span style={styles.popLabel}>LEAD:</span><span style={styles.popVal}>{titan.lead}</span>
                    <span style={styles.popLabel}>CREW:</span><span style={styles.popVal}>{titan.crew} Man Team</span>
                    <span style={styles.popLabel}>STATUS:</span><span style={{...styles.popVal, color: titan.status === 'BOTTLE_NECK' ? '#ff4444' : '#39ff14'}}>{titan.status}</span>
                  </div>
                  <button style={styles.popAction}>OPEN_COMMAND_LINK</button>
                </div>
              </Popup>
            </Marker>
            
            <Circle 
              center={titan.pos} 
              radius={600} 
              pathOptions={{ 
                color: titan.status === 'BOTTLE_NECK' ? '#ff4444' : '#39ff14',
                fillOpacity: 0.02,
                weight: 1,
                dashArray: '5, 10'
              }} 
            />
          </React.Fragment>
        ))}
      </MapContainer>

      {/* --- GLOBAL STYLES --- */}
      <style>{`
        @keyframes pulse-ring {
          0% { transform: scale(0.8); opacity: 0.8; }
          100% { transform: scale(2.2); opacity: 0; }
        }
        @keyframes alert-pulse {
          0% { box-shadow: 0 0 0 0 rgba(255, 68, 68, 0.7); }
          70% { box-shadow: 0 0 0 15px rgba(255, 68, 68, 0); }
          100% { box-shadow: 0 0 0 0 rgba(255, 68, 68, 0); }
        }
        @keyframes antenna {
          0%, 100% { opacity: 1; filter: drop-shadow(0 0 5px #39ff14); }
          50% { opacity: 0.3; }
        }
        .pulse-ring {
          position: absolute; width: 100%; height: 100%;
          border: 2px solid; border-radius: 10px;
          animation: pulse-ring 2s infinite;
        }
        .alert-pulse-ring {
          position: absolute; width: 100%; height: 100%;
          border-radius: 10px; animation: alert-pulse 1.5s infinite;
        }
        .antenna-glow { animation: antenna 1.5s infinite; }
        .cyber-popup .leaflet-popup-content-wrapper {
          background: #050505 !important; color: #fff !important;
          border: 1px solid #111 !important; font-family: 'monospace';
          border-radius: 12px; padding: 8px; box-shadow: 0 10px 40px rgba(0,0,0,0.8);
        }
        .cyber-popup .leaflet-popup-tip { background: #050505 !important; border: 1px solid #111; }
      `}</style>
    </div>
  );
};

const styles = {
  radarWrapper: { height: '100%', position: 'relative', background: '#000', overflow: 'hidden' },
  radarHeader: { 
    position: 'absolute', top: '40px', left: '40px', zIndex: 1000, 
    background: 'rgba(0,0,0,0.9)', padding: '25px', borderLeft: '4px solid #39ff14',
    backdropFilter: 'blur(20px)', border: '1px solid #111', borderRadius: '4px 12px 12px 4px'
  },
  headerTop: { display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '15px' },
  statusPing: { background: '#000', width: '30px', height: '30px', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '50%', border: '1px solid #111' },
  titleGroup: { display: 'flex', flexDirection: 'column' },
  glitchTitle: { fontSize: '18px', letterSpacing: '5px', fontWeight: '900', color: '#fff' },
  activePings: { fontSize: '9px', color: '#333', letterSpacing: '1px', marginTop: '4px', fontWeight: 'bold' },
  metricsRow: { display: 'flex', gap: '20px', borderTop: '1px solid #111', paddingTop: '15px' },
  miniMetric: { display: 'flex', gap: '8px', alignItems: 'baseline' },
  mLabel: { fontSize: '9px', color: '#222', fontWeight: 'bold' },
  mVal: { fontSize: '12px', fontWeight: 'bold', color: '#eee' },
  telemetrySidebar: {
    position: 'absolute', right: '40px', top: '40px', bottom: '40px', width: '300px',
    zIndex: 1000, background: 'rgba(5,5,5,0.85)', backdropFilter: 'blur(15px)',
    border: '1px solid #111', padding: '30px', borderRadius: '30px', display: 'flex', flexDirection: 'column'
  },
  sidebarHeader: { fontSize: '10px', color: '#39ff14', letterSpacing: '2px', fontWeight: '900', marginBottom: '30px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' },
  telemetryList: { flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '12px' },
  telemetryCard: { background: '#0a0a0a', border: '1px solid #111', padding: '20px', borderRadius: '18px', transition: '0.3s' },
  cardHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' },
  tPartner: { fontSize: '12px', fontWeight: '900', color: '#fff', letterSpacing: '1px', textTransform: 'uppercase' },
  statusIndicator: { width: '6px', height: '6px', borderRadius: '50%' },
  tLead: { fontSize: '9px', color: '#333', marginBottom: '15px', fontWeight: 'bold' },
  cardData: { display: 'flex', gap: '20px' },
  dataItem: { fontSize: '10px', color: '#555', display: 'flex', alignItems: 'center', gap: '6px', fontWeight: 'bold' },
  sidebarFooter: { marginTop: '20px', borderTop: '1px solid #111', paddingTop: '20px', display: 'flex', alignItems: 'center', gap: '10px', fontSize: '8px', color: '#222', fontWeight: 'bold', letterSpacing: '1px' },
  mapContainer: { height: '100%', width: '100%' },
  popupContent: { padding: '5px' },
  popHeader: { fontSize: '8px', color: '#333', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 'bold', letterSpacing: '1px' },
  popEntity: { fontSize: '15px', fontWeight: '900', color: '#fff' },
  popDivider: { height: '1px', background: '#111', margin: '12px 0' },
  popGrid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginBottom: '20px' },
  popLabel: { fontSize: '9px', color: '#333', fontWeight: 'bold' },
  popVal: { fontSize: '9px', color: '#eee', fontWeight: 'bold', textAlign: 'right' },
  popAction: { width: '100%', background: '#39ff14', color: '#000', border: 'none', padding: '12px', borderRadius: '8px', fontSize: '10px', fontWeight: '900', cursor: 'pointer', letterSpacing: '1px' }
};

export default AdminRadar;