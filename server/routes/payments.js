const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);
const express = require('express');
const router = express.Router();

/**
 * 💳 STEP 1A: CREATE_TITAN_ACCOUNT
 * Triggered when a driver finishes the TitanLaunch.js onboarding.
 */
router.post('/create-titan-account', async (req, res) => {
  try {
    const account = await stripe.accounts.create({
      type: 'express',
      country: 'US',
      capabilities: {
        card_payments: { requested: true },
        transfers: { requested: true },
      },
      business_type: 'individual',
      metadata: { titan_id: req.body.titanId }
    });

    // Generate the Onboarding Link for the Driver
    const accountLink = await stripe.accountLinks.create({
      account: account.id,
      refresh_url: 'https://karggo.app/reauth',
      return_url: 'https://karggo.app/onboarding-complete',
      type: 'account_onboarding',
    });

    res.json({ url: accountLink.url, stripeAccountId: account.id });
  } catch (err) {
    res.status(500).send({ error: err.message });
  }
});

/**
 * 💰 STEP 1B: EXECUTE_80_20_SPLIT
 * Triggered when MissionManifest.js is signed by the customer.
 */
router.post('/settle-mission', async (req, res) => {
  const { amount, titanAccountId, supportTitanId } = req.body;
  
  // Amount is in cents (e.g., $200.00 = 20000)
  const karggoTake = Math.floor(amount * 0.20); // Your 20%
  const titanShare = amount - karggoTake;      // Their 80%

  try {
    const transfer = await stripe.transfers.create({
      amount: titanShare,
      currency: 'usd',
      destination: titanAccountId,
      description: `Mission_Settlement_${req.body.missionId}`,
    });

    res.json({ success: true, transferId: transfer.id });
  } catch (err) {
    res.status(500).send({ error: err.message });
  }
});

module.exports = router;