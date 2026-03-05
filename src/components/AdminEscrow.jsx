import React, { useState, useEffect } from 'react';
import { 
  CreditCard, DollarSign, ArrowUpRight, 
  Clock, CheckCircle, Zap, RefreshCw, 
  TrendingUp, Wallet, ShieldCheck, Landmark,
  ArrowDownLeft, BarChart2, Settings2, AlertOctagon, 
  ChevronDown, ExternalLink, ShieldAlert
} from 'lucide-react';

/**
 * 💳 ADMIN_ESCROW_DASHBOARD v4.3 [FINANCIAL_CORE]
 * Logic: Multi-tenant payout orchestration with 80/20 split control.
 * Features: Global Fee Adjustment, Manual TX Override, and Stripe Payout Pulsing.
 */
const AdminEscrow = () => {
  const [isSyncing, setIsSyncing] = useState(false);
  const [globalFee, setGlobalFee] = useState(20); 
  const [escrowLedger, setEscrowLedger] = useState([
    { id: 'TX-9021', partner: 'Titan_Hauling_LLC', amount: 450.00, platformFee: 90.00, status: 'HELD_IN_ESCROW', missionId: 'M-805-12', isManual: false, stripeStatus: 'READY' },
    { id: 'TX-9022', partner: 'Cyber_Movers_Inc', amount: 120.00, platformFee: 24.00, status: 'HELD_IN_ESCROW', missionId: 'M-805-15', isManual: false, stripeStatus: 'READY' },
    { id: 'TX-9023', partner: 'Neo_Cargo_Group', amount: 800.00, platformFee: 160.00, status: 'PROCESSING', missionId: 'M-805-09', isManual: false, stripeStatus: 'PENDING' },
    { id: 'TX-9024', partner: 'Heavy_Lift_Co', amount: 350.00, platformFee: 70.00, status: 'DISPUTED', missionId: 'M-805-22', isManual: false, stripeStatus: 'RESTRICTED' },
  ]);

  // 🎚️ CONTROL_LOGIC: Manual fee override for specific partner issues/bonuses
  const adjustFee = (id, newFeeAmt) => {
    setEscrowLedger(prev => prev.map(tx => {
      if (tx.id === id) {
        return { ...tx, platformFee: newFeeAmt, isManual: true };
      }
      return tx;
    }));
  };

  const triggerPayoutPulse = () => {
    setIsSyncing(true);
    // Simulate API call to Stripe Connect for batch payout
    setTimeout(() => {
      setEscrowLedger(prev => prev.map(tx => 
        tx.status === 'HELD_IN_ESCROW' && tx.stripeStatus === 'READY' 
        ? { ...tx, status: 'PROCESSING' } : tx
      ));
      setIsSyncing(false);
    }, 2000);
  };

  const totalKarggoRev = escrowLedger.reduce((sum, tx) => sum + tx.platformFee, 0);
  const networkVolume = escrowLedger.reduce((sum, tx) => sum + tx.amount, 0);

  return (
    <div style={styles.container}>
      {/* --- FINANCIAL HUD --- */}
      <header style={styles.headerRow}>
        <div style={styles.headerText}>
          <h2 style={styles.title}>ESCROW_VAULT_OS</h2>
          <p style={styles.subtitle}>NETWORK_REVENUE_ORCHESTRATION // SECTOR_805</p>
        </div>
        
        <div style={styles.globalControl}>
          <div style={styles.controlIcon}><Settings2 size={14} color="#39ff14" /></div>
          <div style={styles.controlInfo}>
            <span style={styles.controlLabel}>GLOBAL_TAKE_RATE</span>
            <div style={styles.inputWrapper}>
              <input 
                type="number" 
                value={globalFee} 
                onChange={(e) => setGlobalFee(e.target.value)}
                style={styles.feeInput}
              />
              <span style={{color: '#39ff14', fontWeight: 'bold'}}>%</span>
            </div>
          </div>
        </div>
      </header>

      <div style={styles.finGrid}>
        {/* NETWORK VOLUME */}
        <div style={styles.finCard}>
          <div style={styles.cardHeader}>
            <TrendingUp size={16} color="#39ff14" />
            <span style={styles.cardLabel}>TOTAL_NETWORK_VOLUME</span>
          </div>
          <div style={styles.cardValue}>${networkVolume.toLocaleString()}</div>
          <div style={styles.cardDelta}><ArrowUpRight size={12} color="#39ff14"/> +8.4% FROM_LAST_CYCLE</div>
        </div>

        {/* KARGGO REVENUE */}
        <div style={styles.finCard}>
          <div style={styles.cardHeader}>
            <Zap size={16} color="#39ff14" />
            <span style={styles.cardLabel}>KARGGO_PLATFORM_REVENUE</span>
          </div>
          <div style={{...styles.cardValue, color: '#39ff14'}}>${totalKarggoRev.toFixed(2)}</div>
          <div style={styles.cardDelta}>SPREAD_CALCULATION: {globalFee}%_FIXED</div>
        </div>

        {/* PAYOUT CONTROL */}
        <div style={styles.finCard}>
          <div style={styles.cardHeader}>
            <Landmark size={16} color="#ffaa00" />
            <span style={styles.cardLabel}>ESCROW_SETTLEMENT_QUEUE</span>
          </div>
          <div style={styles.cardValue}>${(networkVolume - totalKarggoRev).toFixed(2)}</div>
          <button 
            style={{...styles.pulseBtn, opacity: isSyncing ? 0.6 : 1}} 
            onClick={triggerPayoutPulse}
            disabled={isSyncing}
          >
            {isSyncing ? <RefreshCw className="spin" size={14} /> : <CreditCard size={14} />} 
            {isSyncing ? 'STRIKE_SYNC_IN_PROGRESS...' : 'BATCH_RELEASE_FUNDS'}
          </button>
        </div>
      </div>

      {/* --- TRANSACTION MONITOR --- */}
      <section style={styles.ledgerSection}>
        <div style={styles.ledgerHeader}>
            <div style={styles.sectionTitle}>PARTNER_PAYOUT_LEDGER</div>
            <div style={styles.disputeAlert}>
              <ShieldAlert size={14} />
              <span>OVERRIDE_AUTH_LEVEL_4_ACTIVE</span>
            </div>
        </div>
        
        <div style={styles.tableWrapper}>
          <table style={styles.table}>
            <thead>
              <tr style={styles.thRow}>
                <th style={styles.th}>TX_ID</th>
                <th style={styles.th}>ENTITY</th>
                <th style={styles.th}>TOTAL_MISSION_FEE</th>
                <th style={styles.th}>PLATFORM_REVENUE</th>
                <th style={styles.th}>PARTNER_PAYOUT</th>
                <th style={styles.th}>STRIPE_STATUS</th>
                <th style={styles.th}>VAULT_STATUS</th>
                <th style={{...styles.th, textAlign: 'right'}}>MANUAL_ADJUST</th>
              </tr>
            </thead>
            <tbody>
              {escrowLedger.map((tx) => (
                <tr key={tx.id} style={styles.tr}>
                  <td style={styles.td}>{tx.id}</td>
                  <td style={{...styles.td, color: '#eee', fontWeight: 'bold'}}>{tx.partner}</td>
                  <td style={styles.td}>${tx.amount.toFixed(2)}</td>
                  <td style={{...styles.td, color: tx.isManual ? '#ffaa00' : '#39ff14'}}>
                    ${tx.platformFee.toFixed(2)}
                    {tx.isManual && <span style={styles.manualTag}>OVERRIDE</span>}
                  </td>
                  <td style={styles.td}>${(tx.amount - tx.platformFee).toFixed(2)}</td>
                  <td style={styles.td}>
                    <div style={{...styles.stripeBadge, color: tx.stripeStatus === 'READY' ? '#39ff14' : '#ff4444'}}>
                       {tx.stripeStatus}
                    </div>
                  </td>
                  <td style={styles.td}>
                    <span style={{
                      ...styles.statusTag,
                      color: tx.status === 'SETTLED' ? '#39ff14' : tx.status === 'DISPUTED' ? '#ff4444' : '#ffaa00'
                    }}>
                      {tx.status}
                    </span>
                  </td>
                  <td style={{...styles.td, textAlign: 'right'}}>
                      <div style={styles.adjustBox}>
                        <DollarSign size={10} color="#222" />
                        <input 
                          type="number"
                          style={styles.tableInput}
                          placeholder="0.00"
                          onBlur={(e) => adjustFee(tx.id, parseFloat(e.target.value))}
                        />
                      </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <style>{`
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        .spin { animation: spin 1s linear infinite; }
        
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-thumb { background: #111; border-radius: 10px; }
      `}</style>
    </div>
  );
};

const styles = {
  container: { padding: '50px 80px', background: '#000', minHeight: '100vh', fontFamily: 'monospace' },
  headerRow: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '50px' },
  headerText: { display: 'flex', flexDirection: 'column', gap: '8px' },
  title: { fontSize: '28px', fontWeight: '900', letterSpacing: '6px', color: '#fff' },
  subtitle: { fontSize: '10px', color: '#333', fontWeight: 'bold', letterSpacing: '2px' },
  
  globalControl: { background: '#050505', padding: '15px 25px', borderRadius: '16px', border: '1px solid #111', display: 'flex', alignItems: 'center', gap: '20px' },
  controlIcon: { width: '30px', height: '30px', background: 'rgba(57, 255, 20, 0.05)', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center' },
  controlInfo: { display: 'flex', flexDirection: 'column', gap: '5px' },
  controlLabel: { fontSize: '8px', color: '#444', fontWeight: 'bold', letterSpacing: '1px' },
  inputWrapper: { display: 'flex', alignItems: 'center', gap: '5px' },
  feeInput: { background: 'transparent', border: 'none', borderBottom: '1px solid #222', color: '#39ff14', width: '45px', fontSize: '16px', fontWeight: 'bold', outline: 'none' },

  finGrid: { display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '30px', marginBottom: '60px' },
  finCard: { background: '#050505', border: '1px solid #111', padding: '40px', borderRadius: '28px', position: 'relative' },
  cardHeader: { display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '30px' },
  cardLabel: { fontSize: '10px', color: '#444', letterSpacing: '2px', fontWeight: 'bold' },
  cardValue: { fontSize: '36px', fontWeight: '900', color: '#fff' },
  cardDelta: { fontSize: '9px', color: '#222', display: 'flex', alignItems: 'center', gap: '5px', marginTop: '15px', fontWeight: 'bold' },
  
  pulseBtn: { marginTop: '30px', width: '100%', background: '#39ff14', color: '#000', border: 'none', padding: '18px', borderRadius: '14px', fontWeight: '900', fontSize: '12px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px', letterSpacing: '1px' },
  
  ledgerSection: { background: '#050505', border: '1px solid #111', borderRadius: '32px', padding: '45px' },
  ledgerHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '45px' },
  sectionTitle: { fontSize: '14px', color: '#fff', letterSpacing: '4px', fontWeight: '900' },
  disputeAlert: { display: 'flex', alignItems: 'center', gap: '10px', color: '#ffaa00', fontSize: '10px', fontWeight: 'bold', letterSpacing: '1px' },
  
  tableWrapper: { overflowX: 'auto' },
  table: { width: '100%', borderCollapse: 'collapse' },
  thRow: { borderBottom: '1px solid #111' },
  th: { textAlign: 'left', padding: '20px', fontSize: '10px', color: '#333', letterSpacing: '1px' },
  tr: { borderBottom: '1px solid #080808', transition: 'background 0.2s ease' },
  td: { padding: '30px 20px', fontSize: '13px', color: '#555' },
  
  statusTag: { fontSize: '10px', fontWeight: '900', letterSpacing: '1px' },
  stripeBadge: { fontSize: '9px', fontWeight: 'bold', border: '1px solid rgba(255,255,255,0.05)', padding: '4px 8px', borderRadius: '4px', display: 'inline-block' },
  manualTag: { fontSize: '8px', background: 'rgba(255, 170, 0, 0.1)', color: '#ffaa00', padding: '2px 8px', borderRadius: '4px', marginLeft: '10px', border: '1px solid rgba(255, 170, 0, 0.2)' },
  
  adjustBox: { display: 'flex', alignItems: 'center', background: '#000', border: '1px solid #111', borderRadius: '8px', padding: '0 10px', width: 'fit-content', marginLeft: 'auto' },
  tableInput: { background: 'transparent', border: 'none', color: '#eee', padding: '10px 5px', width: '60px', fontSize: '12px', outline: 'none' }
};

export default AdminEscrow;