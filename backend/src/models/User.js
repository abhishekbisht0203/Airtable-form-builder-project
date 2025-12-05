import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  airtableId: String,
  profile: Object,
  accessToken: String,
  refreshToken: String,
  loginTime: Date
});

export default mongoose.model("User", userSchema);
