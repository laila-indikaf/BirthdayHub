const express = require("express");
const router = express.Router();

const Employee = require("../models/Employee");

// Add Employee
router.post("/add", async (req, res) => {
  try {
    const employee = new Employee(req.body);

    await employee.save();

    res.status(201).json({
      message: "Employee added successfully!",
      employee
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});

// Get All Employees
router.get("/", async (req, res) => {
  try {
    const employees = await Employee.find();

    res.status(200).json(employees);

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});

// Get Employee By ID
router.get("/:id", async (req, res) => {
  try {
    const employee = await Employee.findById(req.params.id);

    if (!employee) {
      return res.status(404).json({
        message: "Employee not found"
      });
    }

    res.status(200).json(employee);

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});


// Update Employee
router.put("/update/:id", async (req, res) => {
  try {
    const employee = await Employee.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!employee) {
      return res.status(404).json({
        message: "Employee not found"
      });
    }

    res.status(200).json({
      message: "Employee updated successfully!",
      employee
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});


// Delete Employee
router.delete("/delete/:id", async (req, res) => {
  try {
    const employee = await Employee.findByIdAndDelete(
      req.params.id
    );

    if (!employee) {
      return res.status(404).json({
        message: "Employee not found"
      });
    }

    res.status(200).json({
      message: "Employee deleted successfully!"
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});


module.exports = router;