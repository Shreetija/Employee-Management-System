import { useState } from 'react'
import { EMPLOYEES_DATA } from './Employeedata'
import PerformanceReport from './data/Performance';
import EditEmployee from './data/Editing';
import './App.css'

function App() {
  const [employees, setEmployees] = useState(EMPLOYEES_DATA);
  const [openId, setOpenId] = useState(null);
  const [editId, setEditId] = useState(null);

  function handleSave(updatedEmp) {
    setEmployees(employees.map(emp => emp.id === updatedEmp.id ? updatedEmp : emp));
    setEditId(null);
  }

  function handleDelete(id) {
    setEmployees(employees.filter(emp => emp.id !== id));
  }

  return (
    <>
      <div className="app-header">
        <div>
          <h1 className="app-title">Employee Management</h1>
          <p className="app-subtitle">HR Dashboard · {employees.length} employees</p>
        </div>
        </div>

      <ul>
        {employees.map((emp) => (
          <li key={emp.id}>
            <div className="emp-row">
              <button className="emp-name-btn" onClick={() => setOpenId(openId === emp.id ? null : emp.id)}>
                {emp.name}
              </button>
              <span className="emp-cell">{emp.dept}</span>
              <span className={`status-badge ${emp.status === 'Present' ? 'status-present' : 'status-absent'}`}>
                {emp.status}
              </span>
              <span className="emp-cell">{emp.checkIn}</span>
              <span className="emp-cell">{emp.checkOut}</span>
              <div className="row-actions">
                <button className="btn-edit" onClick={() => setEditId(editId === emp.id ? null : emp.id)}>Edit</button>
                <button className="btn-delete" onClick={() => handleDelete(emp.id)}>Delete</button>
              </div>
            </div>

            {openId === emp.id && (
              <div className="expanded-panel">
                <PerformanceReport ratings={emp.ratings} />
              </div>
            )}
            {editId === emp.id && (
              <div className="expanded-panel">
                <EditEmployee emp={emp} onSave={handleSave} onCancel={() => setEditId(null)} />
              </div>
            )}
          </li>
        ))}
      </ul>
    </>
  )
}

export default App;
