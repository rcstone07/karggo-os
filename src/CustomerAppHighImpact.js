import React, { useState } from 'react';
import { 
  Scan, ShieldCheck, Zap, Star, 
  Map, PackageCheck, CreditCard, ChevronRight 
} from 'lucide-react';

const CustomerHighImpact = () => {
  return (
    <div style={styles.container}>
      {/* --- PREMIUM HEADER --- */}
      <header style={styles.header}>
        <div style={styles.brand}>
          <div style={styles.logoBox}>K</div>
          <h1 style={styles.logoText}>KARGGO</h1>
        </div>
        <div style={styles.userProfile}>
          <div style={styles.onlineDot} />
          <span style={styles.sectorText}>VENTURA_805</span>
        </div>
      </header>

      {/* --- HERO SECTION: THE "SCAN & GO" --- */}
      <section style={styles.hero}>
        <div style={styles.glassCard}>
          <div style={styles.heroContent}>
            <h2 style={styles.heroTitle}>NO_GUESSWORK_MOVING</h2>
            <p style={styles.heroSub}>Use AR Vision to scan your items for an instant, guaranteed quote.</p>
            <button style={styles.arBtn}>
              <Scan size={20} /> INITIALIZE_AR_SCAN
            </button>
          </div>
        </div>
      </section>

      {/* --- BENTO GRID: WHY WE'RE BETTER --- */}
      <div style={styles.bentoGrid}>
        <div style={{...styles.bentoItem, gridArea: 'a', background: '#39ff14', color: '#000'}}>
          <Zap size={24} />
          <h3>TITAN_SPEED</h3>
          <p>Avg. Pickup: 24 Mins</p>
        </div>
        
        <div style={{...styles.bentoItem, gridArea: 'b'}}>
          <ShieldCheck size={24} color="#39ff14" />
          <h3>INSURED_$10K</h3>
          <p>Full cargo protection included on every mission.</p>
        </div>

        <div style={{...styles.bentoItem, gridArea: 'c'}}>
          <div style={styles.ratingRow}>
            <Star size={14} fill="#39ff14" color="#39ff14" />
            <span style={{fontSize: '18px', fontWeight: 'bold'}}>4.9</span>
          </div>
          <p>Local Mover Rating</p>
        </div>
      </div>

      {/* --- QUICK BOOKING BAR --- */}
      <div style={styles.bookingBar}>
        <div style={styles.inputField}>
          <Map size={18} color="#444" />
          <input placeholder="Where to?" style={styles.invisibleInput} />
        </div>
        <button style={styles.goBtn}><ChevronRight /></button>
      </div>
    </div>
  );
};

const styles = {
  container: { backgroundColor: '#000', minHeight: '100vh', color: '#fff', fontFamily: 'Inter, sans-serif', padding: '20px' },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '40px', marginBottom: '30px' },
  brand: { display: 'flex', alignItems: 'center', gap: '12px' },
  logoBox: { width: '32px', height: '32px', background: '#39ff14', color: '#000', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '900', borderRadius: '8px' },
  logoText: { fontSize: '18px', letterSpacing: '2px', margin: 0 },
  userProfile: { display: 'flex', alignItems: 'center', gap: '8px', background: '#0a0a0a', padding: '6px 12px', borderRadius: '20px', border: '1px solid #111' },
  onlineDot: { width: '6px', height: '6px', background: '#39ff14', borderRadius: '50%', boxShadow: '0 0 8px #39ff14' },
  sectorText: { fontSize: '10px', color: '#666' },

  hero: { marginBottom: '20px' },
  glassCard: { 
    background: 'linear-gradient(135deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.01) 100%)',
    backdropFilter: 'blur(10px)',
    border: '1px solid rgba(255,255,255,0.1)',
    borderRadius: '32px',
    padding: '40px 20px',
    textAlign: 'center'
  },
  heroTitle: { fontSize: '24px', fontWeight: '800', marginBottom: '10px' },
  heroSub: { fontSize: '13px', color: '#888', marginBottom: '25px', lineHeight: '1.5' },
  arBtn: { background: '#fff', color: '#000', border: 'none', padding: '15px 30px', borderRadius: '14px', fontWeight: 'bold', display: 'inline-flex', alignItems: 'center', gap: '10px', cursor: 'pointer' },

  bentoGrid: { display: 'grid', gridTemplateAreas: '"a b" "a c"', gap: '15px', marginBottom: '30px' },
  bentoItem: { background: '#0a0a0a', border: '1px solid #111', borderRadius: '24px', padding: '20px', display: 'flex', flexDirection: 'column', gap: '12px' },
  ratingRow: { display: 'flex', alignItems: 'center', gap: '5px' },

  bookingBar: { position: 'fixed', bottom: '30px', left: '20px', right: '20px', background: '#111', height: '70px', borderRadius: '20px', display: 'flex', alignItems: 'center', padding: '0 10px 0 20px', gap: '15px', border: '1px solid #222' },
  inputField: { flex: 1, display: 'flex', alignItems: 'center', gap: '12px' },
  invisibleInput: { background: 'transparent', border: 'none', color: '#fff', outline: 'none', fontSize: '16px', width: '100%' },
  goBtn: { width: '50px', height: '50px', background: '#39ff14', borderRadius: '15px', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }
};

export default CustomerHighImpact;