import { useState } from 'react'
import './Editing.css'

function EditEmployee({ emp, onSave, onCancel }) {
  const [formData, setFormData] = useState({
    name: emp.name,
    dept: emp.dept,
    status: emp.status,
    checkIn: emp.checkIn,
    checkOut: emp.checkOut,
    ratings: emp.ratings
  });

  function handleChange(e) {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  }

  function handleSubmit() {
    onSave({ ...emp, ...formData });
  }

  return (
    <div className="edit-form">
      <p className="edit-form-title">Edit Employee</p>

      <div className="form-group">
        <label>Name</label>
        <input name="name" value={formData.name} onChange={handleChange} placeholder="Full name" />
      </div>

      <div className="form-group">
        <label>Department</label>
        <input name="dept" value={formData.dept} onChange={handleChange} placeholder="Department" />
      </div>

      <div className="form-group">
        <label>Status</label>
        <select name="status" value={formData.status} onChange={handleChange}>
          <option value="Present">Present</option>
          <option value="Absent">Absent</option>
        </select>
      </div>

      <div className="form-group">
        <label>Check In</label>
        <input name="checkIn" value={formData.checkIn} onChange={handleChange} placeholder="09:00" />
      </div>

      <div className="form-group">
        <label>Check Out</label>
        <input name="checkOut" value={formData.checkOut} onChange={handleChange} placeholder="17:30" />
      </div>

      <div className="edit-actions">
        <button className="btn-cancel" onClick={onCancel}>Cancel</button>
        <button className="btn-save" onClick={handleSubmit}>Save Changes</button>
      </div>
    </div>
  );
}

export default EditEmployee;
