import React, { useState, useEffect } from 'react';
import { 
  Users, Activity, AlertCircle, 
  Search, Filter, Weight, Rocket, 
  Briefcase, AlertTriangle, Timer,
  Trophy, ChevronDown, CheckCircle2,
  RefreshCcw, Globe
} from 'lucide-react';

/**
 * 🛰️ ADMIN_OPERATIONS_CONTROL v5.0 [LIVE_TEST_READY]
 * Updates:
 * - Live Data Polling (Simulated for Live Test)
 * - Dynamic Payout Calculation logic based on 15% Platform Fee
 * - Manual Stall Flush Override
 */
const AdminOperations = () => {
  const [isSystemLive, setIsSystemLive] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  
  // STATS: Prepared for live API consumption
  const [fleetStats, setFleetStats] = useState({
    activePartners: 14,
    liveMissions: 38,
    avgSectorEfficiency: '94.2%',
    activeBottlenecks: 2
  });

  // PARTNER DATA: Now includes calculated Settlement for transparency
  const [partnerLeaderboard, setPartnerLeaderboard] = useState([
    { 
      id: 'P-101', 
      company: 'Titan_Hauling_LLC', 
      lead: 'Jax Teller', 
      currentMission: { item: 'Gun Safe', weight: 520, crew: 4, scaling: 'AI_ENFORCED', gross: 250.00 },
      status: 'HIGH_VOLUME', timeInStatus: '12m', efficiency: 99, tier: 'ELITE', totalMissions: 442
    },
    { 
      id: 'P-104', 
      company: 'Cyber_Movers_Inc', 
      lead: 'Sarah Connor', 
      currentMission: { item: 'Leather Couch', weight: 180, crew: 3, scaling: 'USER_BOOST', gross: 140.00 },
      status: 'LOADING', timeInStatus: '18m', efficiency: 95, tier: 'VETTED', totalMissions: 218
    },
    { 
      id: 'P-202', 
      company: 'Neo_Cargo_Group', 
      lead: 'Rick Deckard', 
      currentMission: { item: 'Marble Table', weight: 310, crew: 3, scaling: 'AI_HYBRID', gross: 185.00 },
      status: 'EN_ROUTE', timeInStatus: '5m', efficiency: 91, tier: 'VETTED', totalMissions: 89
    },
    { 
      id: 'P-805', 
      company: 'Heavy_Lift_Co', 
      lead: 'James Holden', 
      currentMission: { item: 'Standard Sectional', weight: 210, crew: 2, scaling: 'STANDARD', gross: 110.00 },
      status: 'STALLED', timeInStatus: '44m', efficiency: 72, tier: 'PROBATION', totalMissions: 56
    },
  ]);

  // LIVE TEST SIMULATOR: Increments time in status every minute
  useEffect(() => {
    const interval = setInterval(() => {
      setPartnerLeaderboard(prev => prev.map(p => ({
        ...p,
        timeInStatus: `${parseInt(p.timeInStatus) + 1}m`
      })));
    }, 60000); 
    return () => clearInterval(interval);
  }, []);

  const handleManualRecalibrate = () => {
    alert("SYSTEM_RECALIBRATION: Syncing Mission Clocks with GPS Nodes...");
    // Future: API call to trigger server-side clock sync
  };

  return (
    <div style={styles.adminOverlay}>
      {/* --- LIVE SYSTEM STATUS BAR --- */}
      <div style={styles.liveStatusIndicator}>
        <div style={styles.statusInner}>
          <div style={{...styles.pulseDot, backgroundColor: isSystemLive ? '#39ff14' : '#ff4444'}} />
          <span>{isSystemLive ? 'NETWORK_ONLINE' : 'NETWORK_OFFLINE'} // SECTOR_805_CORE</span>
        </div>
        <div style={styles.timestamp}>{new Date().toLocaleTimeString()}</div>
      </div>

      {/* --- TOP HUD STATS --- */}
      <div style={styles.topBar}>
        <div style={styles.statGroup}>
          <StatCard label="ACTIVE_PARTNERS" value={fleetStats.activePartners} icon={<Users size={16} color="#39ff14"/>} />
          <StatCard label="LOAD_INTELLIGENCE" value="SYNCED" icon={<Weight size={16} color="#39ff14"/>} />
          <StatCard label="ACTIVE_STALLS" value={fleetStats.activeBottlenecks} icon={<AlertTriangle size={16} color="#ff4444"/>} isAlert />
          <StatCard label="BOOST_REV_INDEX" value="+22%" icon={<Rocket size={16} color="#00d4ff"/>} color="#00d4ff" />
        </div>
      </div>

      <div style={styles.mainContent}>
        <header style={styles.sectionHeader}>
          <div>
            <h2 style={styles.sectionTitle}>PARTNER_PERFORMANCE_INDEX</h2>
            <div style={styles.subText}>Operational command for 2M-4M crew distribution and AI safety scaling.</div>
          </div>
          <div style={styles.headerActions}>
            <div style={styles.searchBar}>
              <Search size={14} color="#333" />
              <input 
                style={styles.input} 
                placeholder="SEARCH_BY_TITAN_ID..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <button style={styles.filterBtn}>TIER_FILTER <ChevronDown size={14}/></button>
          </div>
        </header>

        {/* --- PERFORMANCE TABLE --- */}
        <div style={styles.tableContainer}>
          <div style={styles.tableHead}>
            <div style={{flex: 2}}>PARTNER_ENTITY / CURRENT_LOAD</div>
            <div style={{flex: 1.2}}>CREW_LOGIC</div>
            <div style={{flex: 1}}>SETTLEMENT</div>
            <div style={{flex: 1}}>TIME_IN_STATUS</div>
            <div style={{flex: 1.2}}>TRANSPARENCY</div>
            <div style={{flex: 0.8, textAlign: 'right'}}>TOTAL_JOBS</div>
          </div>

          {partnerLeaderboard
            .filter(p => p.company.toLowerCase().includes(searchQuery.toLowerCase()))
            .map((partner) => {
              const isStalled = parseInt(partner.timeInStatus) > 30;
              const isBoosted = partner.currentMission.scaling === 'USER_BOOST';
              const isElite = partner.tier === 'ELITE';
              
              // Dynamic Settlement: 85% to Mover, 15% to Karggo
              const moverShare = (partner.currentMission.gross * 0.85).toFixed(2);
            
              return (
                <div key={partner.id} style={styles.tableRow}>
                  <div style={{flex: 2, display: 'flex', alignItems: 'center', gap: '15px'}}>
                    <div style={{...styles.avatar, borderColor: isStalled ? '#ff4444' : isElite ? '#39ff14' : '#222'}}>
                      {isElite ? <Trophy size={18} color="#39ff14" /> : <Briefcase size={16} />}
                    </div>
                    <div>
                      <div style={styles.partnerName}>{partner.company}</div>
                      <div style={styles.loadSub}>{partner.currentMission.item} • {partner.currentMission.weight}LBS</div>
                    </div>
                  </div>

                  <div style={{flex: 1.2}}>
                    <div style={{
                      ...styles.logicBadge,
                      color: isBoosted ? '#00d4ff' : partner.currentMission.scaling === 'AI_ENFORCED' ? '#ffaa00' : '#39ff14',
                      borderColor: isBoosted ? '#00d4ff44' : partner.currentMission.scaling === 'AI_ENFORCED' ? '#ffaa0044' : '#39ff1444'
                    }}>
                      {partner.currentMission.crew}M - {partner.currentMission.scaling}
                    </div>
                  </div>

                  <div style={{flex: 1}}>
                    <div style={styles.settlementText}>${moverShare}</div>
                    <div style={styles.grossSub}>GROSS: ${partner.currentMission.gross}</div>
                  </div>

                  <div style={{flex: 1, color: isStalled ? '#ff4444' : '#fff', fontWeight: 'bold'}}>
                    {partner.timeInStatus} {isStalled && <AlertCircle size={12} className="pulse-alert" />}
                  </div>

                  <div style={{flex: 1.2}}>
                    <div style={styles.miniBar}><div style={{...styles.miniFill, width: `${partner.efficiency}%`, backgroundColor: partner.efficiency > 90 ? '#39ff14' : '#ff4444'}} /></div>
                    <span style={styles.efficiencyNum}>{partner.efficiency}%_EFFICIENCY</span>
                  </div>

                  <div style={{flex: 0.8, textAlign: 'right'}}>
                    <div style={styles.missionCount}>{partner.totalMissions}</div>
                  </div>
                </div>
              );
          })}
        </div>

        {/* --- SYSTEM ACTION FOOTER --- */}
        <div style={styles.bottomActions}>
           <div style={styles.alertNotice}>
              <Globe size={18} color="#39ff14" />
              <span>GLOBAL_REVENUE_LOCK: 15% PLATFORM_FEE APPLIED TO ALL SETTLEMENTS.</span>
           </div>
           <div style={{display: 'flex', gap: '15px'}}>
              <button style={styles.secondaryBtn}><RefreshCcw size={14}/> REFRESH_HUB</button>
              <button style={styles.primaryBtn} onClick={handleManualRecalibrate}>MANUAL_RECALIBRATE</button>
           </div>
        </div>
      </div>

      <style>{`
        @keyframes alert-pulse { 0% { opacity: 1; } 50% { opacity: 0.4; } 100% { opacity: 1; } }
        .pulse-alert { animation: alert-pulse 1s infinite; }
        @keyframes pulse-dot { 0% { opacity: 1; } 50% { opacity: 0.5; } 100% { opacity: 1; } }
        .pulse-dot { animation: pulse-dot 2s infinite; }
      `}</style>
    </div>
  );
};

