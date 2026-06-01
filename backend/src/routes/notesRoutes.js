import express from "express"
import { createANote, deleteNote, getAllNotes, updateNote, getSpecificNote } from "../controllers/notesController.js";

const router = express.Router();

router.get("/", getAllNotes);

router.get("/:id", getSpecificNote);

router.post("/", createANote);

router.put("/:id", updateNote);

router.delete("/:id", deleteNote);

export default router