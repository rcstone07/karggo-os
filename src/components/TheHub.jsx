import React from 'react';

const TheHub = () => {
  // This will eventually pull from your API or global state
  const movers = [
    { name: 'MARCUS_V', score: 98, status: 'ACTIVE' },
    { name: 'SARAH_K', score: 92, status: 'AVAILABLE' }
  ];

  return (
    <div style={{ color: '#fff', padding: '20px' }}>
      <h2 style={{ letterSpacing: '3px' }}>MOVER_TRANSPARENCY_SCORECARD</h2>
      <div style={styles.grid}>
        {movers.map(m => (
          <div key={m.name} style={styles.card}>
            <h3>{m.name}</h3>
            <p>RELIABILITY: {m.score}%</p>
            <div style={styles.barContainer}>
                <div style={{...styles.bar, width: `${m.score}%`}} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const styles = {
    grid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' },
    card: { background: '#111', padding: '20px', borderRadius: '15px' },
    barContainer: { background: '#000', height: '10px', borderRadius: '5px' },
    bar: { background: '#39ff14', height: '100%', borderRadius: '5px' }
};

export default TheHub;