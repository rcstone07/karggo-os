import { WORKFORCE_CATEGORIES } from './onboardingLogic';

/**
 * 🛰️ FOUNDER_PROFIT_CONTROLS
 * These values should ideally be fetched from your Admin Database.
 * You can change these anytime to adjust your $6,000/month goal.
 */
export const GLOBAL_REVENUE_SETTINGS = {
  KARGGO_COMMISSION: 0.15, // 15% - Your "Tax" on every move
  DRIVER_WEIGHT: 0.65,      // 65% of the payout goes to the Truck Owner
  HELPER_WEIGHT: 0.35,      // 35% of the payout goes to the Muscle
  MINIMUM_JOB_FEE: 45.00,   // Ensures no job is ever a loss for you
};

export const createMissionPairing = (jobData, availableTitans) => {
  const { requiresHelper, pickupLocation, totalFee } = jobData;

  // 1. Ensure job meets your minimum profit threshold
  const adjustedFee = Math.max(totalFee, GLOBAL_REVENUE_SETTINGS.MINIMUM_JOB_FEE);

  // 2. Find the best available Driver (ID or FP)
  const primaryDriver = availableTitans.find(titan => 
    (titan.category === 'ID' || titan.category === 'FP') && 
    titan.isOnline && 
    titan.currentZone === pickupLocation.zone
  );

  if (!primaryDriver) return { error: 'NO_TRUCK_AVAILABLE' };

  // 3. Find a Helper (TH) if required
  let assignedHelper = null;
  if (requiresHelper) {
    assignedHelper = availableTitans.find(titan => 
      titan.category === 'TH' && 
      titan.isOnline && 
      titan.currentZone === pickupLocation.zone &&
      titan.uid !== primaryDriver.uid
    );
  }

  // 4. Calculate Payouts based on your Current Settings
  const totalPayoutPool = adjustedFee * (1 - GLOBAL_REVENUE_SETTINGS.KARGGO_COMMISSION);
  
  let driverPayout = totalPayoutPool;
  let helperPayout = 0;

  if (assignedHelper) {
    driverPayout = totalPayoutPool * GLOBAL_REVENUE_SETTINGS.DRIVER_WEIGHT;
    helperPayout = totalPayoutPool * GLOBAL_REVENUE_SETTINGS.HELPER_WEIGHT;
  }

  return {
    missionId: `MSN-${Math.floor(100000 + Math.random() * 900000)}`,
    status: (requiresHelper && !assignedHelper) ? 'WAITING_FOR_HELPER' : 'READY',
    units: {
      lead: primaryDriver.uid,
      assist: assignedHelper ? assignedHelper.uid : null
    },
    economics: {
      totalCustomerPaid: adjustedFee,
      karggoTake: adjustedFee * GLOBAL_REVENUE_SETTINGS.KARGGO_COMMISSION,
      driverPayout: driverPayout,
      helperPayout: helperPayout
    },
    logistics: {
      pickup: jobData.pickupAddress,
      destination: jobData.dropoffAddress
    },
    timestamp: new Date().toISOString()
  };
};

export const updateGlobalMargins = (newCommission, newDriverSplit) => {
  // Logic for the Admin Panel to call when you want to raise your profits
  GLOBAL_REVENUE_SETTINGS.KARGGO_COMMISSION = newCommission;
  GLOBAL_REVENUE_SETTINGS.DRIVER_WEIGHT = newDriverSplit;
  GLOBAL_REVENUE_SETTINGS.HELPER_WEIGHT = 1 - newDriverSplit;
};