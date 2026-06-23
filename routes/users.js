const express = require("express");
const router = express.Router();

router.get("/", (req, res) => {
    res.status(200).json({ message: "Get All Users" });
});

router.get("/:id", (req, res) => {
    res.status(200).json({ message: `Get User ${req.params.id}` });
});

router.post("/", (req, res) => {
    res.status(201).json({ message: "User Created" });
});

router.put("/:id", (req, res) => {
    res.status(200).json({ message: `User ${req.params.id} Updated` });
});

router.delete("/:id", (req, res) => {
    res.status(200).json({ message: `User ${req.params.id} Deleted` });
});

module.exports = router;