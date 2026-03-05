import React, { useState, useEffect } from 'react';
import { 
  Map as MapIcon, Navigation, Users, Building2, 
  Truck, Search, crosshair, Zap, Activity,
  Maximize, Layers, Info
} from 'lucide-react';

/**
 * 🛰️ TITAN_RADAR_v1.0
 * Location: /src/engines/
 * Purpose: Live tactical oversight of all cleared 805 Sector assets.
 */
const TitanRadar = () => {
  const [viewMode, setViewMode] = useState('TACTICAL'); // TACTICAL, HEATMAP, SATELLITE
  const [selectedAsset, setSelectedAsset] = useState(null);

  // Mock Live Asset Data
  const liveAssets = [
    { id: 'S-101', name: 'Wick', type: 'SOLO_DRIVER', lat: 34.1706, lng: -118.8376, status: 'AVAILABLE', battery: '92%' },
    { id: 'H-502', name: 'Connor', type: 'HELPER', lat: 34.2164, lng: -119.0376, status: 'ON_MISSION', battery: '45%' },
    { id: 'M-909', name: 'Precision Pro', type: 'MOVING_COMPANY', lat: 34.1064, lng: -118.7376, status: 'AVAILABLE', units: 3 },
  ];

  const styles = {
    container: { position: 'relative', width: '100%', height: '100vh', background: '#050505', overflow: 'hidden', fontFamily: 'monospace' },
    
    // --- MAP CANVAS (Simulated Grid) ---
    mapCanvas: { 
      position: 'absolute', inset: 0, 
      backgroundImage: `radial-gradient(#111 1px, transparent 1px)`, 
      backgroundSize: '40px 40px',
      display: 'flex', alignItems: 'center', justifyContent: 'center'
    },

    // --- HUD OVERLAYS ---
    topBar: { position: 'absolute', top: 30, left: 30, right: 30, display: 'flex', justifyContent: 'space-between', zIndex: 10 },
    searchHub: { background: 'rgba(0,0,0,0.8)', border: '1px solid #111', padding: '10px 20px', borderRadius: '15px', display: 'flex', alignItems: 'center', gap: '15px', backdropFilter: 'blur(10px)' },
    searchInput: { background: 'transparent', border: 'none', color: '#fff', fontSize: '12px', width: '250px', outline: 'none' },
    
    // --- TACTICAL SIDEBAR ---
    sidebar: { position: 'absolute', top: 100, left: 30, width: '280px', background: 'rgba(0,0,0,0.85)', border: '1px solid #111', borderRadius: '24px', padding: '25px', backdropFilter: 'blur(15px)', zIndex: 10 },
    assetCard: { padding: '15px', borderBottom: '1px solid #111', cursor: 'pointer', transition: '0.3s' },
    
    // --- ASSET MARKERS (Floating on Map) ---
    marker: (type, status) => ({
      position: 'absolute',
      display: 'flex', flexDirection: 'column', alignItems: 'center',
      cursor: 'pointer', transition: 'all 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275)'
    }),
    iconWrapper: (status) => ({
      width: '40px', height: '40px', background: '#000', border: `2px solid ${status === 'AVAILABLE' ? '#39ff14' : '#ff3131'}`,
      borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center',
      boxShadow: status === 'AVAILABLE' ? '0 0 20px rgba(57,255,20,0.3)' : '0 0 20px rgba(255,49,49,0.3)'
    }),
    
    // --- CONTROL HUD (Bottom Right) ---
    controls: { position: 'absolute', bottom: 40, right: 40, display: 'flex', flexDirection: 'column', gap: '15px' },
    controlBtn: { width: '50px', height: '50px', background: '#000', border: '1px solid #111', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#444', cursor: 'pointer' }
  };

  return (
    <div style={styles.container}>
      {/* --- LIVE MAP ENGINE --- */}
      <div style={styles.mapCanvas}>
        {liveAssets.map((asset, index) => (
          <div 
            key={asset.id} 
            style={{
              ...styles.marker(asset.type, asset.status),
              left: `${30 + (index * 20)}%`, // Mocking coordinates
              top: `${40 + (index * 10)}%`
            }}
            onClick={() => setSelectedAsset(asset)}
          >
            <div style={styles.iconWrapper(asset.status)}>
              {asset.type === 'SOLO_DRIVER' && <Truck size={18} color={asset.status === 'AVAILABLE' ? '#39ff14' : '#ff3131'} />}
              {asset.type === 'HELPER' && <Users size={18} color={asset.status === 'AVAILABLE' ? '#39ff14' : '#ff3131'} />}
              {asset.type === 'MOVING_COMPANY' && <Building2 size={18} color={asset.status === 'AVAILABLE' ? '#39ff14' : '#ff3131'} />}
            </div>
            <span style={{fontSize: '9px', marginTop: '8px', fontWeight: '900', color: '#fff'}}>{asset.name}</span>
          </div>
        ))}
      </div>

      {/* --- TOP HUD --- */}
      <div style={styles.topBar}>
        <div style={styles.searchHub}>
          <Search size={16} color="#333" />
          <input style={styles.searchInput} placeholder="SEARCH_805_ASSETS..." />
          <div style={{width: '1px', height: '20px', background: '#111'}} />
          <Activity size={16} color="#39ff14" />
          <span style={{fontSize: '10px', color: '#39ff14'}}>RADAR_ACTIVE</span>
        </div>
        
        <div style={{display: 'flex', gap: '10px'}}>
           <div style={styles.searchHub}><Zap size={16} color="#39ff14" /> <span>805_SECTOR</span></div>
        </div>
      </div>

      {/* --- ASSET INTEL SIDEBAR --- */}
      <div style={styles.sidebar}>
        <h3 style={{fontSize: '12px', letterSpacing: '2px', marginBottom: '20px', color: '#444'}}>SECTOR_UNITS</h3>
        {liveAssets.map(asset => (
          <div 
            key={asset.id} 
            style={styles.assetCard}
            onMouseEnter={(e) => e.currentTarget.style.background = '#080808'}
            onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
          >
            <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: '5px'}}>
              <span style={{fontSize: '11px', fontWeight: 'bold'}}>{asset.name}</span>
              <span style={{fontSize: '9px', color: asset.status === 'AVAILABLE' ? '#39ff14' : '#ff3131'}}>{asset.status}</span>
            </div>
            <div style={{fontSize: '9px', color: '#444'}}>{asset.id} // {asset.type}</div>
          </div>
        ))}
      </div>

      {/* --- MAP CONTROLS --- */}
      <div style={styles.controls}>
        <button style={styles.controlBtn}><Maximize size={20} /></button>
        <button style={styles.controlBtn}><Layers size={20} /></button>
        <button style={{...styles.controlBtn, borderColor: '#39ff14', color: '#39ff14'}}><Navigation size={20} /></button>
      </div>

      {/* --- FOOTER INTEL --- */}
      <div style={{position: 'absolute', bottom: 30, left: 30, display: 'flex', gap: '30px'}}>
        <div style={{fontSize: '10px', color: '#333'}}>TOTAL_UNITS: <span style={{color: '#fff'}}>142</span></div>
        <div style={{fontSize: '10px', color: '#333'}}>ACTIVE_MISSIONS: <span style={{color: '#39ff14'}}>28</span></div>
      </div>
    </div>
  );
};

export default TitanRadar;