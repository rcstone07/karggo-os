import React, { useState } from 'react';
import { 
  Users, 
  Share2, 
  TrendingUp, 
  Gift, 
  Copy, 
  CheckCircle,
  Truck,
  UserPlus
} from 'lucide-react';

/**
 * 🚀 TITAN_REFERRAL_ENGINE_v1.0 [GROWTH_CORE]
 * Purpose: Aggregation scaling for solo drivers, helpers, and moving companies.
 */
const TitanReferralEngine = () => {
  const [copied, setCopied] = useState(false);
  
  const referralStats = {
    totalReferrals: 8,
    pendingApproval: 3,
    activeEarnings: 452.50,
    referralCode: "TITAN_805_VANCE"
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(referralStats.referralCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <div style={styles.iconCircle}>
          <Users size={24} color="#000" />
        </div>
        <h2 style={styles.title}>EXPAND_THE_FLEET</h2>
        <p style={styles.subtitle}>Build the 805 network. Earn on their first 10 missions.</p>
      </header>

      {/* --- STATS OVERVIEW --- */}
      <div style={styles.statsGrid}>
        <div style={styles.statCard}>
          <span style={styles.statLabel}>REFERRAL_EARNINGS</span>
          <span style={styles.statValue}>${referralStats.activeEarnings}</span>
        </div>
        <div style={styles.statCard}>
          <span style={styles.statLabel}>ACTIVE_RECRUITS</span>
          <span style={styles.statValue}>{referralStats.totalReferrals}</span>
        </div>
      </div>

      {/* --- REFERRAL CODE SECTION --- */}
      <div style={styles.codeBox}>
        <p style={styles.codeLabel}>YOUR_UNIQUE_TITAN_ID</p>
        <div style={styles.inputGroup}>
          <div style={styles.codeDisplay}>{referralStats.referralCode}</div>
          <button style={styles.copyBtn} onClick={copyToClipboard}>
            {copied ? <CheckCircle size={16} /> : <Copy size={16} />}
          </button>
        </div>
      </div>

      {/* --- TARGET CATEGORIES --- */}
      <div style={styles.targetSection}>
        <p style={styles.targetTitle}>WHO_ARE_WE_TARGETING?</p>
        <div style={styles.targetGrid}>
          <div style={styles.targetCard}>
            <Truck size={18} color="#39ff14" />
            <p>MOVING_COs</p>
            <span>(15% BONUS)</span>
          </div>
          <div style={styles.targetCard}>
            <UserPlus size={18} color="#39ff14" />
            <p>SOLO_DRIVERS</p>
            <span>(10% BONUS)</span>
          </div>
          <div style={styles.targetCard}>
            <Users size={18} color="#39ff14" />
            <p>HELPERS</p>
            <span>($50 FLAT)</span>
          </div>
        </div>
      </div>

      <button style={styles.shareBtn}>
        <Share2 size={18} /> BROADCAST_INVITATION_LINK
      </button>

      <div style={styles.legal}>
        *Referral payouts are processed instantly after recruit completes mission verification.
      </div>
    </div>
  );
};

const styles = {
  container: { background: '#000', padding: '30px', borderRadius: '28px', border: '1px solid #111', color: '#fff', fontFamily: 'monospace', maxWidth: '400px' },
  header: { textAlign: 'center', marginBottom: '30px' },
  iconCircle: { background: '#39ff14', width: '50px', height: '50px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 15px' },
  title: { fontSize: '16px', letterSpacing: '3px', fontWeight: '900', margin: 0 },
  subtitle: { fontSize: '10px', color: '#444', marginTop: '8px' },

  statsGrid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', marginBottom: '30px' },
  statCard: { background: '#080808', border: '1px solid #111', padding: '15px', borderRadius: '15px', textAlign: 'center' },
  statLabel: { fontSize: '8px', color: '#444', display: 'block', marginBottom: '5px' },
  statValue: { fontSize: '18px', color: '#39ff14', fontWeight: '900' },

  codeBox: { background: '#0a0a0a', padding: '20px', borderRadius: '18px', marginBottom: '30px', border: '1px solid #1a1a1a' },
  codeLabel: { fontSize: '9px', color: '#666', marginBottom: '12px', textAlign: 'center' },
  inputGroup: { display: 'flex', gap: '10px' },
  codeDisplay: { flex: 1, background: '#000', border: '1px solid #222', padding: '12px', borderRadius: '8px', color: '#fff', fontSize: '14px', textAlign: 'center', fontWeight: 'bold' },
  copyBtn: { background: '#39ff14', border: 'none', borderRadius: '8px', padding: '0 15px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' },

  targetSection: { marginBottom: '30px' },
  targetTitle: { fontSize: '10px', color: '#666', marginBottom: '15px', textAlign: 'center' },
  targetGrid: { display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '10px' },
  targetCard: { background: '#050505', border: '1px solid #111', padding: '12px 5px', borderRadius: '12px', textAlign: 'center', fontSize: '8px' },

  shareBtn: { width: '100%', padding: '20px', background: '#fff', color: '#000', border: 'none', borderRadius: '18px', fontWeight: '900', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', cursor: 'pointer' },
  legal: { fontSize: '7px', color: '#222', textAlign: 'center', marginTop: '15px', lineHeight: '1.4' }
};

export default TitanReferralEngine;