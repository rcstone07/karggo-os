import React from 'react';
import { 
  Truck, Shield, Zap, MapPin, 
  ChevronRight, Users, Clock, ArrowRight 
} from 'lucide-react';

/**
 * 🚀 KARGGO_805_LANDING [LAUNCH_EDITION]
 * Purpose: Conversion-focused landing page for the 805 Sector.
 */
const LandingPage = () => {
  return (
    <div style={styles.container}>
      {/* --- NAVIGATION --- */}
      <nav style={styles.nav}>
        <div style={styles.logo}>KARGGO<span style={{color: '#39ff14'}}>_805</span></div>
        <div style={styles.navLinks}>
          <button style={styles.textBtn}>SERVICES</button>
          <button style={styles.textBtn}>BECOME_A_TITAN</button>
          <button style={styles.navAction}>DOWNLOAD_APP</button>
        </div>
      </nav>

      {/* --- HERO SECTION --- */}
      <header style={styles.hero}>
        <div style={styles.heroContent}>
          <div style={styles.badge}>SECTOR_805_OFFICIALLY_LIVE</div>
          <h1 style={styles.heroTitle}>HEAVY_LIFTING.<br/>SOLVED_BY_CODE.</h1>
          <p style={styles.heroSub}>
            The elite 2-4 man crew marketplace for single items. 
            Couches, Safes, Pianos, and Appliances—moved instantly 
            across the 805 by verified Titans.
          </p>
          <div style={styles.ctaGroup}>
            <button style={styles.mainCta}>GET_A_QUOTE <Zap size={18} fill="#000" /></button>
            <button style={styles.secCta}>HOW_IT_WORKS</button>
          </div>
        </div>
        <div style={styles.heroGraphic}>
          <div style={styles.radarCircle} />
          <div style={styles.radarPulse} />
          <div style={styles.mapMarker}>
             <Truck color="#39ff14" size={40} />
          </div>
        </div>
      </header>

      {/* --- FEATURE GRID --- */}
      <section style={styles.features}>
        <FeatureCard 
          icon={<Users size={24} color="#39ff14" />}
          title="2-4 MAN SQUADS"
          desc="No customer lifting required. Every mission starts with a driver and a helper automatically."
        />
        <FeatureCard 
          icon={<Clock size={24} color="#39ff14" />}
          title="REAL-TIME RADAR"
          desc="Watch your items move with the Live Mission Timer and GPS precision."
        />
        <FeatureCard 
          icon={<Shield size={24} color="#39ff14" />}
          title="TITAN_VERIFIED"
          desc="Every mover is background checked and performance rated for the 805."
        />
      </section>

      {/* --- SECTOR OVERVIEW --- */}
      <section style={styles.sectorInfo}>
        <div style={styles.sectorBox}>
          <h2 style={styles.sectorTitle}>SCANNING_SECTOR_805</h2>
          <div style={styles.cityGrid}>
            {['VENTURA', 'OXNARD', 'CAMARILLO', 'THOUSAND_OAKS', 'OJAI'].map(city => (
              <div key={city} style={styles.cityTag}>
                <MapPin size={10} color="#39ff14" /> {city}
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer style={styles.footer}>
        <div style={styles.footerLine}>KARGGO_TECHNOLOGIES_C-CORP // 2026</div>
      </footer>
    </div>
  );
};

const FeatureCard = ({ icon, title, desc }) => (
  <div style={styles.card}>
    <div style={styles.cardIcon}>{icon}</div>
    <h3 style={styles.cardTitle}>{title}</h3>
    <p style={styles.cardDesc}>{desc}</p>
  </div>
);

const styles = {
  container: { background: '#000', color: '#fff', fontFamily: 'monospace', minHeight: '100vh', overflowX: 'hidden' },
  nav: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '30px 60px', borderBottom: '1px solid #111' },
  logo: { fontSize: '20px', fontWeight: '900', letterSpacing: '4px' },
  navLinks: { display: 'flex', gap: '30px', alignItems: 'center' },
  textBtn: { background: 'transparent', border: 'none', color: '#444', cursor: 'pointer', fontSize: '11px', fontWeight: 'bold' },
  navAction: { background: '#111', border: '1px solid #222', color: '#fff', padding: '10px 20px', borderRadius: '10px', fontSize: '11px', cursor: 'pointer' },

  hero: { display: 'flex', alignItems: 'center', padding: '100px 60px', gap: '50px' },
  heroContent: { flex: 1 },
  badge: { background: 'rgba(57,255,20,0.1)', color: '#39ff14', padding: '6px 12px', borderRadius: '5px', fontSize: '10px', width: 'fit-content', marginBottom: '30px' },
  heroTitle: { fontSize: '64px', fontWeight: '900', lineHeight: '1.1', marginBottom: '30px', letterSpacing: '-2px' },
  heroSub: { fontSize: '18px', color: '#666', lineHeight: '1.6', maxWidth: '500px', marginBottom: '40px' },
  ctaGroup: { display: 'flex', gap: '20px' },
  mainCta: { background: '#39ff14', color: '#000', padding: '20px 40px', borderRadius: '15px', border: 'none', fontWeight: '900', fontSize: '14px', display: 'flex', alignItems: 'center', gap: '15px', cursor: 'pointer' },
  secCta: { background: 'transparent', color: '#fff', border: '1px solid #222', padding: '20px 40px', borderRadius: '15px', fontWeight: '900', fontSize: '14px', cursor: 'pointer' },

  heroGraphic: { flex: 1, position: 'relative', display: 'flex', justifyContent: 'center', alignItems: 'center', height: '400px' },
  radarCircle: { position: 'absolute', width: '300px', height: '300px', border: '1px solid #111', borderRadius: '50%' },
  radarPulse: { position: 'absolute', width: '300px', height: '300px', border: '1px solid #39ff14', borderRadius: '50%', opacity: 0.2 },
  mapMarker: { position: 'relative', zIndex: 2 },

  features: { display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', padding: '100px 60px', gap: '40px', background: '#050505' },
  card: { padding: '40px', background: '#080808', border: '1px solid #111', borderRadius: '24px' },
  cardIcon: { marginBottom: '25px' },
  cardTitle: { fontSize: '16px', fontWeight: 'bold', marginBottom: '15px', color: '#fff' },
  cardDesc: { fontSize: '13px', color: '#444', lineHeight: '1.6' },

  sectorInfo: { padding: '100px 60px', textAlign: 'center' },
  sectorBox: { background: '#080808', padding: '60px', borderRadius: '40px', border: '1px solid #111' },
  sectorTitle: { fontSize: '12px', color: '#39ff14', letterSpacing: '8px', marginBottom: '40px' },
  cityGrid: { display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '30px' },
  cityTag: { display: 'flex', alignItems: 'center', gap: '10px', fontSize: '14px', color: '#666', fontWeight: 'bold' },

  footer: { padding: '60px', borderTop: '1px solid #111', textAlign: 'center' },
  footerLine: { fontSize: '10px', color: '#222', letterSpacing: '2px' }
};

export default LandingPage;