import React, { useState, useEffect } from 'react';
import { 
  Camera, CheckCircle, MapPin, Clock, 
  Package, Zap, Shield, Navigation, 
  User, DollarSign, AlertCircle
} from 'lucide-react';

/**
 * 🛰️ TITAN_MOBILE_v1.0 [PROTOCOL_ENFORCED]
 * Purpose: The frontline tool for Drivers & Helpers.
 * Features: Live Mission Timer, 3-Photo Submission, & One-Tap Acceptance.
 */
const TitanApp = () => {
  const [isAvailable, setIsAvailable] = useState(false);
  const [activeMission, setActiveMission] = useState(null); // Set to data to test
  const [missionStep, setMissionStep] = useState('EN_ROUTE'); // EN_ROUTE, ARRIVED, LOADING, COMPLETE
  const [podPhotos, setPodPhotos] = useState([]);

  // Mock Active Mission
  const startMission = () => {
    setActiveMission({
      id: 'MSG-805-44',
      item: 'L-SECTIONAL_COUCH',
      payout: '$85.00',
      pickup: 'Warehouse A, Thousand Oaks',
      dropoff: '455 Ventura Blvd',
      isCustomerPresent: false // Triggers the 3-Photo Rule
    });
  };

  const handlePhotoUpload = () => {
    if (podPhotos.length < 3) {
      setPodPhotos([...podPhotos, `photo_${podPhotos.length + 1}`]);
    }
  };

  const styles = {
    container: { background: '#000', height: '100vh', color: '#fff', fontFamily: 'sans-serif', padding: '20px', display: 'flex', flexDirection: 'column' },
    header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' },
    
    // AVAILABILITY TOGGLE
    toggleCard: { background: '#080808', border: '1px solid #111', padding: '20px', borderRadius: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
    statusDot: (active) => ({ width: '10px', height: '10px', borderRadius: '50%', background: active ? '#39ff14' : '#444', boxShadow: active ? '0 0 10px #39ff14' : 'none' }),
    
    // MISSION CARD
    missionCard: { background: '#080808', border: '1px solid #39ff14', borderRadius: '24px', padding: '25px', marginTop: '20px', animation: 'pulse 2s infinite' },
    
    // PHOTO PROTOCOL SECTION
    photoSection: { marginTop: '20px', background: '#000', border: '1px solid #111', borderRadius: '15px', padding: '15px' },
    photoGrid: { display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px', marginTop: '10px' },
    photoBox: (complete) => ({ height: '60px', borderRadius: '8px', background: '#050505', border: complete ? '1px solid #39ff14' : '1px dotted #333', display: 'flex', alignItems: 'center', justifyContent: 'center' }),

    actionBtn: (ready) => ({ 
      width: '100%', padding: '20px', borderRadius: '15px', border: 'none', 
      background: ready ? '#39ff14' : '#111', color: ready ? '#000' : '#444', 
      fontWeight: '900', fontSize: '14px', marginTop: 'auto', cursor: 'pointer' 
    })
  };

  return (
    <div style={styles.container}>
      {/* --- HUD --- */}
      <div style={styles.header}>
        <div style={{display: 'flex', alignItems: 'center', gap: '10px'}}>
          <div style={{width: '35px', height: '35px', borderRadius: '50%', background: '#111', border: '1px solid #333'}} />
          <span style={{fontSize: '12px', fontWeight: 'bold'}}>TITAN_WICK</span>
        </div>
        <div style={{textAlign: 'right'}}>
          <span style={{fontSize: '10px', color: '#444', display: 'block'}}>DAILY_EARNED</span>
          <span style={{fontSize: '14px', color: '#39ff14', fontWeight: 'bold'}}>$142.50</span>
        </div>
      </div>

      {/* --- STATUS --- */}
      {!activeMission && (
        <div style={styles.toggleCard} onClick={() => setIsAvailable(!isAvailable)}>
          <div style={{display: 'flex', alignItems: 'center', gap: '12px'}}>
            <div style={styles.statusDot(isAvailable)} />
            <span style={{fontSize: '12px', fontWeight: 'bold'}}>{isAvailable ? 'ONLINE_AVAILABLE' : 'OFFLINE_HIDDEN'}</span>
          </div>
          <Zap size={18} color={isAvailable ? '#39ff14' : '#444'} />
        </div>
      )}

      {/* --- LIVE MISSION ACTIVE --- */}
      {activeMission ? (
        <div style={{flex: 1, display: 'flex', flexDirection: 'column'}}>
          <div style={styles.missionCard}>
            <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: '20px'}}>
              <span style={{fontSize: '10px', color: '#39ff14', fontWeight: '900'}}>{activeMission.id}</span>
              <span style={{fontSize: '14px', fontWeight: 'bold'}}>{activeMission.payout}</span>
            </div>
            <h2 style={{fontSize: '18px', margin: '0 0 15px 0'}}>{activeMission.item}</h2>
            <div style={{fontSize: '12px', color: '#888', display: 'flex', alignItems: 'center', gap: '8px'}}>
              <MapPin size={14} color="#39ff14" /> {activeMission.dropoff}
            </div>
          </div>

          {/* 3-PHOTO PROTOCOL UI */}
          {!activeMission.isCustomerPresent && (
            <div style={styles.photoSection}>
              <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                <span style={{fontSize: '10px', fontWeight: 'bold'}}>PROTOCOL_805_B (3 SCANS)</span>
                <span style={{fontSize: '10px', color: podPhotos.length === 3 ? '#39ff14' : '#ff3131'}}>{podPhotos.length}/3</span>
              </div>
              <div style={styles.photoGrid}>
                {[0, 1, 2].map((i) => (
                  <div key={i} style={styles.photoBox(podPhotos[i])} onClick={handlePhotoUpload}>
                    {podPhotos[i] ? <CheckCircle size={18} color="#39ff14" /> : <Camera size={18} color="#222" />}
                  </div>
                ))}
              </div>
            </div>
          )}

          <div style={{marginTop: '20px', display: 'flex', gap: '10px'}}>
             <div style={{background: '#111', flex: 1, padding: '15px', borderRadius: '12px', textAlign: 'center'}}>
               <span style={{fontSize: '9px', color: '#444', display: 'block'}}>LIVE_TIMER</span>
               <span style={{fontSize: '14px', fontWeight: 'bold'}}>00:14:22</span>
             </div>
             <button style={{background: '#0033ff', border: 'none', borderRadius: '12px', padding: '0 20px'}}><Navigation size={20} color="#fff" /></button>
          </div>

          <button 
            style={styles.actionBtn(podPhotos.length === 3)}
            disabled={podPhotos.length < 3}
          >
            SUBMIT_PROOF_COMPLETE
          </button>
        </div>
      ) : (
        <div style={{flex: 1, display: 'flex', flexWrap: 'wrap', contentAlign: 'center', justifyContent: 'center', alignItems: 'center', opacity: 0.2}}>
          <Package size={80} />
          <p style={{fontSize: '10px', width: '100%', textAlign: 'center'}}>SCANNING_FOR_REQUESTS_805...</p>
          <button onClick={startMission} style={{marginTop: '20px', background: '#111', border: '1px solid #222', color: '#fff', padding: '10px 20px', borderRadius: '10px'}}>MOCK_INCOMING</button>
        </div>
      )}
    </div>
  );
};

export default TitanApp;