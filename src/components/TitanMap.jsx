import React, { useState } from 'react';
import { 
  Navigation, MapPin, Zap, Layers, 
  Crosshair, Shield, Info, ChevronUp 
} from 'lucide-react';

const TitanMap = () => {
  const [sector, setSector] = useState('OXNARD_NORTH');
  const [surgeMultiplier, setSurgeMultiplier] = useState(1.4);

  return (
    <div style={styles.container}>
      {/* --- HUD OVERLAY: TOP --- */}
      <div style={styles.topHud}>
        <div style={styles.sectorIndicator}>
          <div style={styles.pulseDot} />
          <span>CURRENT_SECTOR: {sector}</span>
        </div>
        <div style={styles.surgeBadge}>
          <Zap size={14} fill="#39ff14" color="#39ff14" />
          <span>{surgeMultiplier}x_SURGE</span>
        </div>
      </div>

      {/* --- MAP SIMULATOR (Visual Placeholder) --- */}
      <div style={styles.mapCanvas}>
        {/* Mock Heatmap Circles */}
        <div style={{...styles.heatCircle, top: '30%', left: '40%', width: '120px', height: '120px', opacity: 0.4}} />
        <div style={{...styles.heatCircle, top: '50%', left: '20%', width: '80px', height: '80px', opacity: 0.2}} />
        
        {/* Titan Marker */}
        <div style={styles.titanMarker}>
          <div style={styles.markerCore} />
          <div style={styles.markerPulse} />
          <Navigation size={16} style={styles.navIcon} />
        </div>

        {/* POI Labels */}
        <div style={{...styles.poi, top: '25%', left: '45%'}}>THE_COLLECTION</div>
        <div style={{...styles.poi, top: '55%', left: '15%'}}>VENTURA_HARBOR</div>
      </div>

      {/* --- BOTTOM DASHBOARD (Drawer Style) --- */}
      <div style={styles.drawer}>
        <div style={styles.drawerHandle} />
        
        <div style={styles.drawerHeader}>
          <div>
            <h3 style={styles.drawerTitle}>ACTIVE_DEMAND_ZONES</h3>
            <p style={styles.drawerSub}>Positioning here reduces wait time by 22%</p>
          </div>
          <button style={styles.recenterBtn}><Crosshair size={18} /></button>
        </div>

        <div style={styles.zoneList}>
          <div style={styles.zoneItem}>
            <div style={styles.zoneInfo}>
              <span style={styles.zoneName}>Oxnard Retail Hub</span>
              <span style={styles.zoneStats}>8 Missions Pending • High Surge</span>
            </div>
            <div style={styles.zoneAction}>
              <span style={styles.multiplier}>1.4x</span>
              <ChevronUp size={16} />
            </div>
          </div>

          <div style={styles.zoneItem}>
            <div style={styles.zoneInfo}>
              <span style={styles.zoneName}>Camarillo Outlets</span>
              <span style={styles.zoneStats}>3 Missions Pending • Stable</span>
            </div>
            <div style={styles.zoneAction}>
              <span style={{...styles.multiplier, color: '#444'}}>1.0x</span>
              <ChevronUp size={16} />
            </div>
          </div>
        </div>

        <div style={styles.safetyBanner}>
          <Shield size={14} color="#39ff14" />
          <span>TITAN_SAFETY_PROTOCOL_ACTIVE: GPS_ENCRYPTED</span>
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: { position: 'relative', height: '100vh', backgroundColor: '#050505', overflow: 'hidden', fontFamily: 'monospace' },
  
  topHud: { position: 'absolute', top: '50px', left: '20px', right: '20px', display: 'flex', justifyContent: 'space-between', zIndex: 10 },
  sectorIndicator: { background: 'rgba(0,0,0,0.8)', border: '1px solid #111', padding: '10px 15px', borderRadius: '12px', color: '#fff', fontSize: '10px', display: 'flex', alignItems: 'center', gap: '10px', letterSpacing: '1px' },
  pulseDot: { width: '6px', height: '6px', background: '#39ff14', borderRadius: '50%', boxShadow: '0 0 10px #39ff14', animation: 'pulse 2s infinite' },
  surgeBadge: { background: '#39ff14', color: '#000', padding: '10px 15px', borderRadius: '12px', fontSize: '10px', fontWeight: '900', display: 'flex', alignItems: 'center', gap: '8px' },

  mapCanvas: { height: '70%', width: '100%', position: 'relative', background: '#080808', backgroundImage: 'radial-gradient(#111 1px, transparent 1px)', backgroundSize: '30px 30px' },
  heatCircle: { position: 'absolute', background: '#39ff14', filter: 'blur(40px)', borderRadius: '50%' },
  titanMarker: { position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: '40px', height: '40px' },
  markerCore: { width: '12px', height: '12px', background: '#fff', borderRadius: '50%', position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', zIndex: 2 },
  markerPulse: { width: '40px', height: '40px', border: '2px solid #fff', borderRadius: '50%', position: 'absolute', top: '0', left: '0', animation: 'ripple 3s infinite' },
  navIcon: { position: 'absolute', top: '-25px', left: '12px', color: '#fff', transform: 'rotate(45deg)' },
  poi: { position: 'absolute', color: '#333', fontSize: '9px', fontWeight: 'bold', letterSpacing: '2px' },

  drawer: { position: 'absolute', bottom: 0, left: 0, right: 0, background: '#000', borderTop: '1px solid #1a1a1a', borderTopLeftRadius: '30px', borderTopRightRadius: '30px', padding: '20px 25px 40px', zIndex: 20 },
  drawerHandle: { width: '40px', height: '4px', background: '#111', borderRadius: '2px', margin: '0 auto 20px' },
  drawerHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '25px' },
  drawerTitle: { fontSize: '14px', color: '#fff', margin: 0, letterSpacing: '1px' },
  drawerSub: { fontSize: '9px', color: '#444', margin: '5px 0 0 0' },
  recenterBtn: { background: '#111', border: '1px solid #222', color: '#fff', padding: '10px', borderRadius: '12px', cursor: 'pointer' },
  
  zoneList: { display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '30px' },
  zoneItem: { background: '#080808', border: '1px solid #111', padding: '18px', borderRadius: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  zoneName: { display: 'block', fontSize: '12px', color: '#fff', fontWeight: 'bold', marginBottom: '4px' },
  zoneStats: { fontSize: '9px', color: '#444' },
  zoneAction: { display: 'flex', alignItems: 'center', gap: '15px' },
  multiplier: { color: '#39ff14', fontWeight: '900', fontSize: '14px' },

  safetyBanner: { display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', fontSize: '8px', color: '#222', borderTop: '1px solid #0a0a0a', paddingTop: '20px' }
};

export default TitanMap;