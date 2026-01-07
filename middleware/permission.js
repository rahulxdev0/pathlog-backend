// middleware/permission.js
export const checkPermission = (module, action) => {
  return (req, res, next) => {
    const { role } = req.user;

    if (role.name === "admin") return next();

    const hasPermission = role.permissions.some(
      p => p.module === module && p.action === action
    );

    if (!hasPermission) {
      return res.status(403).json({
        message: "Permission denied"
      });
    }

    next();
  };
};
