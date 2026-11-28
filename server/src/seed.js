import "dotenv/config";
import mongoose from "mongoose";
import MaintenanceReport from "./models/MaintenanceReport.js";
import EquipmentMetadata from "./models/EquipmentMetadata.js";

await mongoose.connect(process.env.MONGO_URI || "mongodb://127.0.0.1:27017/smart_campus_nosql");
await MaintenanceReport.deleteMany({});
await EquipmentMetadata.deleteMany({});
await MaintenanceReport.insertMany([
 { resource_code:"3DP-01", resource_name:"Ultimaker 3D Printer", report_date:new Date("2024-10-01T10:00:00Z"), reported_by:"Suresh Nair", assigned_to:"Technician A", issue:{type:"Nozzle Clogging",severity:"Medium",description:"Filament not extruding properly after 4 hours of continuous use",photos:["photo1.jpg","photo2.jpg"],tags:["hardware","print-quality","recurring"]}, actions_taken:[{step:1,action:"Cleaned nozzle with cold-pull",timestamp:new Date("2024-10-01T11:30:00Z")},{step:2,action:"Replaced PTFE tube",timestamp:new Date("2024-10-01T14:00:00Z")}], parts_used:[{part:"PTFE Tube 4mm",quantity:1,cost:350}],status:"In Progress",estimated_completion:new Date("2024-10-03T17:00:00Z"),downtime_hours:18 },
 { resource_code:"PC-ECE1-01", resource_name:"Workstation ECE", report_date:new Date("2024-09-20T09:00:00Z"), reported_by:"Lab Coordinator", assigned_to:"Technician B", issue:{type:"Hard Disk Failure",severity:"High",description:"System not booting, SMART status failed",tags:["storage","critical","data-recovery"]}, actions_taken:[{step:1,action:"Diagnosed with diagnostics tool",timestamp:new Date("2024-09-20T10:00:00Z")},{step:2,action:"Replaced HDD with SSD 512GB",timestamp:new Date("2024-09-22T15:00:00Z")},{step:3,action:"Reinstalled OS and drivers",timestamp:new Date("2024-09-23T11:00:00Z")}],parts_used:[{part:"Samsung 512GB SSD",quantity:1,cost:4200}],status:"Completed",actual_completion:new Date("2024-09-25T17:00:00Z"),downtime_hours:48,final_cost:4500 },
 { resource_code:"IOT-KIT-01", resource_name:"Arduino Starter Kit 01", report_date:new Date("2024-09-15T14:00:00Z"), reported_by:"Student", issue:{type:"Missing Components",severity:"Low",description:"Several jumper wires and one ultrasonic sensor missing",tags:["inventory","kit"]},status:"Completed",actions_taken:[{step:1,action:"Replaced missing items from inventory",timestamp:new Date("2024-09-16T10:00:00Z")}],downtime_hours:0 }
]);
await EquipmentMetadata.insertMany([
 {resource_code:"3DP-01",manufacturer:"Ultimaker",model:"S3",serial_number:"UM3S-2023-8841",firmware_version:"5.2.11",specifications:{build_volume:"230 x 190 x 200 mm",layer_resolution:"20-200 micron",materials:["PLA","ABS","PETG","TPU"],connectivity:["WiFi","USB","Ethernet"]},calibration_history:[{date:new Date("2024-01-15"),by:"Technician A",notes:"Bed leveling completed"},{date:new Date("2024-06-20"),by:"Technician B",notes:"Extruder calibration"}],documents:[{type:"Manual",url:"/docs/ultimaker_s3_manual.pdf"},{type:"Warranty",expiry:new Date("2026-09-20")}]},
 {resource_code:"PROJ-SH101",manufacturer:"Epson",model:"EB-2250U",serial_number:"EPS-2022-4412",specifications:{brightness:"5000 lumens",resolution:"WUXGA",connectivity:["HDMI","VGA","Wireless"]},lamp_hours:1250,last_filter_clean:new Date("2024-08-10")}
]);
console.log("Seeded sample maintenance reports and equipment metadata.");
await mongoose.disconnect();
