import mongoose from "mongoose";

const questionSchema = new mongoose.Schema({
  questionKey: String,
  airtableFieldId: String,
  label: String,
  type: String,
  required: Boolean,
  options: [String],
  conditionalRules: {
    logic: String,
    conditions: [
      {
        questionKey: String,
        operator: String,
        value: mongoose.Schema.Types.Mixed
      }
    ]
  }
});

const formSchema = new mongoose.Schema({
  owner: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  airtableBaseId: String,
  airtableTableId: String,
  questions: [questionSchema]
});

export default mongoose.model("Form", formSchema);
