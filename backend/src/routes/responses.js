import express from "express";
import auth from "../middleware/auth.js";
import User from "../models/User.js";
import Form from "../models/Form.js";
import Response from "../models/Response.js";
import { airtableClient } from "../utils/airtableClient.js";

const router = express.Router();

// Submit form
router.post("/:formId", async (req, res) => {
  const form = await Form.findById(req.params.formId);
  const user = await User.findById(form.owner);

  const answers = req.body;

  // Required field validation
  for (let q of form.questions) {
    if (q.required && !answers[q.questionKey]) {
      return res.status(400).json({ error: `${q.label} is required` });
    }
  }

  const api = airtableClient(user.accessToken);

  // Map answers -> Airtable fields
  const fields = {};
  form.questions.forEach(q => {
    fields[q.airtableFieldId] = answers[q.questionKey];
  });

  const result = await api.post(`${form.airtableBaseId}/${form.airtableTableId}`, {
    records: [{ fields }]
  });

  const airtableRecordId = result.data.records[0].id;

  const saved = await Response.create({
    formId: form._id,
    airtableRecordId,
    answers
  });

  res.json(saved);
});

// List responses
router.get("/:formId", auth, async (req, res) => {
  const data = await Response.find({ formId: req.params.formId });
  res.json(data);
});

export default router;
