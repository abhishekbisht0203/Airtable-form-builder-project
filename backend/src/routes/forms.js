import express from "express";
import auth from "../middleware/auth.js";
import Form from "../models/Form.js";
import User from "../models/User.js";
import { airtableClient } from "../utils/airtableClient.js";

const router = express.Router();

// Fetch Bases
router.get("/bases", auth, async (req, res) => {
  const user = await User.findById(req.user.id);
  const api = airtableClient(user.accessToken);

  const result = await api.get("meta/bases");
  res.json(result.data.bases);
});

// Fetch Tables
router.get("/tables/:baseId", auth, async (req, res) => {
  const user = await User.findById(req.user.id);
  const api = airtableClient(user.accessToken);

  const result = await api.get(`meta/bases/${req.params.baseId}/tables`);
  res.json(result.data.tables);
});

// Fetch Fields
router.get("/fields/:baseId/:tableId", auth, async (req, res) => {
  const user = await User.findById(req.user.id);
  const api = airtableClient(user.accessToken);

  const result = await api.get(`meta/bases/${req.params.baseId}/tables`);
  const table = result.data.tables.find(t => t.id === req.params.tableId);

  const supported = ["singleLineText", "multilineText", "singleSelect", "multipleSelects", "attachment"];
  const fields = table.fields.filter(f => supported.includes(f.type));

  res.json(fields);
});

// Create Form Schema
router.post("/", auth, async (req, res) => {
  const form = await Form.create({
    owner: req.user.id,
    ...req.body
  });

  res.json(form);
});

// Get form definition
router.get("/:id", auth, async (req, res) => {
  const form = await Form.findById(req.params.id);
  res.json(form);
});

export default router;
