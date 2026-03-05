/**
 * ⚡ DISPATCH_REINFORCER v2.0 [KARGGO_805_CORE]
 * Feature: Customer Consent Gating & Auto-Escalation Logic
 */
export const REINFORCEMENT_REASONS = {
  HEAVY_LIFT: "Item exceeds safety weight limits for 2 Titans.",
  STRUCTURAL_LOGISTICS: "Narrow stairs/tight turns require extra spotting.",
  STAIR_SAFETY: "Multi-floor transit requires a 3rd/4th stabilizer."
};

const DispatchReinforcer = {
  requestReinforcements: async (currentMission, addCount, reasonKey) => {
    const reason = REINFORCEMENT_REASONS[reasonKey] || "Safety requirement for heavy transit.";
    
    // Calculate new financials
    const additionalCost = addCount * 75; // Flat reinforcement fee
    const newTotal = currentMission.totalPrice + additionalCost;

    return {
      ...currentMission,
      pendingReinforcement: true,
      pendingCount: addCount,
      adjustedPrice: newTotal,
      reason: reason,
      consentExpiry: Date.now() + 60000, // 60 Second Gate
    };
  }
};

export default DispatchReinforcer;