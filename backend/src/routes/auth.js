import express from "express";
import jwt from "jsonwebtoken";
import User from "../models/User.js";
import { exchangeCode } from "../utils/airtableClient.js";

const router = express.Router();

// Step 1: Redirect to Airtable login
router.get("/airtable", (req, res) => {
  const url = `https://airtable.com/oauth2/v1/authorize?client_id=${process.env.AIRTABLE_CLIENT_ID}&redirect_uri=${process.env.OAUTH_REDIRECT_URI}&response_type=code`;
  res.redirect(url);
});

// Step 2: Airtable callback
router.get("/airtable/callback", async (req, res) => {
  const { code } = req.query;

  try {
    const tokens = await exchangeCode(code);

    let user = await User.findOne({ airtableId: tokens.token.user_id });

    if (!user) {
      user = await User.create({
        airtableId: tokens.token.user_id,
        accessToken: tokens.access_token,
        refreshToken: tokens.refresh_token,
        profile: tokens.token.user,
        loginTime: new Date()
      });
    }

    const jwtToken = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.redirect(`${process.env.FRONTEND_URL}/login?token=${jwtToken}`);
  } catch (err) {
    res.status(500).json({ error: "OAuth error", details: err.message });
  }
});

export default router;
