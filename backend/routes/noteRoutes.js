const express = require('express');
const { createNote, getNotes, getNoteById,  updateNote, deleteNote } = require("../controller/noteController.js");

const router = express.Router();

// router.get("/", (req, res) => {
//     res.send("Notes route");
// });

router.post("/", createNote);
router.get("/", getNotes);
router.get("/:id", getNoteById);
router.put("/:id", updateNote);
router.delete("/:id", deleteNote)


module.exports = router;