require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const Employee = require("./models/Employee");

mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("MongoDB connected"))
.catch((error) => console.log(error));

const app = express();

app.use(cors());

app.use(express.json());

app.get("/employees", async (req, res) => {
    const employees = await Employee.find();
    res.json(employees);
});

app.post("/employees", async (req, res) => {
    const newEmployee = new Employee({
        name: req.body.name,
        email: req.body.email,
        phone: req.body.phone,
        department: req.body.department,
        role: req.body.role,
        salary: req.body.salary
    });

    const savedEmployee = await newEmployee.save();

    res.status(201).json({
        message: "Employee added successfully",
        employee: savedEmployee
    });
});

app.put("/employees/:id", async (req, res) => {
    const id = req.params.id;

    const employee = await Employee.findByIdAndUpdate(
        id,
        {
           name: req.body.name,
           email: req.body.email,
           phone: req.body.phone,
           department: req.body.department,
           role: req.body.role, 
           salary: req.body.salary
        },
        {
            new: true,
            runValidators: true
        }
    );

    if(!employee) {
        return res.status(404).json({
            message: "Employee not found"
        });
    }

    res.json({
        message: "Employee added successfully",
        employee: employee
    });
});

app.delete("/employees/:id", async (req, res) => {

    const id = req.params.id;

    const employee = await Employee.findByIdAndDelete(id);

    if(!employee) {
        return res.status(404).json({
            message: "Employee not found"
        });
    }

    res.json({
        message: "Employee deleted successfully",
        employee: employee
    });
});

app.get("/", (req,res) => {
    res.send("Employee Management API is running!");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});