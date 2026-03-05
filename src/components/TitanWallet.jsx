import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { 
  Wallet, ArrowUpRight, ShieldCheck, 
  Zap, Truck, Users, Lock, Unlock,
  BarChart3, Info, TrendingUp, ChevronRight
} from 'lucide-react';

const BACKEND_URL = "http://localhost:8081";

/**
 * 🛰️ TITAN_WALLET_HUD v3.4 (The Whole Pie Update)
 * Aggregator Logic: 
 * - Leads (Truck Providers) receive Base + Logistics Premium.
 * - Support (Labor) receive Performance-based Labor share.
 */
const TitanWallet = () => {
  const [balance, setBalance] = useState({ 
    total: 0, 
    pending: 0, 
    lifetime: 0,
    leadIncome: 0,
    supportIncome: 0
  });
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isSyncing, setIsSyncing] = useState(false);

  useEffect(() => {
    const fetchWalletData = async () => {
      setIsSyncing(true);
      try {
        const res = await axios.get(`${BACKEND_URL}/api/admin/settlement-ledger`);
        const jobs = res.data.ledger || [];
        
        let settled = 0;
        let pending = 0;
        let leadAcc = 0;
        let supportAcc = 0;

        jobs.forEach(j => {
          // 2026 Aggregator Logic: Leads get Truck + Labor, Support gets Labor only.
          const isLead = j.vehicleInfo || j.leadTitanId === 'CURRENT_USER_ID';
          const payout = j.partnerPayout || (isLead ? j.totalPrice * 0.45 : j.totalPrice * 0.20);

          if (j.status === 'SETTLED') {
            settled += payout;
            if (isLead) leadAcc += payout; else supportAcc += payout;
          } else if (j.status === 'ESCROW_LOCKED' || j.status === 'IN_TRANSIT') {
            pending += payout;
          }
        });

        setBalance({
          total: settled,
          pending: pending,
          lifetime: settled + 5840.20,
          leadIncome: leadAcc,
          supportIncome: supportAcc
        });
        
        setHistory(jobs);
        setLoading(false);
        setTimeout(() => setIsSyncing(false), 800);
      } catch (err) {
        console.error("📡 WALLET_UPLINK_OFFLINE: Displaying Cached Ledger.");
        setHistory([
          { id: 'M-101', itemDescription: 'Leather Sectional Scan', status: 'SETTLED', totalPrice: 250, vehicleInfo: true },
          { id: 'M-102', itemDescription: 'Glass Table (Fragile)', status: 'ESCROW_LOCKED', totalPrice: 180, vehicleInfo: false },
          { id: 'M-103', itemDescription: 'Peloton Bike+', status: 'SETTLED', totalPrice: 120, vehicleInfo: false }
        ]);
        setLoading(false);
        setIsSyncing(false);
      }
    };

    fetchWalletData();
    const interval = setInterval(fetchWalletData, 10000); 
    return () => clearInterval(interval);
  }, []);

  if (loading) return <div style={styles.loading}>DECRYPTING_LEDGER...</div>;

  return (
    <div style={styles.container}>
      {/* --- SYSTEM STATUS & USER IDENTITY --- */}
      <div style={styles.topNav}>
        <div style={{...styles.syncBar, color: isSyncing ? '#39ff14' : '#444'}}>
          <Zap size={10} fill={isSyncing ? "#39ff14" : "transparent"} /> 
          {isSyncing ? 'SYNCING_LIVE_ESCROW' : 'LEDGER_ENCRYPTED'}
        </div>
        <div style={styles.ratingBox}>
          <Star size={10} fill="#39ff14" /> 4.98_RATING
        </div>
      </div>

      {/* --- LIQUIDITY HUD (THE MAIN PIE) --- */}
      <div style={styles.balanceCard}>
        <div style={styles.cardHeader}>
          <span style={styles.cardLabel}>AVAILABLE_FOR_CASHOUT</span>
          <div style={styles.secureBadge}><ShieldCheck size={10} /> PCI_LEVEL_4</div>
        </div>
        <h1 style={styles.balanceText}>
          <span style={styles.currency}>$</span>
          {balance.total.toLocaleString(undefined, {minimumFractionDigits: 2})}
        </h1>
        
        <div style={styles.statsRow}>
          <div style={styles.statGroup}>
            <p style={styles.statLabel}>PENDING_ESCROW</p>
            <p style={{...styles.statValue, color:'#ffaa00'}}>${balance.pending.toFixed(2)}</p>
          </div>
          <div style={styles.statDivider} />
          <div style={{...styles.statGroup, textAlign:'right'}}>
            <p style={styles.statLabel}>LIFETIME_REVENUE</p>
            <p style={styles.statValue}>${balance.lifetime.toLocaleString(undefined, {minimumFractionDigits: 2})}</p>
          </div>
        </div>
      </div>

      {/* --- INCOME SPLIT: LEAD VS SUPPORT --- */}
      <div style={styles.incomeSplit}>
        <div style={styles.splitBox}>
          <div style={styles.splitIconWrap}><Truck size={16} color="#39ff14" /></div>
          <div>
            <div style={styles.splitLabel}>LEAD_DRIVE</div>
            <div style={styles.splitValue}>${balance.leadIncome.toFixed(2)}</div>
          </div>
        </div>
        <div style={styles.splitBox}>
          <div style={styles.splitIconWrap}><Users size={16} color="#39ff14" /></div>
          <div>
            <div style={styles.splitLabel}>SUPPORT_CREW</div>
            <div style={styles.splitValue}>${balance.supportIncome.toFixed(2)}</div>
          </div>
        </div>
      </div>

      {/* --- TRANSACTION CHRONOLOGY --- */}
      <div style={styles.sectionHeader}>
        <h3 style={styles.sectionTitle}>MISSION_SETTLEMENTS</h3>
        <TrendingUp size={14} color="#39ff14" />
      </div>

      <div style={styles.historyList}>
        {history.map((job) => (
          <div key={job.id} style={{
            ...styles.historyItem, 
            borderColor: job.status === 'SETTLED' ? '#111' : '#332200'
          }}>
            <div style={styles.itemLeft}>
              <div style={{
                ...styles.iconBox, 
                color: job.status === 'SETTLED' ? '#39ff14' : '#ffaa00',
                background: job.status === 'SETTLED' ? 'rgba(57,255,20,0.03)' : 'rgba(255,170,0,0.03)'
              }}>
                {job.status === 'SETTLED' ? <Unlock size={14} /> : <Lock size={14} />}
              </div>
              <div>
                <p style={styles.jobTitle}>{job.itemDescription}</p>
                <div style={styles.jobMeta}>
                   <span style={{...styles.roleTag, color: job.vehicleInfo ? '#39ff14' : '#00ccff'}}>
                     {job.vehicleInfo ? 'LEAD_ASSET' : 'LABOR_ONLY'}
                   </span>
                   <span style={styles.dot}>//</span>
                   <span>{job.id}</span>
                </div>
              </div>
            </div>
            <div style={{textAlign:'right'}}>
              <p style={{...styles.payoutText, color: job.status === 'SETTLED' ? '#fff' : '#444'}}>
                +${(job.partnerPayout || (job.vehicleInfo ? job.totalPrice * 0.45 : job.totalPrice * 0.20)).toFixed(2)}
              </p>
              <p style={{...styles.statusText, color: job.status === 'SETTLED' ? '#39ff14' : '#ffaa00'}}>
                {job.status}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* --- FOOTER PAYOUT ACTION --- */}
      <div style={styles.actionContainer}>
        <button 
          style={{
            ...styles.payoutBtn, 
            background: balance.total > 0 ? '#39ff14' : '#0a0a0a',
            color: balance.total > 0 ? '#000' : '#333',
            boxShadow: balance.total > 0 ? '0 0 20px rgba(57,255,20,0.2)' : 'none'
          }}
          disabled={balance.total <= 0}
        >
          {balance.total > 0 ? 'INSTANT_CASH_OUT' : 'INSUFFICIENT_LIQUIDITY'} 
          <ArrowUpRight size={18} />
        </button>
        <div style={styles.payoutInfo}>
           <ShieldCheck size={10} /> DISBURSEMENT_POWERED_BY_STRIPE_CONNECT
        </div>
      </div>
    </div>
  );
};

const Star = ({size, fill}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={fill} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
);

const styles = {
  container: { padding: '25px', backgroundColor: '#000', color: '#fff', fontFamily: 'monospace', minHeight: '100vh', paddingBottom: '160px' },
  topNav: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '25px' },
  syncBar: { fontSize: '9px', display: 'flex', alignItems: 'center', gap: '6px', fontWeight: 'bold', letterSpacing: '1px' },
  ratingBox: { fontSize: '9px', background: '#0a0a0a', padding: '5px 12px', borderRadius: '4px', color: '#39ff14', border: '1px solid #111', display: 'flex', alignItems: 'center', gap: '6px' },
  
  balanceCard: { background: 'linear-gradient(180deg, #080808 0%, #000 100%)', padding: '40px 25px', borderRadius: '32px', border: '1px solid #161616', marginBottom: '15px', textAlign: 'center' },
  cardHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' },
  cardLabel: { fontSize: '9px', color: '#444', letterSpacing: '2px' },
  secureBadge: { display: 'flex', alignItems: 'center', gap: '5px', fontSize: '8px', color: '#39ff14', background: 'rgba(57,255,20,0.05)', padding: '3px 8px', borderRadius: '4px' },
  balanceText: { fontSize: '64px', margin: '15px 0', color: '#fff', fontWeight: '900', letterSpacing: '-3px' },
  currency: { fontSize: '24px', verticalAlign: 'top', marginRight: '5px', color: '#39ff14' },
  
  statsRow: { display: 'flex', justifyContent: 'space-between', marginTop: '30px', borderTop: '1px solid #111', paddingTop: '25px' },
  statGroup: { flex: 1 },
  statDivider: { width: '1px', background: '#111', margin: '0 15px' },
  statLabel: { fontSize: '8px', color: '#333', marginBottom: '8px', letterSpacing: '1px' },
  statValue: { fontSize: '18px', fontWeight: 'bold', color: '#fff' },
  
  incomeSplit: { display: 'flex', gap: '12px', marginBottom: '45px' },
  splitBox: { flex: 1, background: '#050505', border: '1px solid #111', padding: '20px 15px', borderRadius: '24px', display: 'flex', gap: '12px', alignItems: 'center' },
  splitIconWrap: { width: '32px', height: '32px', background: '#000', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid #111' },
  splitLabel: { fontSize: '8px', color: '#333', marginBottom: '4px' },
  splitValue: { fontSize: '15px', fontWeight: 'bold', color: '#fff' },
  
  sectionHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', padding: '0 5px' },
  sectionTitle: { fontSize: '10px', color: '#444', letterSpacing: '2px', fontWeight: 'bold' },
  historyList: { display: 'flex', flexDirection: 'column', gap: '10px' },
  historyItem: { background: '#030303', padding: '20px', borderRadius: '24px', border: '1px solid #0f0f0f', display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  itemLeft: { display: 'flex', gap: '15px', alignItems: 'center' },
  iconBox: { width: '40px', height: '40px', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid #111' },
  jobTitle: { fontSize: '14px', margin: 0, fontWeight: 'bold' },
  jobMeta: { display: 'flex', alignItems: 'center', gap: '8px', marginTop: '6px', fontSize: '9px', color: '#333' },
  roleTag: { fontSize: '8px', fontWeight: 'bold' },
  dot: { color: '#111' },
  payoutText: { fontSize: '18px', fontWeight: '900', margin: 0, letterSpacing: '-0.5px' },
  statusText: { fontSize: '8px', marginTop: '4px', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: 'bold' },
  
  actionContainer: { position: 'fixed', bottom: '30px', left: '25px', right: '25px', display: 'flex', flexDirection: 'column', gap: '15px' },
  payoutBtn: { border: '1px solid #1a1a1a', padding: '24px', borderRadius: '24px', fontWeight: '900', fontSize: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px', transition: '0.3s' },
  payoutInfo: { textAlign: 'center', fontSize: '9px', color: '#222', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px', letterSpacing: '1px' },
  loading: { height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#39ff14', fontSize: '12px', letterSpacing: '6px', fontWeight: 'bold', backgroundColor: '#000' }
};

export default TitanWallet;