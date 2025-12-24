import { showhobby,deletehobby,createhobby } from "../controllers/hobbycontroller.js";
import express from "express";
const router = express.Router();
router.get("/showhobby", showhobby);
router.delete("/deletehobby/:id",deletehobby)
router.post("/createhobby",createhobby)
export default router;
