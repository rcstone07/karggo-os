import React, { useState } from 'react';
import { 
  FileSearch, 
  ArrowUpRight, 
  User, 
  Truck, 
  ShieldCheck, 
  PlusCircle, 
  Download,
  Filter
} from 'lucide-react';

/**
 * 🛰️ PAYOUT_AUDIT_v1.0
 * The Founder's master ledger for verifying and adjusting all 805 distributions.
 */
const PayoutAudit = () => {
  const [selectedMission, setSelectedMission] = useState(null);

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <div>
          <h1 style={styles.title}>FINANCIAL_SETTLEMENT_LOG</h1>
          <p style={styles.sub}>805_SECTOR // ALL_COMPLETED_MISSIONS</p>
        </div>
        <div style={styles.actions}>
          <button style={styles.filterBtn}><Filter size={14} /> FILTER_BY_CITY</button>
          <button style={styles.exportBtn}><Download size={14} /> EXPORT_CSV</button>
        </div>
      </header>

      <div style={styles.tableWrapper}>
        <table style={styles.table}>
          <thead>
            <tr style={styles.tHead}>
              <th>MISSION_ID</th>
              <th>GROSS_COLLECTED</th>
              <th>KARGGO_FEE</th>
              <th>TITAN_TEAM</th>
              <th>STATUS</th>
              <th>ACTION</th>
            </tr>
          </thead>
          <tbody>
            {/* EXAMPLE COMPLETED MISSION: 3-MAN TEAM */}
            <tr style={styles.tRow}>
              <td style={styles.idCell}>#KG-805-4421</td>
              <td style={styles.bold}>$340.00</td>
              <td style={styles.feeCell}>$51.00 <span style={styles.pct}>(15%)</span></td>
              <td>
                <div style={styles.teamIcons}>
                  <Truck size={12} color="#39ff14" />
                  <User size={12} color="#39ff14" />
                  <User size={12} color="#39ff14" />
                </div>
              </td>
              <td><span style={styles.statusOk}>SETTLED</span></td>
              <td><button style={styles.viewBtn} onClick={() => setSelectedMission('4421')}>AUDIT_SPLIT</button></td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* --- DRILL DOWN MODAL (THE CONTROL PANEL) --- */}
      {selectedMission && (
        <div style={styles.overlay}>
          <div style={styles.modal}>
            <div style={styles.modalHeader}>
              <h3>AUDIT: MISSION_#KG-805-{selectedMission}</h3>
              <button onClick={() => setSelectedMission(null)} style={styles.closeBtn}>X</button>
            </div>

            <div style={styles.splitGrid}>
              {/* KARGGO C-CORP TAKE */}
              <div style={styles.splitCard}>
                <span style={styles.sLabel}>KARGGO_NET_REVENUE</span>
                <span style={styles.sValue}>$51.00</span>
                <span style={styles.sNote}>Platform Fee Applied (15%)</span>
              </div>

              {/* LEAD DRIVER */}
              <div style={{...styles.splitCard, borderLeft: '3px solid #39ff14'}}>
                <span style={styles.sLabel}>LEAD_DRIVER_PAYOUT</span>
                <span style={styles.sValue}>$144.50</span>
                <span style={styles.sNote}>Vance_M // Heavy Lift Premium</span>
              </div>

              {/* HELPERS (SCALED TO 2 HELPERS) */}
              <div style={styles.splitCard}>
                <span style={styles.sLabel}>HELPER_POOL_TOTAL</span>
                <span style={styles.sValue}>$144.50</span>
                <div style={styles.hList}>
                  <div style={styles.hRow}><span>Titan_A:</span> <span>$72.25</span></div>
                  <div style={styles.hRow}><span>Titan_B:</span> <span>$72.25</span></div>
                </div>
              </div>
            </div>

            <div style={styles.manualAdjust}>
              <h4 style={styles.adjTitle}>MANUAL_ADJUSTMENT_OVERRIDE</h4>
              <div style={styles.adjInputRow}>
                <select style={styles.select}>
                  <option>Select Recipient...</option>
                  <option>Lead Driver (Vance_M)</option>
                  <option>Helper (Titan_A)</option>
                </select>
                <div style={styles.inputWrap}>
                  <DollarSign size={14} color="#444" />
                  <input style={styles.adjIn} placeholder="0.00" />
                </div>
                <button style={styles.applyBtn}><PlusCircle size={14} /> APPLY_ADJUSTMENT</button>
              </div>
            </div>

            <div style={styles.verification}>
              <ShieldCheck size={16} color="#39ff14" />
              <span>GEO_LOCATION_VERIFIED // DROP-OFF_PHOTO_LOGGED</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const styles = {
  container: { background: '#000', padding: '40px', color: '#fff', fontFamily: 'monospace', minHeight: '100vh' },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px' },
  title: { fontSize: '20px', fontWeight: '900', letterSpacing: '2px', margin: 0 },
  sub: { fontSize: '10px', color: '#444' },
  actions: { display: 'flex', gap: '15px' },
  filterBtn: { background: '#111', border: '1px solid #222', color: '#fff', padding: '10px 20px', borderRadius: '10px', fontSize: '10px', display: 'flex', alignItems: 'center', gap: '8px' },
  exportBtn: { background: '#fff', border: 'none', color: '#000', padding: '10px 20px', borderRadius: '10px', fontSize: '10px', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '8px' },
  
  tableWrapper: { background: '#080808', border: '1px solid #111', borderRadius: '24px', overflow: 'hidden' },
  table: { width: '100%', borderCollapse: 'collapse' },
  tHead: { textAlign: 'left', fontSize: '10px', color: '#444', borderBottom: '1px solid #111', height: '50px' },
  tRow: { borderBottom: '1px solid #050505', height: '70px' },
  idCell: { paddingLeft: '25px', color: '#39ff14', fontSize: '12px' },
  bold: { fontWeight: '900', fontSize: '14px' },
  feeCell: { color: '#888' },
  pct: { fontSize: '9px', color: '#39ff14' },
  teamIcons: { display: 'flex', gap: '5px' },
  statusOk: { background: 'rgba(57,255,20,0.1)', color: '#39ff14', padding: '5px 12px', borderRadius: '20px', fontSize: '9px', fontWeight: 'bold' },
  viewBtn: { background: '#111', border: 'none', color: '#fff', padding: '8px 15px', borderRadius: '8px', fontSize: '9px', cursor: 'pointer' },

  // MODAL STYLES
  overlay: { position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.95)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 },
  modal: { width: '800px', background: '#080808', border: '1px solid #222', borderRadius: '30px', padding: '40px' },
  modalHeader: { display: 'flex', justifyContent: 'space-between', marginBottom: '30px' },
  closeBtn: { background: 'none', border: 'none', color: '#444', fontSize: '18px', cursor: 'pointer' },
  splitGrid: { display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px', marginBottom: '40px' },
  splitCard: { background: '#000', border: '1px solid #111', padding: '20px', borderRadius: '15px', display: 'flex', flexDirection: 'column', gap: '5px' },
  sLabel: { fontSize: '9px', color: '#444' },
  sValue: { fontSize: '20px', fontWeight: '900', color: '#fff' },
  sNote: { fontSize: '9px', color: '#666' },
  hList: { marginTop: '10px', borderTop: '1px solid #111', paddingTop: '10px' },
  hRow: { display: 'flex', justifyContent: 'space-between', fontSize: '10px', color: '#888', marginBottom: '5px' },

  manualAdjust: { background: '#050505', padding: '25px', borderRadius: '20px', border: '1px solid #111' },
  adjTitle: { fontSize: '11px', color: '#444', marginBottom: '20px' },
  adjInputRow: { display: 'flex', gap: '15px' },
  select: { background: '#000', border: '1px solid #222', color: '#fff', padding: '12px', borderRadius: '10px', flex: 1, fontSize: '12px' },
  inputWrap: { display: 'flex', alignItems: 'center', background: '#000', border: '1px solid #222', borderRadius: '10px', padding: '0 15px', flex: 0.5 },
  adjIn: { background: 'none', border: 'none', color: '#fff', width: '100%', padding: '12px 5px', fontSize: '14px', fontWeight: 'bold' },
  applyBtn: { background: '#39ff14', color: '#000', border: 'none', padding: '0 25px', borderRadius: '10px', fontWeight: '900', fontSize: '11px', display: 'flex', alignItems: 'center', gap: '8px' },
  verification: { display: 'flex', alignItems: 'center', gap: '10px', fontSize: '10px', color: '#444', marginTop: '30px', justifyContent: 'center' }
};

export default PayoutAudit;