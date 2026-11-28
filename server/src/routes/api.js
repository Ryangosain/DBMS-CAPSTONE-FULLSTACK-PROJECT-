import { Router } from "express";
import MaintenanceReport from "../models/MaintenanceReport.js";
import EquipmentMetadata from "../models/EquipmentMetadata.js";
import { allow } from "../middleware/role.js";

const router = Router();

router.get("/dashboard", async (req, res, next) => {
  try {
    const [total, open, progress, completed, downtime, severity] = await Promise.all([
      MaintenanceReport.countDocuments(), MaintenanceReport.countDocuments({ status: "Open" }),
      MaintenanceReport.countDocuments({ status: "In Progress" }), MaintenanceReport.countDocuments({ status: "Completed" }),
      MaintenanceReport.aggregate([{ $group: { _id: null, total: { $sum: "$downtime_hours" } } }]),
      MaintenanceReport.aggregate([{ $group: { _id: "$issue.severity", count: { $sum: 1 } } }, { $sort: { count: -1 } }])
    ]);
    res.json({ total, open, progress, completed, downtime: downtime[0]?.total || 0, severity });
  } catch (e) { next(e); }
});

router.get("/reports", async (req, res, next) => {
  try {
    const filter = {};
    if (req.query.status) filter.status = req.query.status;
    if (req.query.search) filter.$or = [
      { resource_code: new RegExp(req.query.search, "i") },
      { resource_name: new RegExp(req.query.search, "i") },
      { "issue.type": new RegExp(req.query.search, "i") }
    ];
    res.json(await MaintenanceReport.find(filter).sort({ report_date: -1 }).lean());
  } catch (e) { next(e); }
});

router.post("/reports", allow("create"), async (req, res, next) => {
  try {
    const report = await MaintenanceReport.create({
      ...req.body, report_date: new Date(),
      issue: { ...req.body.issue, tags: req.body.issue?.tags || [] },
      actions_taken: [], parts_used: []
    });
    res.status(201).json(report);
  } catch (e) { next(e); }
});

router.patch("/reports/:id", allow("update"), async (req, res, next) => {
  try {
    const allowed = ["status", "assigned_to", "downtime_hours", "final_cost", "estimated_completion", "actual_completion"];
    const update = {};
    for (const key of allowed) if (req.body[key] !== undefined) update[key] = req.body[key];
    if (req.body.action) {
      const report = await MaintenanceReport.findById(req.params.id);
      if (!report) return res.status(404).json({ message: "Report not found" });
      report.actions_taken.push({ step: report.actions_taken.length + 1, action: req.body.action, timestamp: new Date() });
      Object.assign(report, update);
      if (req.body.status === "Completed") report.actual_completion = new Date();
      await report.save();
      return res.json(report);
    }
    const result = await MaintenanceReport.findByIdAndUpdate(req.params.id, update, { new: true, runValidators: true });
    if (!result) return res.status(404).json({ message: "Report not found" });
    res.json(result);
  } catch (e) { next(e); }
});

router.delete("/reports/:id", allow("delete"), async (req, res, next) => {
  try {
    const result = await MaintenanceReport.findByIdAndDelete(req.params.id);
    if (!result) return res.status(404).json({ message: "Report not found" });
    res.json({ message: "Report deleted" });
  } catch (e) { next(e); }
});

router.get("/equipment", async (req, res, next) => {
  try { res.json(await EquipmentMetadata.find().sort({ resource_code: 1 }).lean()); }
  catch (e) { next(e); }
});

router.get("/analytics/resource-cost", async (req, res, next) => {
  try {
    const data = await MaintenanceReport.aggregate([
      { $group: { _id: "$resource_code", downtime: { $sum: "$downtime_hours" },
        cost: { $sum: { $ifNull: ["$final_cost", { $sum: { $map: { input: { $ifNull: ["$parts_used", []] }, as: "p", in: { $multiply: ["$$p.quantity", "$$p.cost"] } } } }] } },
        reports: { $sum: 1 } } },
      { $sort: { downtime: -1 } }
    ]);
    res.json(data);
  } catch (e) { next(e); }
});

export default router;
