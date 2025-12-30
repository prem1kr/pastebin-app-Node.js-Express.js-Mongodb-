import { Router } from "express";
import { validatePaste } from "../middleware/validatePaste.js";
import { createPaste, getPaste } from "../controllers/pasteController.js";

const router = Router();

router.post("/paste", validatePaste, createPaste);
router.get("/paste/:slug", getPaste);

export default router;
