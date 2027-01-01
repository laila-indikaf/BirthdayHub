
import { useState, useEffect } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import "./Employees.css";

function Employees() {
  const navigate = useNavigate();

  const [employees, setEmployees] = useState([]);
  const [search, setSearch] = useState("");

  const fetchEmployees = async () => {
    try {
      const response = await axios.get(
        "http://localhost:5000/api/employees"
      );

      setEmployees(response.data);
    } catch (error) {
      console.log("Error fetching employees:", error);
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  // Delete Employee
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this employee?"
    );

    if (!confirmDelete) {
      return;
    }

    try {
      await axios.delete(
        `http://localhost:5000/api/employees/delete/${id}`
      );

      alert("Employee Deleted Successfully!");
      fetchEmployees();
    } catch (error) {
      console.log(error);
      alert("Failed to delete employee!");
    }
  };

  // Search Employees
  const filteredEmployees = employees.filter((employee) => {
    const searchText = search.toLowerCase();

    return (
      employee.name?.toLowerCase().includes(searchText) ||
      employee.employeeId?.toLowerCase().includes(searchText) ||
      employee.email?.toLowerCase().includes(searchText) ||
      employee.department?.toLowerCase().includes(searchText)
    );
  });

  return (
    <div className="employees-page">

      {/* Page Header */}

      <div className="employee-header">
        <div>
          <span className="employee-label">TEAM MANAGEMENT</span>
          <h2>Employees 👥</h2>
          <p>Manage and organize all your company employees.</p>
        </div>

        <Link to="/add-employee" className="add-employee-btn">
          + Add Employee
        </Link>
      </div>

      {/* Employee Count */}

      <div className="employee-summary">
        <div className="summary-icon">👥</div>

        <div>
          <p>Total Employees</p>
          <h2>{employees.length}</h2>
        </div>
      </div>

      {/* Employee Table */}

      <div className="employee-table-card">

        <div className="table-header">
          <div>
            <h3>Employee Directory</h3>
            <p>View and manage your team members.</p>
          </div>

          <input
            type="text"
            placeholder="🔍 Search employees..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="employee-search"
          />
        </div>

        <div className="table-responsive">
          <table className="employee-table">

            <thead>
              <tr>
                <th>EMPLOYEE ID</th>
                <th>EMPLOYEE</th>
                <th>EMAIL</th>
                <th>DEPARTMENT</th>
                <th>DESIGNATION</th>
                <th>DATE OF BIRTH</th>
                <th>ACTIONS</th>
              </tr>
            </thead>

            <tbody>

              {filteredEmployees.map((employee) => (
                <tr key={employee._id}>

                  <td>
                    <span className="employee-id">
                      {employee.employeeId}
                    </span>
                  </td>

                  <td>
                    <div className="employee-name">
                      <div className="employee-avatar">
                        {employee.name?.charAt(0).toUpperCase()}
                      </div>

                      <span>{employee.name}</span>
                    </div>
                  </td>

                  <td>{employee.email}</td>

                  <td>
                    <span className="department-badge">
                      {employee.department || "-"}
                    </span>
                  </td>

                  <td>{employee.designation || "-"}</td>

                  <td>
                    {employee.dateOfBirth
                      ? new Date(employee.dateOfBirth).toLocaleDateString("en-IN")
                      : "-"}
                  </td>

                  <td>
                    <div className="action-buttons">

                      <button
                        className="edit-btn"
                        onClick={() =>
                          navigate(`/edit-employee/${employee._id}`)
                        }
                      >
                        ✏️ Edit
                      </button>

                      <button
                        className="delete-btn"
                        onClick={() => handleDelete(employee._id)}
                      >
                        🗑 Delete
                      </button>

                    </div>
                  </td>

                </tr>
              ))}

              {filteredEmployees.length === 0 && (
                <tr>
                  <td colSpan="7" className="no-employees">
                    {employees.length === 0
                      ? "👥 No employees added yet."
                      : "🔍 No matching employees found."}
                  </td>
                </tr>
              )}

            </tbody>
          </table>
        </div>

        <div className="table-footer">
          Showing {filteredEmployees.length} of {employees.length} employees
        </div>

      </div>

    </div>
  );
}

export default Employees;
