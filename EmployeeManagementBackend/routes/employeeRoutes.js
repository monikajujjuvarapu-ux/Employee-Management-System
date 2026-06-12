const express = require("express");
const router = express.Router();
const Employee = require("../models/Employee");

/* ---------------- CREATE (ADD) ---------------- */
router.post("/", async (req, res) => {
  try {
    // 💡 Frontend name configuration fields and database schema match auto-handling
    const { name, email, dept, department, salary } = req.body;
    
    // UI input matching checking for schema keys compatibility
    const finalDept = dept || department || "";

    const newEmployee = await Employee.create({
      name,
      email,
      department: finalDept, // Database fields 'department' validation mapping
      dept: finalDept,       // Backup key checks parameter fallback
      salary
    });

    res.status(201).json(newEmployee);
  } catch (error) {
    console.error("❌ BACKEND INSERTION ERROR:", error.message);
    res.status(500).json({ message: error.message });
  }
});

/* ---------------- READ (GET ALL) ---------------- */
router.get("/", async (req, res) => {
  try {
    const employees = await Employee.find();
    res.status(200).json(employees);
  } catch (error) {
    console.error("GET ERROR:", error.message);
    res.status(500).json({ message: error.message });
  }
});

/* ---------------- UPDATE (EDIT) ---------------- */
router.put("/:id", async (req, res) => {
  try {
    const updatedEmployee = await Employee.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.status(200).json(updatedEmployee);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

/* ---------------- DELETE ---------------- */
router.delete("/:id", async (req, res) => {
  try {
    await Employee.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: "Deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;