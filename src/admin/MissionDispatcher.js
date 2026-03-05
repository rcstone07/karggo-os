import React, { useState, useEffect } from 'react';
import { 
  Navigation, Clock, MapPin, Users, Activity, 
  Shield, DollarSign, Zap, Search, Filter,
  Maximize2, Building2, User
} from 'lucide-react';

/**
 * 🛰️ MISSION_DISPATCHER_v1.2 [ABSOLUTE_OVERSIGHT]
 * Purpose: Global Master Feed of every active mission in the Karggo Ecosystem.
 * Logic: Aggregates Solo Titans, Helper Squads, and Moving Company Fleets.
 */
const MissionDispatcher = () => {
  // MASTER FEED STATE: In production, this polls the 'missions' collection in real-time
  const [missions, setMissions] = useState([
    {
      id: "MSN-805-001",
      customer: "Venice Luxury Staging",
      location: "Oxnard -> Malibu",
      item: "Marble Dining Table",
      archetype: "MOVING_COMPANY", // Aggregated company fleet
      teamSize: 4,
      leadTitan: "Pro-Move Logistics",
      status: "LOADING",
      timer: "00:42:15",
      grossValue: 450.00,
      karggoTake: 90.00,
      performance: 99
    },
    {
      id: "MSN-805-002",
      customer: "James R.",
      location: "Ventura Local",
      item: "Sectional Couch",
      archetype: "SOLO_PARTNERS", // Driver + 1 Helper
      teamSize: 2,
      leadTitan: "Marcus (Driver)",
      status: "IN_TRANSIT",
      timer: "00:15:22",
      grossValue: 180.00,
      karggoTake: 36.00,
      performance: 94
    },
    {
      id: "MSN-805-003",
      customer: "Sarah K.",
      location: "Camarillo",
      item: "Upright Piano",
      archetype: "HYBRID_SQUAD", // Aggregated Solo Driver + 3 Independent Helpers
      teamSize: 4,
      leadTitan: "Vance R.",
      status: "UNLOADING",
      timer: "01:05:01",
      grossValue: 320.00,
      karggoTake: 64.00,
      performance: 88
    }
  ]);

  return (
    <div style={styles.container}>
      {/* --- GLOBAL HUD --- */}
      <header style={styles.header}>
        <div style={styles.brandGroup}>
          <div style={styles.logoBox}><Shield size={20} color="#000" /></div>
          <div>
            <h1 style={styles.title}>KARGGO_GLOBAL_OVERSIGHT</h1>
            <p style={styles.subtitle}>TOTAL_LIVE_VOLUME: ${missions.reduce((acc, m) => acc + m.grossValue, 0).toLocaleString()}</p>
          </div>
        </div>
        
        <div style={styles.searchBar}>
          <Search size={14} color="#444" />
          <input style={styles.searchInput} placeholder="SEARCH_BY_ID_OR_TITAN..." />
        </div>
      </header>

      {/* --- SYSTEM STATS --- */}
      <div style={styles.statsRow}>
        <StatTile label="TOTAL_ACTIVE" value={missions.length} icon={<Activity size={14} />} />
        <StatTile label="C-CORP_REVENUE_LIVE" value={`$${missions.reduce((acc, m) => acc + m.karggoTake, 0)}`} icon={<DollarSign size={14} />} />
        <StatTile label="SECTOR_HEALTH" value="OPTIMAL" icon={<Zap size={14} />} />
      </div>

      {/* --- MASTER MISSION FEED --- */}
      <div style={styles.feedList}>
        <div style={styles.listHeader}>
          <span style={styles.col}>MISSION_INTEL</span>
          <span style={styles.col}>ARCHETYPE_&_TEAM</span>
          <span style={styles.col}>STATUS_TIMER</span>
          <span style={styles.col}>FISCAL_SPLIT</span>
          <span style={styles.col}>ACTIONS</span>
        </div>

        {missions.map((m) => (
          <div key={m.id} style={styles.row}>
            {/* Intel Column */}
            <div style={styles.colIntel}>
              <span style={styles.mId}>{m.id}</span>
              <span style={styles.mItem}>{m.item}</span>
              <span style={styles.mLoc}>{m.location}</span>
            </div>

            {/* Archetype Column */}
            <div style={styles.colArchetype}>
              <div style={styles.archBadge}>
                {m.archetype === 'MOVING_COMPANY' ? <Building2 size={12} /> : <User size={12} />}
                {m.archetype}
              </div>
              <div style={styles.teamLine}>
                <Users size={12} color="#39ff14" />
                <span>{m.teamSize} TITANS // LEAD: {m.leadTitan}</span>
              </div>
            </div>

            {/* Status Column */}
            <div style={styles.colStatus}>
              <div style={styles.timerBox}>
                <Clock size={12} color="#39ff14" />
                <span style={styles.timerText}>{m.timer}</span>
              </div>
              <span style={styles.statusLabel}>{m.status}</span>
            </div>

            {/* Fiscal Column */}
            <div style={styles.colFiscal}>
              <span style={styles.grossText}>${m.grossValue.toFixed(2)}</span>
              <span style={styles.takeText}>Karggo Fee: ${m.karggoTake.toFixed(2)}</span>
            </div>

            {/* Actions */}
            <div style={styles.colActions}>
              <button style={styles.actionBtn}><Maximize2 size={14} /></button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const StatTile = ({ label, value, icon }) => (
  <div style={styles.statTile}>
    <div style={styles.tileLabel}>{icon} {label}</div>
    <div style={styles.tileValue}>{value}</div>
  </div>
);

const styles = {
  container: { background: '#000', minHeight: '100vh', padding: '40px', fontFamily: 'monospace', color: '#fff' },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px' },
  brandGroup: { display: 'flex', alignItems: 'center', gap: '20px' },
  logoBox: { background: '#39ff14', padding: '10px', borderRadius: '8px' },
  title: { fontSize: '16px', letterSpacing: '4px', margin: 0, fontWeight: '900' },
  subtitle: { fontSize: '10px', color: '#444', marginTop: '5px' },
  
  searchBar: { background: '#080808', border: '1px solid #111', padding: '10px 20px', borderRadius: '12px', display: 'flex', alignItems: 'center', gap: '15px', width: '300px' },
  searchInput: { background: 'transparent', border: 'none', color: '#fff', fontSize: '11px', outline: 'none', width: '100%' },

  statsRow: { display: 'flex', gap: '20px', marginBottom: '40px' },
  statTile: { flex: 1, background: '#050505', border: '1px solid #111', padding: '20px', borderRadius: '15px' },
  tileLabel: { display: 'flex', alignItems: 'center', gap: '8px', fontSize: '9px', color: '#444', marginBottom: '10px' },
  tileValue: { fontSize: '20px', fontWeight: '900', color: '#39ff14' },

  feedList: { background: '#050505', border: '1px solid #111', borderRadius: '20px', overflow: 'hidden' },
  listHeader: { display: 'grid', gridTemplateColumns: '2fr 2fr 1.5fr 1.5fr 0.5fr', padding: '20px', background: '#0a0a0a', borderBottom: '1px solid #111', fontSize: '10px', color: '#444', letterSpacing: '1px' },
  row: { display: 'grid', gridTemplateColumns: '2fr 2fr 1.5fr 1.5fr 0.5fr', padding: '25px 20px', borderBottom: '1px solid #111', alignItems: 'center' },
  
  colIntel: { display: 'flex', flexDirection: 'column', gap: '5px' },
  mId: { fontSize: '9px', color: '#39ff14' },
  mItem: { fontSize: '14px', fontWeight: 'bold' },
  mLoc: { fontSize: '11px', color: '#444' },

  colArchetype: { display: 'flex', flexDirection: 'column', gap: '10px' },
  archBadge: { background: '#000', border: '1px solid #222', padding: '4px 10px', borderRadius: '6px', fontSize: '9px', width: 'fit-content', display: 'flex', alignItems: 'center', gap: '6px' },
  teamLine: { fontSize: '10px', color: '#888', display: 'flex', alignItems: 'center', gap: '8px' },

  colStatus: { display: 'flex', flexDirection: 'column', gap: '8px' },
  timerBox: { display: 'flex', alignItems: 'center', gap: '8px', fontSize: '16px', fontWeight: '900' },
  statusLabel: { fontSize: '10px', color: '#000', background: '#39ff14', padding: '2px 6px', borderRadius: '4px', width: 'fit-content', fontWeight: 'bold' },

  colFiscal: { display: 'flex', flexDirection: 'column', gap: '5px' },
  grossText: { fontSize: '14px', fontWeight: 'bold' },
  takeText: { fontSize: '10px', color: '#39ff14' },

  actionBtn: { background: '#111', border: '1px solid #222', color: '#444', padding: '10px', borderRadius: '8px', cursor: 'pointer' }
};

export default MissionDispatcher;