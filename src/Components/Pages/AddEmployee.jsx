
import { useState } from "react";
import axios from "axios";
import "./AddEmployee.css";
import "./EditEmployee.css";

function AddEmployee() {
  const [employee, setEmployee] = useState({
    name: "",
    employeeId: "",
    email: "",
    phone: "",
    department: "",
    designation: "",
    dateOfBirth: "",
    joiningDate: ""
  });

  const handleChange = (e) => {
    setEmployee({
      ...employee,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(
        "http://localhost:5000/api/employees/add",
        employee
      );

      alert("Employee Added Successfully!");

      console.log(response.data);

      setEmployee({
        name: "",
        employeeId: "",
        email: "",
        phone: "",
        department: "",
        designation: "",
        dateOfBirth: "",
        joiningDate: ""
      });

    } catch (error) {
      console.log(error);
      alert(error.response?.data?.message || "Something went wrong!");
    }
  };

  return (
    <div className="add-employee-page">

      {/* Header */}

      <div className="add-employee-header">
        <span className="add-employee-label">TEAM MANAGEMENT</span>
        <h2>Add New Employee 👤</h2>
        <p>Enter the employee information to add a new team member.</p>
      </div>

      {/* Form Card */}

      <div className="add-employee-card">

        <div className="form-heading">
          <div className="form-heading-icon">👥</div>
          <div>
            <h3>Employee Information</h3>
            <p>Fill in the details below</p>
          </div>
        </div>

        <form onSubmit={handleSubmit}>

          <div className="form-grid">

            <div className="form-group">
              <label>Employee Name <span>*</span></label>
              <input
                type="text"
                name="name"
                value={employee.name}
                onChange={handleChange}
                placeholder="Enter employee name"
                required
              />
            </div>

            <div className="form-group">
              <label>Employee ID <span>*</span></label>
              <input
                type="text"
                name="employeeId"
                value={employee.employeeId}
                onChange={handleChange}
                placeholder="Enter employee ID"
                required
              />
            </div>

            <div className="form-group">
              <label>Email Address <span>*</span></label>
              <input
                type="email"
                name="email"
                value={employee.email}
                onChange={handleChange}
                placeholder="Enter email address"
                required
              />
            </div>

            <div className="form-group">
              <label>Phone Number</label>
              <input
                type="tel"
                name="phone"
                value={employee.phone}
                onChange={handleChange}
                placeholder="Enter phone number"
              />
            </div>

            <div className="form-group">
              <label>Department</label>
              <input
                type="text"
                name="department"
                value={employee.department}
                onChange={handleChange}
                placeholder="Enter department"
              />
            </div>

            <div className="form-group">
              <label>Designation</label>
              <input
                type="text"
                name="designation"
                value={employee.designation}
                onChange={handleChange}
                placeholder="Enter designation"
              />
            </div>

            <div className="form-group">
              <label>Date of Birth <span>*</span></label>
              <input
                type="date"
                name="dateOfBirth"
                value={employee.dateOfBirth}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Joining Date</label>
              <input
                type="date"
                name="joiningDate"
                value={employee.joiningDate}
                onChange={handleChange}
              />
            </div>

          </div>

          <div className="form-bottom">
            <p><span>*</span> Required fields</p>

            <button type="submit" className="save-employee-btn">
              💾 Save Employee
            </button>
          </div>

        </form>

      </div>

    </div>
  );
}

export default AddEmployee;
