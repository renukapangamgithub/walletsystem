import express from "express";
import { creditWallet, debitWallet } from "../controllers/adminController.js";

const router = express.Router();

router.post("/wallet/credit", creditWallet);
router.post("/wallet/debit", debitWallet);

export default router;