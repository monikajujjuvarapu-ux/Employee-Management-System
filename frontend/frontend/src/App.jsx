import { useEffect, useState } from "react";
import {
  getEmployees,
  addEmployee,
  deleteEmployee,
  updateEmployee
} from "./services/employeeService";

function App() {
  const [employees, setEmployees] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editId, setEditId] = useState(null);
  const [search, setSearch] = useState("");

  const [form, setForm] = useState({
    name: "",
    email: "",
    dept: "",
    salary: ""
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const data = await getEmployees();
      setEmployees(data);
    } catch (err) {
      console.log("Fetch Error:", err);
    }
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSave = async () => {
    try {
      if (editId) {
        await updateEmployee(editId, form);
      } else {
        await addEmployee(form);
      }
      
      await fetchData();
      setShowModal(false);
      setForm({ name: "", email: "", dept: "", salary: "" });
      setEditId(null);
    } catch (err) {
      console.log("Save Error:", err);
      alert("Something went wrong! Check if email is unique.");
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this employee?")) {
      try {
        await deleteEmployee(id);
        setEmployees((prev) => prev.filter((emp) => emp._id !== id));
      } catch (err) {
        console.log("Delete Error:", err);
      }
    }
  };

  const totalEmployees = employees.length;
  const totalSalary = employees.reduce((sum, e) => sum + Number(e.salary || 0), 0);
  const avgSalary = totalEmployees ? Math.round(totalSalary / totalEmployees) : 0;

  return (
    <div style={{
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
      background: "#f8fafc",
      minHeight: "100vh",
      padding: "30px",
      boxSizing: "border-box"
    }}>

      {/* NAVBAR */}
      <div style={{
        background: "#1e293b",
        color: "white",
        padding: "20px",
        fontSize: "24px",
        fontWeight: "bold",
        textAlign: "center",
        borderRadius: "12px",
        marginBottom: "30px",
        boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)"
      }}>
        Employee Management System
      </div>

      {/* STATS CARDS */}
      <div style={{ display: "flex", gap: "20px", marginBottom: "30px" }}>
        {[
          { label: "Total Employees", value: totalEmployees, color: "#3b82f6" },
          { label: "Total Salary", value: `₹${totalSalary}`, color: "#10b981" },
          { label: "Average Salary", value: `₹${avgSalary}`, color: "#8b5cf6" }
        ].map((stat, idx) => (
          <div key={idx} style={{
            background: "white",
            padding: "20px",
            borderRadius: "12px",
            flex: 1,
            boxShadow: "0 1px 3px 0 rgb(0 0 0 / 0.1)",
            borderLeft: `6px solid ${stat.color}`
          }}>
            <h3 style={{ margin: 0, color: "#64748b", fontSize: "16px" }}>{stat.label}</h3>
            <h2 style={{ margin: "10px 0 0 0", color: "#1e293b" }}>{stat.value}</h2>
          </div>
        ))}
      </div>

      {/* ACTIONS BAR */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
        <button
          onClick={() => {
            setForm({ name: "", email: "", dept: "", salary: "" });
            setEditId(null);
            setShowModal(true);
          }}
          style={{
            background: "#2563eb",
            color: "white",
            padding: "12px 24px",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
            fontWeight: "bold",
            transition: "0.3s"
          }}
        >
          + Add Employee
        </button>

        <input
          placeholder="Search by name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            padding: "12px",
            width: "300px",
            borderRadius: "8px",
            border: "1px solid #cbd5e1",
            outline: "none"
          }}
        />
      </div>

      {/* TABLE */}
      <div style={{ overflowX: "auto", background: "white", borderRadius: "12px", boxShadow: "0 1px 3px 0 rgb(0 0 0 / 0.1)" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left" }}>
          <thead>
            <tr style={{ background: "#f1f5f9", color: "#475569" }}>
              <th style={{ padding: "15px" }}>Name</th>
              <th style={{ padding: "15px" }}>Email</th>
              <th style={{ padding: "15px" }}>Department</th>
              <th style={{ padding: "15px" }}>Salary</th>
              <th style={{ padding: "15px", textAlign: "center" }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {employees.length === 0 ? (
              <tr>
                <td colSpan="5" style={{ padding: "20px", textAlign: "center", color: "#64748b" }}>No records found.</td>
              </tr>
            ) : (
              employees
                .filter(emp => emp.name?.toLowerCase().includes(search.toLowerCase()))
                .map((emp) => (
                  <tr key={emp._id} style={{ borderTop: "1px solid #f1f5f9" }}>
                    <td style={{ padding: "15px", fontWeight: "500" }}>{emp.name}</td>
                    <td style={{ padding: "15px", color: "#64748b" }}>{emp.email}</td>
                    <td style={{ padding: "15px" }}>
                      <span style={{ background: "#e0f2fe", color: "#0369a1", padding: "4px 10px", borderRadius: "20px", fontSize: "13px" }}>
                        {emp.dept}
                      </span>
                    </td>
                    <td style={{ padding: "15px" }}>₹{emp.salary}</td>
                    <td style={{ padding: "15px", textAlign: "center" }}>
                      <button
                        onClick={() => {
                          setForm({ name: emp.name, email: emp.email, dept: emp.dept, salary: emp.salary });
                          setEditId(emp._id);
                          setShowModal(true);
                        }}
                        style={{ background: "#f59e0b", color: "white", padding: "6px 12px", border: "none", borderRadius: "6px", marginRight: "8px", cursor: "pointer" }}
                      > Edit </button>
                      <button
                        onClick={() => handleDelete(emp._id)}
                        style={{ background: "#ef4444", color: "white", padding: "6px 12px", border: "none", borderRadius: "6px", cursor: "pointer" }}
                      > Delete </button>
                    </td>
                  </tr>
                ))
            )}
          </tbody>
        </table>
      </div>

      {/* MODAL */}
      {showModal && (
        <div style={{ position: "fixed", top: 0, left: 0, width: "100%", height: "100%", background: "rgba(15, 23, 42, 0.6)", display: "flex", justifyContent: "center", alignItems: "center", zIndex: 1000 }}>
          <div style={{ background: "white", padding: "30px", borderRadius: "16px", width: "350px", boxShadow: "0 20px 25px -5px rgb(0 0 0 / 0.1)", boxSizing: "border-box" }}>
            <h3 style={{ marginTop: 0, color: "#1e293b", marginBottom: "20px" }}>{editId ? "Edit Employee" : "Add New Employee"}</h3>
            
            <label style={{ fontSize: "14px", color: "#64748b", display: "block", marginBottom: "5px" }}>Name</label>
            <input name="name" value={form.name} onChange={handleChange} style={{ width: "100%", marginBottom: "15px", padding: "10px", borderRadius: "6px", border: "1px solid #cbd5e1", boxSizing: "border-box" }} />

            <label style={{ fontSize: "14px", color: "#64748b", display: "block", marginBottom: "5px" }}>Email</label>
            <input name="email" type="email" value={form.email} onChange={handleChange} style={{ width: "100%", marginBottom: "15px", padding: "10px", borderRadius: "6px", border: "1px solid #cbd5e1", boxSizing: "border-box" }} />

            <label style={{ fontSize: "14px", color: "#64748b", display: "block", marginBottom: "5px" }}>Department</label>
            <input name="dept" value={form.dept} onChange={handleChange} style={{ width: "100%", marginBottom: "15px", padding: "10px", borderRadius: "6px", border: "1px solid #cbd5e1", boxSizing: "border-box" }} />

            <label style={{ fontSize: "14px", color: "#64748b", display: "block", marginBottom: "5px" }}>Salary</label>
            <input name="salary" type="number" value={form.salary} onChange={handleChange} style={{ width: "100%", marginBottom: "20px", padding: "10px", borderRadius: "6px", border: "1px solid #cbd5e1", boxSizing: "border-box" }} />

            <div style={{ display: "flex", gap: "10px" }}>
              <button onClick={handleSave} style={{ flex: 1, background: "#10b981", color: "white", padding: "12px", border: "none", borderRadius: "8px", fontWeight: "bold", cursor: "pointer" }}> Save </button>
              <button onClick={() => setShowModal(false)} style={{ flex: 1, background: "#94a3b8", color: "white", padding: "12px", border: "none", borderRadius: "8px", fontWeight: "bold", cursor: "pointer" }}> Close </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;