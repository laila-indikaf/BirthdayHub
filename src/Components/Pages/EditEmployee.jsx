import { useState, useEffect } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";

function EditEmployee() {
  const { id } = useParams();
  const navigate = useNavigate();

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

  useEffect(() => {
    const fetchEmployee = async () => {
      try {
        const response = await axios.get(
          `http://localhost:5000/api/employees/${id}`
        );

        const data = response.data;

        setEmployee({
          ...data,
          dateOfBirth: data.dateOfBirth
            ? data.dateOfBirth.split("T")[0]
            : "",
          joiningDate: data.joiningDate
            ? data.joiningDate.split("T")[0]
            : ""
        });
      } catch (error) {
        console.log(error);
        alert("Failed to fetch employee!");
      }
    };

    fetchEmployee();
  }, [id]);

  const handleChange = (e) => {
    setEmployee({
      ...employee,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.put(
        `http://localhost:5000/api/employees/update/${id}`,
        employee
      );

      alert("Employee Updated Successfully!");
      navigate("/employees");
    } catch (error) {
      console.log(error);
      alert(error.response?.data?.message || "Update failed!");
    }
  };

  return (
    <div className="add-employee">
      <h2>Edit Employee</h2>

      <form onSubmit={handleSubmit}>
        <div>
          <label>Employee Name</label>
          <input name="name" value={employee.name} onChange={handleChange} required />
        </div>

        <div>
          <label>Employee ID</label>
          <input name="employeeId" value={employee.employeeId} onChange={handleChange} required />
        </div>

        <div>
          <label>Email</label>
          <input type="email" name="email" value={employee.email} onChange={handleChange} required />
        </div>

        <div>
          <label>Phone</label>
          <input name="phone" value={employee.phone} onChange={handleChange} />
        </div>

        <div>
          <label>Department</label>
          <input name="department" value={employee.department} onChange={handleChange} />
        </div>

        <div>
          <label>Designation</label>
          <input name="designation" value={employee.designation} onChange={handleChange} />
        </div>

        <div>
          <label>Date of Birth</label>
          <input type="date" name="dateOfBirth" value={employee.dateOfBirth} onChange={handleChange} required />
        </div>

        <div>
          <label>Joining Date</label>
          <input type="date" name="joiningDate" value={employee.joiningDate} onChange={handleChange} />
        </div>

        <button type="submit">Update Employee</button>
      </form>
    </div>
  );
}

export default EditEmployee;