import express from "express";
import Response from "../models/Response.js";

const router = express.Router();

router.post("/airtable", async (req, res) => {
  const events = req.body?.events || [];

  for (let e of events) {
    const recordId = e.recordId;

    if (e.type === "recordDeleted") {
      await Response.findOneAndUpdate(
        { airtableRecordId: recordId },
        { deletedInAirtable: true }
      );
    }

    if (e.type === "recordUpdated") {
      await Response.findOneAndUpdate(
        { airtableRecordId: recordId },
        { updatedAt: new Date() }
      );
    }
  }

  res.json({ ok: true });
});

export default router;
