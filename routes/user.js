import express from "express";
import { authMiddleware } from "../middleware/auth.js";
import { checkPermission } from "../middleware/permission.js";

const router = express.Router();

router.post(
  "/users",
  authMiddleware,
  checkPermission("users", "create"),
  createUserController
);

router.get(
  "/users",
  authMiddleware,
  checkPermission("users", "view"),
  getUsersController
);

router.delete(
  "/users/:id",
  authMiddleware,
  checkPermission("users", "delete"),
  deleteUserController
);

export default router;
