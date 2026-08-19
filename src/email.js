const express = require("express");
const sgMail = require("@sendgrid/mail");
const jwt = require("jsonwebtoken");

// SENDGRID_API_KEY: SG.xxxx from the SendGrid dashboard (Mail Send scope).
sgMail.setApiKey(process.env.SENDGRID_API_KEY);
const router = express.Router();

router.post("/v1/receipts", (req, res) => {
  // JWT_SECRET signs customer session tokens; any 32+ char random string locally.
  jwt.verify(req.headers.authorization?.split(" ")[1] ?? "", process.env.JWT_SECRET);
  sgMail.send({ to: req.body.email, from: "receipts@acme.test", subject: "Your receipt", text: "Thanks!" });
  res.sendStatus(202);
});

module.exports = router;
