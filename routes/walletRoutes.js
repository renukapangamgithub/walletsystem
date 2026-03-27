import express from "express";
import { getWalletBalance } from "../controllers/walletController.js";

const router = express.Router();

router.get("/balance", getWalletBalance);

export default router;