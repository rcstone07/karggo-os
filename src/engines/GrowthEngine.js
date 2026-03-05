/**
 * 🚀 GROWTH_ENGINE_v1.0 [KARGGO_VIRAL_LOOP]
 * Location: src/engines/
 * Purpose: Manage Referral Credits and Promo Codes for the 805 Launch.
 */

const GROWTH_CONFIG = {
  REFERRAL_REWARD_USD: 20.00,
  RECRUITER_BONUS_PCT: 0.02, // +2% payout for Titans who recruit others
  MAX_CREDIT_PER_MISSION: 50.00
};

/**
 * @param {string} promoCode - The code entered by the user
 * @param {number} currentGross - Original mission price
 */
export const applyGrowthIncentive = (promoCode, currentGross) => {
  // 1. Verify Code (Mock DB Check)
  const isValid = promoCode.startsWith('KARGGO805');
  
  if (!isValid) return { success: false, discount: 0 };

  // 2. Calculate Discount
  const discount = Math.min(GROWTH_CONFIG.REFERRAL_REWARD_USD, currentGross * 0.5);
  
  return {
    success: true,
    newGross: currentGross - discount,
    appliedDiscount: discount,
    promoType: 'NEIGHBOR_REFERRAL'
  };
};

/**
 * 🏛️ FOUNDER NOTE:
 * This hooks into your RevenueController. 
 * The discount is usually taken out of the "Mover Pool" or your "Platform Fee" 
 * depending on how aggressive you want to be with marketing spend.
 */