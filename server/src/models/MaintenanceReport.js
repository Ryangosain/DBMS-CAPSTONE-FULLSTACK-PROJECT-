import mongoose from "mongoose";

const reportSchema = new mongoose.Schema({
  resource_code: { type: String, required: true, index: true },
  resource_name: { type: String, required: true },
  report_date: { type: Date, default: Date.now },
  reported_by: { type: String, required: true },
  assigned_to: { type: String, default: "Unassigned" },
  issue: {
    type: { type: String, required: true },
    severity: { type: String, enum: ["Low", "Medium", "High", "Critical"], default: "Low" },
    description: String, photos: [String], tags: [String]
  },
  actions_taken: [{ step: Number, action: String, timestamp: { type: Date, default: Date.now } }],
  parts_used: [{ part: String, quantity: Number, cost: Number }],
  status: { type: String, enum: ["Open", "In Progress", "Completed"], default: "Open" },
  estimated_completion: Date, actual_completion: Date,
  downtime_hours: { type: Number, default: 0 }, final_cost: Number
}, { timestamps: true, strict: false });

export default mongoose.model("MaintenanceReport", reportSchema, "maintenance_reports");
