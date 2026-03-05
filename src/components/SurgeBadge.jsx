import React from 'react';
import { Zap, CloudRain, Calendar } from 'lucide-react';

const SurgeBadge = ({ multiplier, reason }) => {
  if (multiplier <= 1.0) return null;

  return (
    <div style={styles.badge}>
      <Zap size={14} fill="#39ff14" color="#39ff14" />
      <div style={styles.content}>
        <span style={styles.multiplier}>{multiplier.toFixed(1)}x SURGE_PRICING_ACTIVE</span>
        <span style={styles.reason}>
          {reason === 'WEATHER' && <CloudRain size={10} />}
          {reason === 'DEMAND' && <Zap size={10} />}
          {reason === 'CALENDAR' && <Calendar size={10} />}
          {reason}_SURCHARGE_APPLIED
        </span>
      </div>
    </div>
  );
};

const styles = {
  badge: { display: 'flex', alignItems: 'center', gap: '10px', background: 'rgba(57, 255, 20, 0.1)', border: '1px solid #39ff14', padding: '10px 15px', borderRadius: '8px', marginTop: '10px' },
  content: { display: 'flex', flexDirection: 'column' },
  multiplier: { fontSize: '11px', fontWeight: 'bold', color: '#39ff14', letterSpacing: '1px' },
  reason: { fontSize: '9px', color: '#39ff14', opacity: 0.7, display: 'flex', alignItems: 'center', gap: '5px' }
};

export default SurgeBadge;