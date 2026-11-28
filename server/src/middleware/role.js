const permissions = {
  Admin: ["read", "create", "update", "delete", "assign", "equipment"],
  "Lab Coordinator": ["read", "create", "update", "assign", "equipment"],
  Technician: ["read", "update"],
  Student: ["read"]
};

export function currentRole(req, res, next) {
  const role = req.header("x-user-role") || "Student";
  if (!permissions[role]) return res.status(400).json({ message: "Unknown role" });
  req.role = role;
  req.permissions = permissions[role];
  next();
}
export function allow(permission) {
  return (req, res, next) => req.permissions.includes(permission)
    ? next() : res.status(403).json({ message: `Your ${req.role} role cannot ${permission} this resource.` });
}
