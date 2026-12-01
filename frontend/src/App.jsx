import { useState, useEffect } from "react";
import axios from "axios";
import "./App.css";

const API = "https://employee-management-system-62mv.onrender.com";

const initialForm = {
  name: "",
  email: "",
  phone: "",
  department: "",
  role: "",
  salary: ""
}

function App () {
  const [employees, setEmployees] = useState([]);
  const [form, setForm] = useState(initialForm);
  const [search, setSearch] = useState("");
  const [editId, setEditId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    window.scrollTo(0, 0);
    fetchEmployees();
  }, []);

  const fetchEmployees = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await axios.get(`${API}/employees`);

      setEmployees(response.data);
    } catch (error) {
      console.log("Fetch Error:", error);
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value});
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (form.phone.length !== 10) {
      setError("Phone number must contain exactly 10 digits.");
      return;
    }

    if (Number(form.salary) <= 0) {
      setError("Salary must be greater than 0.");
      return;
    }

    try {
      setError("");
      setSuccess("");

      const employeeData = {
        ...form,
        salary: Number(form.salary)
      };

      if (editId) {
        await axios.put(`${API}/${editId}`, employeeData);
        setSuccess("Employee updated successfully!");
      } else {
        await axios.post(API, employeeData);
        setSuccess("Employee added successfully!");
      }

      setForm(initialForm);
      setEditId(null);
      await fetchEmployees();
    } catch (error) {
      setError("Unable to save employee. Please try again.")
    }
  };

  const handleEdit = (employee) => {
    setForm({
      name: employee.name,
      email: employee.email,
      phone: employee.phone,
      department: employee.department,
      role: employee.role,
      salary: employee.salary
    });

    setEditId(employee._id);
    window.scrollTo({top: 0, behavior: "smooth"});
  }

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this employee?")) {
      try {
        setError("");
        setSuccess("");

        await axios.delete(`${API}/${id}`);

        setSuccess("Employee deleted successfully!");

        await fetchEmployees();
      } catch (error) {
        setError("Unable to delete employee. Please try again.")
      }
    }
  };

  const cancelEdit = () => {
    setForm(initialForm);
    setEditId(null);
  }

  const filteredEmployees = employees.filter((employee) =>
    `${employee.name} ${employee.email} ${employee.role}`
    .toLowerCase()
    .includes(search.toLowerCase())
  );

  const departments = new Set(
    employees.map((employee) => employee.department)
  ).size;

  return (
    <div className="app-layout">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">E</div>
          <span>EmployEase</span>
        </div>

        <p className="menu-label">MENU</p>

        <a href="#dashboard" className="nav-link active">
          <span>▦</span> Dashboard
        </a>

        <a href="#employees" className="nav-link">
          <span>♙</span> Employees
        </a>

        <a href="#add-employee" className="nav-link">
          <span>+</span> Add Employee
        </a>

        <div className="sidebar-bottom">
          <div className="profile-avatar">RP</div>
          <div>
            <strong>Admin</strong>
            <small>Administrator</small>
          </div>
        </div>
      </aside>

      <main className="main-contemt" id="dashboard">

        <header className="topbar">
          <div>
            <p className="welcome-text">Welcome back!</p>
            <h1>Employee Dashboard</h1>
          </div>
          <div className="date-label">Management Portal</div>
        </header>

        <section className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon purple">♙</div>
            <p>Total Employees</p>
            <h2>{employees.length}</h2>
            <small>Registered employees</small>
          </div>

          <div className="stat-card">
            <div className="stat-icon blue">▦</div>
            <p>Departments</p>
            <h2>{departments}</h2>
            <small>Active departments</small>
          </div>

          <div className="stat-card">
            <div className="stat-icon green">✓</div>
            <p>Employee Records</p>
            <h2>{employees.length}</h2>
            <small>Available in database</small>
          </div>
        </section>

        <section className="content-card" id="add-employee">
          <div className="section-heading">
            <div>
              <h2>{editId ? "Update Employee" : "Add Employee"}</h2>
              <p>Enter employee information below</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="employee-form">
            <div className="form-group">
              <label>Full Name</label>
              <input name="name" placeholder="Enter full name" value={form.name} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>Email Address</label>
              <input name="email" placeholder="Enter email" value={form.email} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>Phone Number</label>
              <input name="phone" type="tel" placeholder="Enter phone number" value={form.phone} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>Department</label>
              <select name="department" value={form.department} onChange={handleChange} required >
                <option value="">Select department</option>
                <option value="IT">IT</option>
                <option value="HR">HR</option>
                <option value="Finance">Finance</option>
                <option value="Marketing">Marketing</option>
                <option value="Sales">Sales</option>
              </select>
            </div>
            <div className="form-group">
              <label>Job Role</label>
              <input name="role" placeholder="Enter job role" value={form.role} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>Monthly Salary (₹)</label>
              <input name="salary" type="number" min="1" placeholder="Enter salary" value={form.salary} onChange={handleChange} required />
            </div>

            <div className="form-actions">
              <button type="submit" className="primary-btn">
                {editId ? "Update Employee" : "+ Add Employee"}
              </button>

              {editId && (
                <button type="button" className="cancel-btn" onClick={cancelEdit}>
                  Cancel
                </button>
              )}
            </div>
          </form>
        </section>

        <section className="content-card" id="employees">
          <div className="section-heading employee-heading">
            <div>
              <h2>Employee Directory</h2>
              <p>Manage all registered employees</p>
            </div>

            <input className="search-input" placeholder="Search employees..." value={search} onChange={(e) => setSearch(e.target.value)} />
          </div>

          {success && <p className="success-message">{success}</p>}

          <div className="table-wrapper">

            {loading && <p>Loading employees...</p>}

            {error && <p className="error-message">{error}</p>}
            <table>
              <thead>
                <tr>
                  <th>EMPLOYEE</th>
                  <th>DEPARTMENT</th>
                  <th>JOB ROLE</th>
                  <th>SALARY</th>
                  <th>ACTIONS</th>
                </tr>
              </thead>

              <tbody>
                {filteredEmployees.map((employee) => (
                  <tr key={employee._id}>
                    <td>
                      <strong>{employee.name}</strong>
                      <small className="email-text">{employee.email}</small>
                    </td>
                    <td>
                      <span className="department-tag">{employee.department}</span>
                    </td>
                    <td>{employee.role}</td>
                    <td>₹{Number(employee.salary).toLocaleString("en-IN")}</td>
                    <td>
                      <div className="action-buttons">
                        <button className="edit-btn" onClick={() => handleEdit(employee)}>
                          Edit
                        </button>
                        <button className="delete-btn" onClick={() => handleDelete(employee._id)}>
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}

                {filteredEmployees.length === 0 && (
                  <tr>
                    <td colSpan="5" className="empty-state">
                      No employees found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <p className="table-footer">
            Showing {filteredEmployees.length} of {employees.length} employees
          </p>
        </section>

        <footer className="footer">
          Employee Management System © 2026
        </footer>
      </main>
    </div>
  );

}

export default App;