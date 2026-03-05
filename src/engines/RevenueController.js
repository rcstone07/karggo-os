/**
 * 💰 REVENUE_CONTROLLER_v2.5 [KARGGO_FOUNDER_EDITION]
 * Location: src/engines/
 * Purpose: Absolute control over marketplace collection and Titan disbursements.
 * Standard: Enforces the 2-4 person scaling financial model.
 */

// These defaults are retrieved from your Admin Database/State
const DEFAULT_CONFIG = {
  PLATFORM_FEE_PCT: 0.15,      // Your C-Corp take
  DRIVER_BASE_PCT: 0.55,       // Lead Driver (Truck/Insurance)
  HELPER_BASE_PCT: 0.30        // First Helper
};

/**
 * @param {number} grossTotal - Total customer payment
 * @param {number} titanCount - Total people on mission (2, 3, or 4)
 * @param {object} customRates - Overrides sent from your Founder Dashboard
 */
const RevenueController = (grossTotal, titanCount, customRates = {}) => {
  // 1. USE FOUNDER OVERRIDES OR DEFAULTS
  const currentPlatformFee = customRates.platformFee || DEFAULT_CONFIG.PLATFORM_FEE_PCT;
  
  // 2. DEDUCT C-CORP REVENUE (Karggo takes its cut from Gross)
  const karggoRevenue = grossTotal * currentPlatformFee;
  const netMoverPool = grossTotal - karggoRevenue;

  let distribution = {
    karggo_c_corp_net: karggoRevenue,
    lead_driver_payout: 0,
    helper_payouts: [],
    meta: {
      active_rate: `${currentPlatformFee * 100}%`,
      titan_count: titanCount
    }
  };

  // 3. DYNAMIC SCALING (Titan Duo to Titan Quad)
  // Logic: The "Lead Driver" always gets a premium for the truck, 
  // but extra helpers split the labor pool.
  
  if (titanCount === 2) {
    distribution.lead_driver_payout = netMoverPool * 0.65;
    distribution.helper_payouts.push({ id: 'H1', amount: netMoverPool * 0.35 });
  } 
  else if (titanCount === 3) {
    distribution.lead_driver_payout = netMoverPool * 0.50;
    distribution.helper_payouts.push(
      { id: 'H1', amount: netMoverPool * 0.25 },
      { id: 'H2', amount: netMoverPool * 0.25 }
    );
  } 
  else if (titanCount === 4) {
    distribution.lead_driver_payout = netMoverPool * 0.40;
    distribution.helper_payouts.push(
      { id: 'H1', amount: netMoverPool * 0.20 },
      { id: 'H2', amount: netMoverPool * 0.20 },
      { id: 'H3', amount: netMoverPool * 0.20 }
    );
  }

  return {
    success: true,
    data: distribution,
    timestamp: new Date().toISOString()
  };
};

export default RevenueController;