import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import { 
  Navigation, Shield, Zap, Package, MapPin, 
  Clock, DollarSign, User, Bell, Radio, ShieldCheck, Users, ChevronRight 
} from 'lucide-react';

// --- 🛡️ COMPONENT IMPORTS ---
import TitanOnboarding from './components/TitanOnboarding';
import LiveMissionTimer from './components/LiveMissionTimer';
import TitanWallet from './components/TitanWallet';
import MoverScorecard from './components/MoverScorecard';
import PerformanceLeaderboard from './components/PerformanceLeaderboard';
import ChainOfCustody from './components/ChainOfCustody'; // Added for liability gating
import { MISSION_STATES } from './logic/MissionController'; // Reference global states

import './App.css';

const BACKEND_URL = "http://localhost:8081";

function DriverApp() {
  // --- 🧠 SYSTEM STATE ---
  const [isCleared, setIsCleared] = useState(false); 
  const [currentView, setCurrentView] = useState('RADAR'); 
  const [subView, setSubView] = useState('STATS'); 
  const [missions, setMissions] = useState([]);
  const [activeMission, setActiveMission] = useState(null);
  const [currentStatus, setCurrentStatus] = useState(MISSION_STATES.REQUESTED);
  const [showLiabilityGate, setShowLiabilityGate] = useState(false);
  const [status, setStatus] = useState("SCANNING_805...");
  const [isLoading, setIsLoading] = useState(true);

  // --- 📡 TELEMETRY SYNC ---
  const syncRadar = useCallback(async () => {
    try {
      const res = await axios.get(`${BACKEND_URL}/api/admin/dashboard-stats`);
      setMissions(res.data.recentJobs || []);
      setStatus("805_RADAR_ACTIVE");
    } catch (err) {
      console.error("Telemetry failure:", err);
      setStatus("UPLINK_OFFLINE");
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    syncRadar();
    const heartbeat = setInterval(syncRadar, 5000);
    return () => clearInterval(heartbeat);
  }, [syncRadar]);

  // --- 🦾 MISSION ACTIONS ---
  const claimMission = (job) => {
    setActiveMission(job);
    setCurrentStatus(MISSION_STATES.ASSIGNED);
    // Note: The payout is now calculated dynamically from the revenue pool, not a hard 75%
  };

  const handlePhaseAdvance = () => {
    if (currentStatus === MISSION_STATES.ARRIVED) {
      setShowLiabilityGate(true);
    } else {
      advanceStatus();
    }
  };

  const advanceStatus = () => {
    const statusOrder = Object.values(MISSION_STATES);
    const currentIndex = statusOrder.indexOf(currentStatus);
    if (currentIndex < statusOrder.length - 1) {
      setCurrentStatus(statusOrder[currentIndex + 1]);
    }
  };

  const handleLiabilityVerified = () => {
    setShowLiabilityGate(false);
    setCurrentStatus(MISSION_STATES.LOADING);
  };

  // --- 🛡️ RENDER HELPERS ---
  
  if (isLoading) {
    return (
      <div style={styles.loadingScreen}>
        <Radio className="pulse" color="#39ff14" size={48} />
      </div>
    );
  }

  if (!isCleared) {
    return <TitanOnboarding onComplete={() => setIsCleared(true)} />;
  }

  if (activeMission) {
    return (
      <div style={styles.activeView}>
        {showLiabilityGate ? (
          <ChainOfCustody onVerified={handleLiabilityVerified} />
        ) : (
          <>
            <header style={styles.missionHeader}>
                <span style={styles.missionLabel}>{currentStatus}</span>
                <LiveMissionTimer 
                  mission={activeMission} 
                  missionStatus={currentStatus}
                  onComplete={() => {
                    setActiveMission(null);
                    setCurrentStatus(MISSION_STATES.REQUESTED);
                  }} 
                />
            </header>
            
            <div style={styles.missionBody}>
                <div style={styles.missionCard}>
                    <div style={{display: 'flex', justifyContent: 'space-between'}}>
                      <Package color="#39ff14" size={32} />
                      <div style={styles.payoutTag}>
                        <DollarSign size={14} />
                        {/* Dynamic calculation: Gross - Platform Fee */}
                        {(activeMission.totalPrice * (1 - (activeMission.platformFeePct || 0.15))).toFixed(2)}
                      </div>
                    </div>
                    <h2 style={{margin: '15px 0 10px 0'}}>{activeMission.itemDescription}</h2>
                    <div style={styles.teamBadge}>
                       <Users size={14} /> <span>TITAN_TEAM: {activeMission.titanCount || 2}</span>
                    </div>
                </div>

                <div style={styles.locationCard}>
                    <div style={{display: 'flex', gap: '15px', alignItems: 'flex-start'}}>
                      <MapPin size={20} color="#39ff14" />
                      <p style={{margin: 0, fontSize: '14px'}}>
                        <strong>PICKUP:</strong><br />
                        {activeMission.pickupAddress || "Sector 805 Origin"}
                      </p>
                    </div>
                </div>

                <button 
                  style={styles.advanceBtn}
                  onClick={handlePhaseAdvance}
                >
                  {currentStatus === MISSION_STATES.ARRIVED ? 'OPEN_LIABILITY_GATE' : 'ADVANCE_PHASE'}
                  <ChevronRight size={20} />
                </button>
            </div>
          </>
        )}
      </div>
    );
  }

  return (
    <div style={styles.appContainer}>
      <header style={styles.header}>
        <div style={{display: 'flex', alignItems: 'center', gap: '12px'}}>
          <div style={styles.avatar}>T1</div>
          <div>
            <h4 style={{margin: 0, letterSpacing: '1px'}}>TITAN_VANCE</h4>
            <span style={{fontSize: '10px', color: '#39ff14'}}><ShieldCheck size={10} /> LEAD_DRIVER_805</span>
          </div>
        </div>
        <div style={styles.telemetryStatus}>{status}</div>
      </header>

      <main style={{paddingBottom: '100px'}}>
        {currentView === 'RADAR' && (
          <div className="radar-feed">
            <div style={styles.dailyVolumeCard}>
              <p style={{margin: 0, fontSize: '10px', color: '#666'}}>ESTIMATED_DAILY_805_VOLUME</p>
              <h2 style={{margin: '5px 0', color: '#39ff14', fontSize: '32px'}}>$1,240.00</h2>
            </div>

            <h3 style={styles.sectionTitle}>AVAILABLE_MISSIONS</h3>
            
            {missions.length > 0 ? missions.map(job => (
              <div key={job.id} style={styles.jobCard}>
                 <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '15px'}}>
                    <div>
                      <span style={{display: 'block', fontSize: '10px', color: '#444', marginBottom: '4px'}}>MOVER_POOL_NET</span>
                      <span style={{fontSize: '24px', fontWeight: 'bold', color: '#fff'}}>${(job.totalPrice * 0.85).toFixed(2)}*</span>
                    </div>
                    <div style={styles.teamIndicator}>
                      <Users size={12} />
                      <span>{job.titanCount || 2} MAN</span>
                    </div>
                 </div>
                 
                 <h4 style={{margin: '0 0 15px 0', fontSize: '16px'}}>{job.itemDescription}</h4>

                 <div style={{display: 'flex', gap: '15px', marginBottom: '20px'}}>
                    <div style={styles.badge}><Clock size={12} /> 15 MIN</div>
                    <div style={styles.badge}><Shield size={12} /> 805_SECURED</div>
                 </div>

                 <button 
                  style={styles.claimBtn}
                  onClick={() => claimMission(job)}
                 >
                    ACCEPT_MISSION <Zap size={14} fill="#39ff14" />
                 </button>
              </div>
            )) : (
              <div style={styles.scanningView}>
                 <Radio size={48} className="pulse-icon" style={{marginBottom: '15px'}} />
                 <p style={{fontSize: '12px'}}>SCANNING_SECTOR_805...</p>
              </div>
            )}
          </div>
        )}

        {currentView === 'WALLET' && <TitanWallet />}
        {currentView === 'SCORECARD' && (
          <div>
            <div style={styles.subViewNav}>
              <button onClick={() => setSubView('STATS')} style={subView === 'STATS' ? styles.subActive : styles.subInactive}>MY_STATS</button>
              <button onClick={() => setSubView('LEADERBOARD')} style={subView === 'LEADERBOARD' ? styles.subActive : styles.subInactive}>LEADERBOARD</button>
            </div>
            {subView === 'STATS' ? <MoverScorecard /> : <PerformanceLeaderboard />}
          </div>
        )}
      </main>

      <nav style={styles.navBar}>
        <button style={currentView === 'RADAR' ? styles.navActive : styles.navInactive} onClick={() => setCurrentView('RADAR')}><Navigation /></button>
        <button style={currentView === 'WALLET' ? styles.navActive : styles.navInactive} onClick={() => setCurrentView('WALLET')}><DollarSign /></button>
        <button style={styles.navInactive}><Bell /></button>
        <button style={currentView === 'SCORECARD' ? styles.navActive : styles.navInactive} onClick={() => setCurrentView('SCORECARD')}><User /></button>
      </nav>
    </div>
  );
}

