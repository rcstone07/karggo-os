import React from 'react';
import MissionCompletion from './MissionCompletion'; // Assuming the file is named this

const CustomerTracker = () => {
  return (
    <div style={{ padding: '20px' }}>
      <h2 style={{ color: '#fff' }}>FIELD_OPERATIONS_TRACKER</h2>
      {/* This renders your new 805-B compliance engine */}
      <MissionCompletion missionId="KRG-990-DELTA" crewSize={3} />
    </div>
  );
};

export default CustomerTracker;