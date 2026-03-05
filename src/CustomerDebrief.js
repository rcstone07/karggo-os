import React, { useState } from 'react';
import { 
  CheckCircle2, Star, ShieldCheck, 
  Download, Share2, MessageSquare,
  ArrowRight, Award, Zap, Package
} from 'lucide-react';

/**
 * 🏁 CUSTOMER_DEBRIEF
 * Purpose: Final settlement, partner rating, and mission archiving.
 * Logic: Feedback is fed directly into the Marketplace Aggregator Performance Index.
 */
const CustomerDebrief = () => {
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [feedback, setFeedback] = useState('');

  const missionSummary = {
    id: 'K-90512',
    item: 'King Size Sectional',
    total: 255.00,
    partner: 'Titan_Hauling_LLC',
    lead: 'Jax Teller',
    helper: 'Chibs Telford',
    duration: '1h 12m'
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        {/* --- SUCCESS HEADER --- */}
        <div style={styles.header}>
          <div style={styles.iconCircle}>
            <CheckCircle2 size={40} color="#39ff14" />
          </div>
          <h1 style={styles.title}>MISSION_ACCOMPLISHED</h1>
          <p style={styles.subtitle}>ASSET_DELIVERED // {missionSummary.id}</p>
        </div>

        {/* --- PARTNER RECOGNITION --- */}
        <div style={styles.partnerSection}>
            <div style={styles.label}>OPERATIONAL_NODE</div>
            <div style={styles.partnerInfo}>
                <Zap size={14} color="#39ff14" />
                <span style={styles.partnerName}>{missionSummary.partner}</span>
            </div>
            <div style={styles.crewGrid}>
                <div style={styles.crewMember}>
                    <div style={styles.avatar}>JT</div>
                    <span>{missionSummary.lead} (LEAD)</span>
                </div>
                <div style={styles.crewMember}>
                    <div style={styles.avatar}>CT</div>
                    <span>{missionSummary.helper} (HELPER)</span>
                </div>
            </div>
        </div>

        {/* --- STAR RATING --- */}
        <div style={styles.ratingSection}>
          <div style={styles.label}>RATE_YOUR_TITANS</div>
          <div style={styles.starRow}>
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                onClick={() => setRating(star)}
                onMouseEnter={() => setHover(star)}
                onMouseLeave={() => setHover(0)}
                style={styles.starBtn}
              >
                <Star 
                  size={32} 
                  fill={(hover || rating) >= star ? "#39ff14" : "transparent"} 
                  color={(hover || rating) >= star ? "#39ff14" : "#222"} 
                />
              </button>
            ))}
          </div>
          <textarea 
            style={styles.feedbackInput} 
            placeholder="ADDITIONAL_COMMENTS_FOR_HQ..." 
            value={feedback}
            onChange={(e) => setFeedback(e.target.value)}
          />
        </div>

        {/* --- FINANCIAL SUMMARY --- */}
        <div style={styles.receiptBox}>
            <div style={styles.receiptRow}>
                <span style={styles.rLabel}>TOTAL_SETTLEMENT</span>
                <span style={styles.rValue}>${missionSummary.total.toFixed(2)}</span>
            </div>
            <div style={styles.receiptRow}>
                <span style={styles.rLabel}>MISSION_DURATION</span>
                <span style={styles.rValue}>{missionSummary.duration}</span>
            </div>
            <button style={styles.downloadBtn}>
                <Download size={14} /> DOWNLOAD_INVOICE
            </button>
        </div>

        {/* --- FINAL ACTION --- */}
        <button style={styles.submitBtn}>
          TRANSMIT_DEBRIEF <ArrowRight size={18} />
        </button>
      </div>
    </div>
  );
};

const styles = {
  container: { background: '#000', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '40px', fontFamily: 'monospace' },
  card: { background: '#050505', border: '1px solid #111', width: '100%', maxWidth: '500px', borderRadius: '40px', padding: '50px', textAlign: 'center' },
  
  header: { marginBottom: '40px' },
  iconCircle: { width: '80px', height: '80px', background: 'rgba(57, 255, 20, 0.05)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px', border: '1px solid rgba(57, 255, 20, 0.1)' },
  title: { fontSize: '20px', fontWeight: '900', letterSpacing: '4px', color: '#fff' },
  subtitle: { fontSize: '9px', color: '#444', letterSpacing: '1px', marginTop: '10px', fontWeight: 'bold' },

  partnerSection: { background: '#000', padding: '25px', borderRadius: '20px', border: '1px solid #111', marginBottom: '30px' },
  label: { fontSize: '9px', color: '#222', fontWeight: 'bold', letterSpacing: '2px', marginBottom: '15px', textTransform: 'uppercase' },
  partnerInfo: { display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', marginBottom: '20px' },
  partnerName: { fontSize: '12px', fontWeight: 'bold', color: '#eee' },
  crewGrid: { display: 'flex', justifyContent: 'center', gap: '30px' },
  crewMember: { display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px', fontSize: '10px', color: '#444' },
  avatar: { width: '30px', height: '30px', background: '#111', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#39ff14', border: '1px solid #222' },

  ratingSection: { marginBottom: '40px' },
  starRow: { display: 'flex', justifyContent: 'center', gap: '10px', marginBottom: '25px' },
  starBtn: { background: 'none', border: 'none', cursor: 'pointer', transition: '0.2s transform' },
  feedbackInput: { width: '100%', background: '#000', border: '1px solid #111', borderRadius: '15px', padding: '20px', color: '#39ff14', fontSize: '11px', outline: 'none', height: '100px', resize: 'none', fontFamily: 'monospace' },

  receiptBox: { borderTop: '1px solid #111', paddingTop: '30px', marginBottom: '40px' },
  receiptRow: { display: 'flex', justifyContent: 'space-between', marginBottom: '10px' },
  rLabel: { fontSize: '10px', color: '#444', fontWeight: 'bold' },
  rValue: { fontSize: '12px', color: '#fff', fontWeight: 'bold' },
  downloadBtn: { background: 'none', border: 'none', color: '#39ff14', fontSize: '9px', fontWeight: 'bold', cursor: 'pointer', marginTop: '15px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', width: '100%' },

  submitBtn: { width: '100%', background: '#39ff14', color: '#000', border: 'none', padding: '20px', borderRadius: '15px', fontWeight: '900', fontSize: '13px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '15px' }
};

export default CustomerDebrief;