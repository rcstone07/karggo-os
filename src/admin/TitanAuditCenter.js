import React, { useState } from 'react';
import { 
  ShieldCheck, FileText, UserCheck, AlertCircle, 
  ExternalLink, Check, X, Search, Filter, Fingerprint
} from 'lucide-react';

/**
 * 🛡️ TITAN_AUDIT_CENTER_v1.0 [805_SECURITY_UPLINK]
 * Purpose: Manual verification of IDs, Background Checks, and Insurance.
 * Logic: "Radar" remains locked for Titans until the 'Approved' state is triggered here.
 */
const TitanAuditCenter = () => {
  const [queue, setQueue] = useState([
    {
      id: "T-805-992",
      name: "Derrick Vance",
      type: "LEAD_DRIVER",
      submitted: "2026-03-04 14:00",
      docs: {
        id: "VERIFIED",
        insurance: "PENDING",
        background: "CLEARED",
        license: "VERIFIED"
      }
    },
    {
      id: "T-805-993",
      name: "Elite Movers LLC",
      type: "MOVING_COMPANY",
      submitted: "2026-03-04 15:30",
      docs: {
        id: "VERIFIED",
        insurance: "VERIFIED",
        background: "PROCESSING",
        license: "VERIFIED"
      }
    }
  ]);

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <div style={styles.titleGroup}>
          <Fingerprint color="#39ff14" size={24} />
          <h1 style={styles.title}>TITAN_ONBOARDING_AUDIT</h1>
        </div>
        <div style={styles.stats}>
          <span style={styles.statLabel}>PENDING_APPROVALS: {queue.length}</span>
        </div>
      </header>

      {/* --- SEARCH & FILTER --- */}
      <div style={styles.filterBar}>
        <div style={styles.searchBox}>
          <Search size={14} color="#444" />
          <input style={styles.searchInput} placeholder="SEARCH_BY_NAME_OR_ID..." />
        </div>
        <div style={styles.filterGroup}>
          <button style={styles.filterBtn}><Filter size={14} /> FILTER_BY_TYPE</button>
        </div>
      </div>

      {/* --- AUDIT LIST --- */}
      <div style={styles.auditList}>
        <div style={styles.listHeader}>
          <span>APPLICANT_INTEL</span>
          <span>DOCUMENT_STATUS</span>
          <span>SUBMISSION_TIME</span>
          <span>ACTIONS</span>
        </div>

        {queue.map((applicant) => (
          <div key={applicant.id} style={styles.row}>
            {/* Intel */}
            <div style={styles.colIntel}>
              <span style={styles.idTag}>{applicant.id}</span>
              <span style={styles.name}>{applicant.name}</span>
              <span style={styles.typeBadge}>{applicant.type}</span>
            </div>

            {/* Document Status Grid */}
            <div style={styles.colDocs}>
              {Object.entries(applicant.docs).map(([key, status]) => (
                <div key={key} style={styles.docChip}>
                  <span style={styles.docKey}>{key.toUpperCase()}</span>
                  <span style={status === 'VERIFIED' || status === 'CLEARED' ? styles.statusGreen : styles.statusAmber}>
                    {status}
                  </span>
                </div>
              ))}
            </div>

            <div style={styles.colTime}>
              <span style={styles.timeText}>{applicant.submitted}</span>
            </div>

            {/* Verification Actions */}
            <div style={styles.colActions}>
              <button style={styles.viewBtn} title="View Documents"><FileText size={16} /></button>
              <button style={styles.denyBtn} title="Reject Applicant"><X size={16} /></button>
              <button style={styles.approveBtn} title="Approve Titan"><Check size={16} /></button>
            </div>
          </div>
        ))}
      </div>

      <footer style={styles.footer}>
        KARGGO_TECHNOLOGIES_C-CORP // SECURITY_LAYER_v1.0
      </footer>
    </div>
  );
};

const styles = {
  container: { background: '#000', color: '#fff', padding: '40px', fontFamily: 'monospace', minHeight: '100vh' },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px' },
  titleGroup: { display: 'flex', alignItems: 'center', gap: '15px' },
  title: { fontSize: '18px', fontWeight: '900', letterSpacing: '3px' },
  statLabel: { color: '#39ff14', fontSize: '11px', fontWeight: 'bold' },

  filterBar: { display: 'flex', justifyContent: 'space-between', marginBottom: '20px', gap: '20px' },
  searchBox: { flex: 1, background: '#080808', border: '1px solid #111', padding: '12px 20px', borderRadius: '12px', display: 'flex', alignItems: 'center', gap: '15px' },
  searchInput: { background: 'transparent', border: 'none', color: '#fff', outline: 'none', width: '100%', fontSize: '12px' },
  filterBtn: { background: '#111', color: '#fff', border: '1px solid #222', padding: '10px 20px', borderRadius: '10px', display: 'flex', alignItems: 'center', gap: '10px', fontSize: '11px', cursor: 'pointer' },

  auditList: { background: '#050505', border: '1px solid #111', borderRadius: '24px', overflow: 'hidden' },
  listHeader: { display: 'grid', gridTemplateColumns: '1.5fr 2fr 1fr 1fr', padding: '20px', background: '#0a0a0a', borderBottom: '1px solid #111', fontSize: '10px', color: '#444' },
  row: { display: 'grid', gridTemplateColumns: '1.5fr 2fr 1fr 1fr', padding: '25px 20px', borderBottom: '1px solid #111', alignItems: 'center' },

  colIntel: { display: 'flex', flexDirection: 'column', gap: '5px' },
  idTag: { fontSize: '9px', color: '#39ff14' },
  name: { fontSize: '14px', fontWeight: 'bold' },
  typeBadge: { fontSize: '9px', color: '#666', background: '#000', padding: '2px 6px', borderRadius: '4px', width: 'fit-content' },

  colDocs: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' },
  docChip: { background: '#000', padding: '8px', borderRadius: '8px', border: '1px solid #111', display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  docKey: { fontSize: '8px', color: '#444' },
  statusGreen: { fontSize: '8px', color: '#39ff14', fontWeight: 'bold' },
  statusAmber: { fontSize: '8px', color: '#ffaa00', fontWeight: 'bold' },

  colTime: { fontSize: '11px', color: '#444' },

  colActions: { display: 'flex', gap: '10px', justifyContent: 'flex-end' },
  viewBtn: { background: '#111', color: '#fff', border: 'none', padding: '10px', borderRadius: '8px', cursor: 'pointer' },
  approveBtn: { background: 'rgba(57,255,20,0.1)', color: '#39ff14', border: '1px solid #39ff14', padding: '10px', borderRadius: '8px', cursor: 'pointer' },
  denyBtn: { background: 'rgba(255,49,49,0.1)', color: '#ff3131', border: '1px solid #ff3131', padding: '10px', borderRadius: '8px', cursor: 'pointer' },

  footer: { textAlign: 'center', padding: '40px', fontSize: '8px', color: '#222', letterSpacing: '4px' }
};

export default TitanAuditCenter;