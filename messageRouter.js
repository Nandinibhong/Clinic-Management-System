import express from "express";
import { getAllMessage, sendMessage } from "../controllers/messageController.js";
import { isAdminAuthenticated} from "../middlewares/auth.js";
const router = express.Router();
router.post("/send", sendMessage);
router.get("/getall", isAdminAuthenticated,getAllMessage);
export default router;

