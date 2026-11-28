import mongoose from "mongoose";
const schema = new mongoose.Schema({
  resource_code: { type: String, required: true, unique: true },
  manufacturer: String, model: String, serial_number: String, firmware_version: String,
  specifications: mongoose.Schema.Types.Mixed,
  calibration_history: [mongoose.Schema.Types.Mixed],
  documents: [mongoose.Schema.Types.Mixed],
  lamp_hours: Number, last_filter_clean: Date
}, { timestamps: true, strict: false });
export default mongoose.model("EquipmentMetadata", schema, "equipment_metadata");
