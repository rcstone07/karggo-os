import React, { useState } from 'react';
import { Truck, ShieldCheck, Gem, UserPlus } from 'lucide-react';

const TierSelector = ({ onSelect }) => {
  const [selected, setSelected] = useState('STANDARD');

  const tiers = [
    { id: 'STANDARD', icon: <Truck />, label: 'Standard', desc: 'Reliable truck & 1 Titan.', price: '$85' },
    { id: 'ELITE', icon: <ShieldCheck />, label: 'Elite', desc: 'Top 10% Titans. 2-person team.', price: '$115' },
    { id: 'WHITE_GLOVE', icon: <Gem />, label: 'White Glove', desc: 'Rank S Titans. Full Insurance.', price: '$160' }
  ];

  return (
    <div style={styles.container}>
      <h3 style={styles.header}>CHOOSE_MISSION_LEVEL</h3>
      <div style={styles.grid}>
        {tiers.map(t => (
          <div 
            key={t.id} 
            onClick={() => { setSelected(t.id); onSelect(t.id); }}
            style={selected === t.id ? styles.activeCard : styles.card}
          >
            <div style={styles.icon}>{t.icon}</div>
            <h4 style={styles.label}>{t.label}</h4>
            <p style={styles.desc}>{t.desc}</p>
            <div style={styles.price}>{t.price}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

const styles = {
  container: { background: '#000', padding: '20px', borderRadius: '20px' },
  header: { color: '#39ff14', fontSize: '12px', letterSpacing: '2px', marginBottom: '20px' },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px' },
  card: { background: '#0a0a0a', border: '1px solid #1a1a1a', padding: '15px', borderRadius: '15px', textAlign: 'center', cursor: 'pointer', transition: '0.3s' },
  activeCard: { background: '#0a0a0a', border: '1px solid #39ff14', padding: '15px', borderRadius: '15px', textAlign: 'center', cursor: 'pointer', boxShadow: '0 0 15px rgba(57, 255, 20, 0.2)' },
  icon: { marginBottom: '10px', color: '#666' },
  label: { margin: '0 0 5px 0', fontSize: '13px', color: '#fff' },
  desc: { fontSize: '9px', color: '#444', height: '30px' },
  price: { marginTop: '15px', fontSize: '16px', fontWeight: 'bold', color: '#39ff14' }
};

export default TierSelector;