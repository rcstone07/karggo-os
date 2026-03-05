import React, { useState } from 'react';
import { 
  UserPlus, 
  FileText, 
  ShieldAlert, 
  CheckCircle2, 
  Clock, 
  ExternalLink,
  Search,
  MoreVertical,
  Mail
} from 'lucide-react';

/**
 * 🛰️ ROSTER_MANAGEMENT_v1.0
 * The "Gatekeeper" tool for Company Owners to onboard and verify their crew.
 */
const RosterManagement = () => {
  const [filter, setFilter] = useState('ALL');

  return (
    <div style={styles.container}>
      {/* --- HEADER ACTIONS --- */}
      <header style={styles.header}>
        <div>
          <h1 style={styles.title}>CREW_COMPLIANCE_CENTER</h1>
          <p style={styles.subText}>805_SECTOR // ACTIVE_FLEET_MANAGEMENT</p>
        </div>
        <button style={styles.addBtn}>
          <UserPlus size={18} /> INVITE_NEW_TITAN
        </button>
      </header>

      {/* --- QUICK STATS --- */}
      <div style={styles.statsBar}>
        <div style={styles.statItem}>
          <span style={styles.sLabel}>TOTAL_STAFF</span>
          <span style={styles.sValue}>24</span>
        </div>
        <div style={styles.statItem}>
          <span style={styles.sLabel}>PENDING_VETTING</span>
          <span style={{...styles.sValue, color: '#ffaa00'}}>03</span>
        </div>
        <div style={styles.statItem}>
          <span style={styles.sLabel}>READY_FOR_DISPATCH</span>
          <span style={{...styles.sValue, color: '#39ff14'}}>21</span>
        </div>
      </div>

      {/* --- ROSTER TABLE --- */}
      <div style={styles.tableWrapper}>
        <div style={styles.tableHeader}>
          <div style={styles.searchBox}>
            <Search size={14} color="#444" />
            <input style={styles.searchIn} placeholder="Search by name or ID..." />
          </div>
          <div style={styles.tabs}>
            {['ALL', 'DRIVERS', 'HELPERS', 'PENDING'].map(t => (
              <button 
                key={t} 
                onClick={() => setFilter(t)}
                style={filter === t ? styles.tabActive : styles.tab}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        <div style={styles.table}>
          <div style={styles.tHead}>
            <span>TITAN_NAME</span>
            <span>ROLE</span>
            <span>ID_STATUS</span>
            <span>BG_CHECK</span>
            <span>DOCS</span>
            <span>ACTION</span>
          </div>

          {/* CREW ROW 1 */}
          <div style={styles.tRow}>
            <div style={styles.tNameCell}>
              <div style={styles.avatar}>MV</div>
              <span>Marcus_Vance</span>
            </div>
            <span style={styles.roleTag}>LEAD_DRIVER</span>
            <span style={styles.statusOk}><CheckCircle2 size={12} /> VERIFIED</span>
            <span style={styles.statusOk}><CheckCircle2 size={12} /> CLEARED</span>
            <div style={styles.docGroup}>
              <FileText size={14} color="#39ff14" />
              <FileText size={14} color="#39ff14" />
            </div>
            <button style={styles.moreBtn}><MoreVertical size={16} /></button>
          </div>

          {/* CREW ROW 2 (PENDING) */}
          <div style={{...styles.tRow, background: 'rgba(255,170,0,0.02)'}}>
            <div style={styles.tNameCell}>
              <div style={{...styles.avatar, background: '#111'}}>JK</div>
              <span>Jordan_Kemp</span>
            </div>
            <span style={styles.roleTag}>HELPER</span>
            <span style={styles.statusOk}><CheckCircle2 size={12} /> VERIFIED</span>
            <span style={styles.statusPending}><Clock size={12} /> IN_PROGRESS</span>
            <div style={styles.docGroup}>
              <FileText size={14} color="#39ff14" />
              <ShieldAlert size={14} color="#ffaa00" />
            </div>
            <button style={styles.remindBtn}><Mail size={12} /> REMIND</button>
          </div>
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: { padding: '40px', background: '#000', minHeight: '100vh', color: '#fff', fontFamily: 'monospace' },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px' },
  title: { fontSize: '20px', fontWeight: '900', letterSpacing: '2px', margin: 0 },
  subText: { fontSize: '10px', color: '#444', marginTop: '5px' },
  addBtn: { background: '#39ff14', color: '#000', border: 'none', padding: '12px 25px', borderRadius: '12px', fontWeight: '900', fontSize: '12px', display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' },

  statsBar: { display: 'flex', gap: '50px', marginBottom: '40px', background: '#080808', padding: '25px', borderRadius: '20px', border: '1px solid #111' },
  statItem: { display: 'flex', flexDirection: 'column', gap: '5px' },
  sLabel: { fontSize: '8px', color: '#444' },
  sValue: { fontSize: '20px', fontWeight: '900' },

  tableWrapper: { background: '#080808', borderRadius: '24px', border: '1px solid #111', overflow: 'hidden' },
  tableHeader: { padding: '20px', borderBottom: '1px solid #111', display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  searchBox: { display: 'flex', alignItems: 'center', gap: '10px', background: '#000', padding: '10px 15px', borderRadius: '10px', border: '1px solid #222' },
  searchIn: { background: 'none', border: 'none', color: '#fff', fontSize: '11px', outline: 'none' },
  tabs: { display: 'flex', gap: '10px' },
  tab: { background: 'none', border: 'none', color: '#444', fontSize: '10px', fontWeight: 'bold', padding: '5px 10px', cursor: 'pointer' },
  tabActive: { background: '#111', border: 'none', color: '#fff', fontSize: '10px', fontWeight: 'bold', padding: '5px 15px', borderRadius: '20px' },

  table: { width: '100%' },
  tHead: { display: 'grid', gridTemplateColumns: '1.5fr 1fr 1fr 1.2fr 0.8fr 0.5fr', padding: '15px 25px', fontSize: '9px', color: '#444', borderBottom: '1px solid #111' },
  tRow: { display: 'grid', gridTemplateColumns: '1.5fr 1fr 1fr 1.2fr 0.8fr 0.5fr', padding: '20px 25px', alignItems: 'center', borderBottom: '1px solid #050505', transition: '0.2s' },
  tNameCell: { display: 'flex', alignItems: 'center', gap: '12px', fontSize: '12px', fontWeight: 'bold' },
  avatar: { width: '30px', height: '30px', borderRadius: '8px', background: '#39ff14', color: '#000', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '10px', fontWeight: '900' },
  roleTag: { fontSize: '9px', color: '#888' },
  statusOk: { display: 'flex', alignItems: 'center', gap: '6px', fontSize: '10px', color: '#39ff14', fontWeight: 'bold' },
  statusPending: { display: 'flex', alignItems: 'center', gap: '6px', fontSize: '10px', color: '#ffaa00' },
  docGroup: { display: 'flex', gap: '8px' },
  moreBtn: { background: 'none', border: 'none', color: '#444', cursor: 'pointer' },
  remindBtn: { background: 'rgba(57,255,20,0.1)', color: '#39ff14', border: '1px solid #39ff14', padding: '6px 12px', borderRadius: '8px', fontSize: '8px', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '5px' }
};

export default RosterManagement;