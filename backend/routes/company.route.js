import express from "express";

import authenticateToken from "../middleware/isAuthenticated.js";
import {
  registerCompany,
  getAllComapnies,
  getCompanyById,
  updateCompany,
} from "../controllers/company.controller.js";

const  router = express.Router();

router.route("/register").post(authenticateToken, registerCompany);
router.route("/get").get(authenticateToken, getAllComapnies);
router.route("/get/:id").get(authenticateToken, getCompanyById);
router.route("/update/:id").put(authenticateToken, updateCompany);
export default router;