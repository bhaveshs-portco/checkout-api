const express = require("express");
const Stripe = require("stripe");

// Requires STRIPE_SECRET_KEY (sk_live_... in prod, sk_test_... locally) and
// STRIPE_WEBHOOK_SECRET (whsec_..., from `stripe listen` in dev).
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
const router = express.Router();

router.post("/v1/checkout", async (req, res) => {
  const intent = await stripe.paymentIntents.create({
    amount: req.body.amountCents,
    currency: "usd",
  });
  res.json({ clientSecret: intent.client_secret });
});

router.post("/v1/stripe/webhook", express.raw({ type: "application/json" }), (req, res) => {
  stripe.webhooks.constructEvent(req.body, req.headers["stripe-signature"], process.env.STRIPE_WEBHOOK_SECRET);
  res.sendStatus(200);
});

module.exports = router;