const styles = {
  // ... (Previous styles maintained)
  appContainer: { backgroundColor: '#000', minHeight: '100vh', color: '#fff', padding: '20px', fontFamily: 'monospace' },
  loadingScreen: { backgroundColor: '#000', height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' },
  avatar: { width: '45px', height: '45px', backgroundColor: '#39ff14', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#000', fontWeight: 'bold' },
  telemetryStatus: { fontSize: '10px', color: '#444', textAlign: 'right' },
  dailyVolumeCard: { background: '#080808', padding: '25px', borderRadius: '16px', border: '1px solid #1a1a1a', marginBottom: '30px' },
  sectionTitle: { fontSize: '12px', color: '#444', letterSpacing: '2px', marginBottom: '20px' },
  jobCard: { background: '#0a0a0a', border: '1px solid #222', padding: '20px', borderRadius: '16px', marginBottom: '15px' },
  teamIndicator: { background: 'rgba(57, 255, 20, 0.1)', color: '#39ff14', padding: '5px 10px', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '6px', fontSize: '10px', fontWeight: 'bold' },
  badge: { fontSize: '11px', color: '#666', display: 'flex', alignItems: 'center', gap: '5px' },
  claimBtn: { width: '100%', padding: '15px', background: '#39ff14', color: '#000', borderRadius: '12px', fontWeight: '900', border: 'none', cursor: 'pointer' },
  scanningView: { textAlign: 'center', padding: '60px 0', color: '#222' },
  navBar: { position: 'fixed', bottom: 0, left: 0, right: 0, height: '70px', backgroundColor: '#050505', borderTop: '1px solid #1a1a1a', display: 'flex', justifyContent: 'space-around', alignItems: 'center', zIndex: 100 },
  navActive: { background: 'none', border: 'none', color: '#39ff14', cursor: 'pointer' },
  navInactive: { background: 'none', border: 'none', color: '#444', cursor: 'pointer' },
  activeView: { backgroundColor: '#000', minHeight: '100vh', color: '#fff', padding: '20px' },
  missionHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px' },
  missionLabel: { color: '#39ff14', fontSize: '10px', fontWeight: 'bold', letterSpacing: '2px' },
  missionBody: { display: 'flex', flexDirection: 'column' },
  missionCard: { background: '#080808', padding: '25px', borderRadius: '24px', border: '1px solid #111', marginBottom: '20px' },
  payoutTag: { background: 'rgba(57, 255, 20, 0.1)', color: '#39ff14', padding: '8px 15px', borderRadius: '10px', fontSize: '14px', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '5px' },
  teamBadge: { display: 'flex', alignItems: 'center', gap: '8px', fontSize: '11px', color: '#444' },
  locationCard: { background: '#0a0a0a', padding: '20px', borderRadius: '15px', border: '1px solid #1a1a1a', marginBottom: '30px' },
  advanceBtn: { width: '100%', padding: '24px', backgroundColor: '#fff', color: '#000', borderRadius: '20px', fontWeight: 'bold', border: 'none', cursor: 'pointer', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '10px' },
  subViewNav: { display: 'flex', gap: '15px', marginBottom: '20px', borderBottom: '1px solid #222', paddingBottom: '10px' },
  subActive: { background: 'none', border: 'none', color: '#39ff14', fontWeight: 'bold', fontSize: '12px', cursor: 'pointer' },
  subInactive: { background: 'none', border: 'none', color: '#444', fontSize: '12px', cursor: 'pointer' }
};

export default DriverApp;