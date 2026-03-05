/**
 * ⚙️ MISSION_CORE_ENGINE v2.0 [KARGGO_805_LAUNCH]
 * Location: src/logic/MissionController.js
 * The central logic for state transitions, 2-4 person scaling, and Founder-controlled splits.
 */

// 1. UPDATED LABOR CLASSES (Mandatory 2-Person Floor)
export const ITEM_WEIGHT_CLASSES = {
  STANDARD: { laborMultiplier: 1.0, minTitans: 2 }, // Min is now 2
  HEAVY: { laborMultiplier: 1.5, minTitans: 2 },    // e.g., Couches
  MASSIVE: { laborMultiplier: 2.0, minTitans: 3 },  // e.g., Armoires
  ELITE_HEAVY: { laborMultiplier: 2.8, minTitans: 4 } // e.g., Safes/Pianos
};

export const MISSION_STATES = {
  REQUESTED: 'REQUESTED',   // Customer scanned, awaiting 2-4 Titans
  ASSIGNED: 'ASSIGNED',     // Lead Driver + Helpers locked in
  ARRIVED: 'ARRIVED',       // Duo/Team at pickup
  LOADING: 'LOADING',       // Chain of Custody signed, timer live
  IN_TRANSIT: 'IN_TRANSIT',
  UNLOADING: 'UNLOADING',
  COMPLETED: 'COMPLETED',
  CANCELLED: 'CANCELLED'
};

/**
 * 💰 REVENUE_LOGIC v2.0
 * Replaces the old 80/20 fixed split with Founder-controlled variables.
 */
export const calculateMissionSettlement = (distanceMiles, weightClass, platformFeePct = 0.15) => {
  const baseRate = 60; // Base pickup fee for a Titan Duo
  const mileageRate = 2.5; 
  const weightData = ITEM_WEIGHT_CLASSES[weightClass] || ITEM_WEIGHT_CLASSES.STANDARD;
  
  // Calculate Titan count based on weight class
  const crewSize = weightData.minTitans;

  // Addons for extra labor (per person above the Duo)
  const extraLaborAddon = crewSize > 2 ? (crewSize - 2) * 50 : 0;

  const grossTotal = ((baseRate + (distanceMiles * mileageRate)) * weightData.laborMultiplier) + extraLaborAddon;
  
  // FOUNDER CONTROL: Karggo Share is now a variable, not a hard-coded 20%
  const karggoShare = grossTotal * platformFeePct;
  const moverPool = grossTotal - karggoShare;

  return {
    gross: Math.round(grossTotal * 100) / 100,
    karggoShare: Math.round(karggoShare * 100) / 100,
    moverPool: Math.round(moverPool * 100) / 100,
    crewSize: crewSize,
    payoutBreakdown: {
      leadDriver: Math.round((moverPool * 0.60) * 100) / 100, // 60% of pool to Driver
      helpers: Math.round((moverPool * 0.40) * 100) / 100   // 40% split among helpers
    }
  };
};

/**
 * Validates state transitions to prevent logic errors in the driver app.
 */
export const isValidTransition = (currentState, nextState) => {
  const flow = [
    MISSION_STATES.REQUESTED,
    MISSION_STATES.ASSIGNED, 
    MISSION_STATES.ARRIVED, 
    MISSION_STATES.LOADING, 
    MISSION_STATES.IN_TRANSIT, 
    MISSION_STATES.UNLOADING, 
    MISSION_STATES.COMPLETED
  ];
  
  const currentIndex = flow.indexOf(currentState);
  const nextIndex = flow.indexOf(nextState);
  
  // Ensure we can't skip the "LOADING" state (where damage sign-off happens)
  return nextIndex === currentIndex + 1;
};