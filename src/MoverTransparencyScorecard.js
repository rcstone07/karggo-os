import React from 'react';
import { 
  ShieldCheck, Star, Clock, CheckCircle2, 
  MapPin, Phone, MessageSquare, Award,
  Truck, User, Info
} from 'lucide-react';

/**
 * 🛰️ MOVER_TRANSPARENCY_SCORECARD_v1.0
 * Purpose: Customer-facing trust verification for assigned Titans.
 * Rule: Displays the 2-person team (Driver + Helper) and their safety metrics.
 */
const MoverTransparencyScorecard = () => {
  // Data pulled from the Admin Asset engines
  const assignedTeam = {
    missionId: 'MSG-805-44',
    driver: {
      name: 'John W.',
      rating: 4.98,
      moves: 1242,
      punctuality: '99%',
      status: 'VERIFIED_TITAN_DRIVER'
    },
    helper: {
      name: 'Sarah C.',
      rating: 4.95,
      moves: 850,
      status: 'VERIFIED_TITAN_HELPER'
    }
  };

  const styles = {
    container: { background: '#000', minHeight: '100vh', color: '#fff', fontFamily: 'monospace', padding: '30px 20px' },
    card: { maxWidth: '450px', margin: '0 auto', background: '#080808', border: '1px solid #111', borderRadius: '30px', padding: '30px', position: 'relative', overflow: 'hidden' },
    glow: { position: 'absolute', top: '-50px', right: '-50px', width: '150px', height: '150px', background: 'rgba(57,255,20,0.05)', filter: 'blur(40px)', borderRadius: '50%' },
    
    // SECTION STYLES
    sectionLabel: { fontSize: '9px', color: '#444', letterSpacing: '2px', display: 'block', marginBottom: '15px', borderBottom: '1px solid #111', paddingBottom: '8px' },
    titanRow: { display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '25px' },
    avatar: { width: '50px', height: '50px', background: '#000', border: '1px solid #333', borderRadius: '15px', display: 'flex', alignItems: 'center', justifyContent: 'center' },
    
    // METRIC CHIPS
    chip: { background: '#111', padding: '6px 12px', borderRadius: '8px', fontSize: '10px', display: 'flex', alignItems: 'center', gap: '6px', color: '#888' },
    badge: { background: 'rgba(57,255,20,0.1)', color: '#39ff14', fontSize: '9px', padding: '4px 8px', borderRadius: '4px', fontWeight: '900' }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <div style={styles.glow} />
        
        <div style={{textAlign: 'center', marginBottom: '30px'}}>
          <div style={{display: 'inline-flex', alignItems: 'center', gap: '8px', background: '#111', padding: '8px 16px', borderRadius: '20px', border: '1px solid #222'}}>
            <ShieldCheck size={14} color="#39ff14" />
            <span style={{fontSize: '10px', fontWeight: 'bold'}}>TEAM_SECURED_805</span>
          </div>
          <h2 style={{fontSize: '18px', marginTop: '15px', letterSpacing: '2px'}}>YOUR_TITAN_TEAM</h2>
        </div>

        {/* --- DRIVER PROFILE --- */}
        <span style={styles.sectionLabel}>LEAD_DRIVER_LOGISTICS</span>
        <div style={styles.titanRow}>
          <div style={styles.avatar}><Truck size={24} color="#39ff14" /></div>
          <div style={{flex: 1}}>
            <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
              <span style={{fontWeight: 'bold', fontSize: '14px'}}>{assignedTeam.driver.name}</span>
              <span style={styles.badge}>TITAN_ELITE</span>
            </div>
            <div style={{display: 'flex', gap: '10px', marginTop: '8px'}}>
              <span style={{fontSize: '11px', color: '#39ff14', display: 'flex', alignItems: 'center', gap: '4px'}}><Star size={10} fill="#39ff14" /> {assignedTeam.driver.rating}</span>
              <span style={{fontSize: '11px', color: '#444'}}>{assignedTeam.driver.moves} MOVES</span>
            </div>
          </div>
        </div>

        {/* --- HELPER PROFILE --- */}
        <span style={styles.sectionLabel}>PROFESSIONAL_ASSIST</span>
        <div style={styles.titanRow}>
          <div style={styles.avatar}><User size={24} color="#39ff14" /></div>
          <div style={{flex: 1}}>
            <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
              <span style={{fontWeight: 'bold', fontSize: '14px'}}>{assignedTeam.helper.name}</span>
            </div>
            <div style={{display: 'flex', gap: '10px', marginTop: '8px'}}>
              <span style={{fontSize: '11px', color: '#39ff14', display: 'flex', alignItems: 'center', gap: '4px'}}><Star size={10} fill="#39ff14" /> {assignedTeam.helper.rating}</span>
              <span style={{fontSize: '11px', color: '#444'}}>{assignedTeam.helper.moves} MOVES</span>
            </div>
          </div>
        </div>

        {/* --- SAFETY & PROTOCOL VERIFICATION --- */}
        <div style={{background: '#000', border: '1px solid #111', borderRadius: '20px', padding: '20px', marginTop: '10px'}}>
          <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: '15px'}}>
            <div style={styles.chip}><Clock size={12} /> {assignedTeam.driver.punctuality} ON-TIME</div>
            <div style={styles.chip}><Award size={12} /> INSURED</div>
          </div>
          
          <div style={{display: 'flex', gap: '10px', alignItems: 'flex-start', borderTop: '1px solid #111', paddingTop: '15px'}}>
            <CheckCircle2 size={16} color="#39ff14" />
            <div>
              <span style={{fontSize: '11px', fontWeight: 'bold', display: 'block'}}>805-B_READY</span>
              <p style={{fontSize: '9px', color: '#444', marginTop: '4px', lineHeight: '1.4'}}>
                This team is authorized for unattended delivery. If you are away, they will secure the items and provide 3 high-res proof scans.
              </p>
            </div>
          </div>
        </div>

        {/* --- LIVE ACTIONS --- */}
        <div style={{display: 'flex', gap: '10px', marginTop: '30px'}}>
          <button style={{flex: 1, background: '#111', border: '1px solid #222', color: '#fff', padding: '15px', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', cursor: 'pointer'}}>
            <MessageSquare size={16} /> CHAT
          </button>
          <button style={{flex: 1, background: '#39ff14', border: 'none', color: '#000', padding: '15px', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', fontWeight: 'bold', cursor: 'pointer'}}>
            <Phone size={16} /> CALL
          </button>
        </div>
      </div>
    </div>
  );
};

export default MoverTransparencyScorecard;