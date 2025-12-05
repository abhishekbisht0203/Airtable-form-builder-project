import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import bodyParser from "body-parser";
import connectDB from "./config/db.js";

import authRoutes from "./routes/auth.js";
import formRoutes from "./routes/forms.js";
import responseRoutes from "./routes/responses.js";
import webhookRoutes from "./routes/webhooks.js";

dotenv.config();
connectDB();

const app = express();
app.use(cors());
app.use(bodyParser.json({ limit: "10mb" }));

app.use("/auth", authRoutes);
app.use("/forms", formRoutes);
app.use("/responses", responseRoutes);
app.use("/webhooks", webhookRoutes);

app.get("/", (_req, res) => res.send("Airtable Form Builder Backend Running"));

app.listen(process.env.PORT || 4000, () => {
  console.log("Server running on port " + process.env.PORT);
});