const StatCard = ({ label, value, icon, isAlert, color }) => (
  <div style={styles.statCard}>
    <div style={{...styles.statIconBox, background: isAlert ? 'rgba(255, 68, 68, 0.1)' : 'rgba(57, 255, 20, 0.05)'}}>
      {icon}
    </div>
    <div>
      <div style={styles.statLabel}>{label}</div>
      <div style={{...styles.statValue, color: color || (isAlert ? '#ff4444' : '#fff')}}>{value}</div>
    </div>
  </div>
);

const styles = {
  adminOverlay: { backgroundColor: '#000', minHeight: '100vh', padding: '40px 60px', fontFamily: 'monospace', color: '#fff' },
  liveStatusIndicator: { display: 'flex', justifyContent: 'space-between', marginBottom: '30px', borderBottom: '1px solid #111', paddingBottom: '15px' },
  statusInner: { display: 'flex', alignItems: 'center', gap: '10px', fontSize: '9px', fontWeight: 'bold', color: '#444' },
  pulseDot: { width: '6px', height: '6px', borderRadius: '50%' },
  timestamp: { fontSize: '9px', color: '#222' },
  topBar: { marginBottom: '50px' },
  statGroup: { display: 'flex', gap: '25px' },
  statCard: { background: '#050505', border: '1px solid #111', padding: '25px', borderRadius: '20px', display: 'flex', alignItems: 'center', gap: '20px', flex: 1 },
  statIconBox: { width: '40px', height: '40px', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center' },
  statLabel: { fontSize: '8px', color: '#333', letterSpacing: '1px', marginBottom: '5px', fontWeight: 'bold' },
  statValue: { fontSize: '20px', fontWeight: '900' },
  mainContent: { maxWidth: '1400px', margin: '0 auto' },
  sectionHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '35px' },
  sectionTitle: { fontSize: '18px', letterSpacing: '4px', fontWeight: '900' },
  subText: { fontSize: '9px', color: '#333', marginTop: '6px' },
  headerActions: { display: 'flex', gap: '15px' },
  searchBar: { background: '#050505', border: '1px solid #111', padding: '10px 15px', borderRadius: '10px', display: 'flex', alignItems: 'center', gap: '12px', width: '250px' },
  input: { background: 'transparent', border: 'none', color: '#39ff14', fontSize: '10px', outline: 'none', width: '100%' },
  filterBtn: { background: '#111', border: 'none', color: '#888', padding: '0 15px', borderRadius: '10px', fontSize: '9px', display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' },
  tableContainer: { background: '#050505', border: '1px solid #111', borderRadius: '20px', overflow: 'hidden' },
  tableHead: { display: 'flex', padding: '20px 30px', borderBottom: '1px solid #111', color: '#333', fontSize: '8px', fontWeight: 'bold', letterSpacing: '1px' },
  tableRow: { display: 'flex', padding: '25px 30px', alignItems: 'center', borderBottom: '1px solid #080808' },
  avatar: { width: '40px', height: '40px', background: '#000', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid #111' },
  partnerName: { fontSize: '14px', fontWeight: '900', color: '#eee' },
  loadSub: { fontSize: '9px', color: '#444', marginTop: '3px' },
  logicBadge: { fontSize: '7px', padding: '3px 8px', borderRadius: '4px', fontWeight: 'bold', border: '1px solid' },
  settlementText: { fontSize: '13px', fontWeight: 'bold', color: '#39ff14' },
  grossSub: { fontSize: '8px', color: '#222', marginTop: '2px' },
  miniBar: { width: '100px', height: '3px', background: '#000', borderRadius: '2px', marginBottom: '5px' },
  miniFill: { height: '100%', borderRadius: '2px' },
  efficiencyNum: { fontSize: '8px', color: '#222' },
  missionCount: { fontSize: '14px', fontWeight: '900' },
  bottomActions: { marginTop: '30px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '20px', background: 'rgba(57, 255, 20, 0.02)', borderRadius: '15px', border: '1px solid #111' },
  alertNotice: { display: 'flex', alignItems: 'center', gap: '10px', fontSize: '9px', fontWeight: 'bold', color: '#39ff14' },
  primaryBtn: { background: '#39ff14', color: '#000', border: 'none', padding: '12px 20px', borderRadius: '8px', fontWeight: '900', fontSize: '9px', cursor: 'pointer' },
  secondaryBtn: { background: '#111', color: '#eee', border: '1px solid #222', padding: '12px 20px', borderRadius: '8px', fontWeight: '900', fontSize: '9px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }
};

export default AdminOperations;