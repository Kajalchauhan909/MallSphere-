import React, { useState, useEffect } from 'react';
import API from '../../api/axios';

const Employees = () => {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [search, setSearch] = useState('');

  // Form states
  const [empName, setEmpName] = useState('');
  const [empRole, setEmpRole] = useState('');
  const [empPhone, setEmpPhone] = useState('');
  const [empEmail, setEmpEmail] = useState('');
  const [empSalary, setEmpSalary] = useState('');
  const [empDOB, setEmpDOB] = useState('');
  const [empJoining, setEmpJoining] = useState('');
  const [photoFile, setPhotoFile] = useState(null);
  const [photoPreview, setPhotoPreview] = useState(null);

  // ─── FETCH ────────────────────────────────────────────────
  const fetchEmployees = async () => {
    try {
      const res = await API.get('/employees');
      setEmployees(res.data);
    } catch (err) {
      setError('Failed to fetch employees');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchEmployees(); }, []);

  // ─── OPEN ADD FORM ────────────────────────────────────────
  const openAddForm = () => {
    setEditItem(null);
    setEmpName(''); setEmpRole(''); setEmpPhone('');
    setEmpEmail(''); setEmpSalary(''); setEmpDOB('');
    setEmpJoining(''); setPhotoFile(null); setPhotoPreview(null);
    setShowForm(true);
    setMessage(''); setError('');
  };

  // ─── PHOTO PREVIEW ────────────────────────────────────────
  const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setPhotoFile(file);
      setPhotoPreview(URL.createObjectURL(file));
    }
  };

  // ─── SUBMIT ───────────────────────────────────────────────
  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage(''); setError('');
    try {
      const formData = new FormData();
      formData.append('employee_name', empName);
      formData.append('employee_role', empRole);
      formData.append('employee_phone', empPhone);
      formData.append('employee_email', empEmail);
      formData.append('salary', empSalary);
      formData.append('DOB', empDOB);
      formData.append('joining_date', empJoining);
      if (photoFile) formData.append('photo', photoFile);

      if (editItem) {
        await API.put('/employees/' + editItem.employee_id, formData, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });
        setMessage('Employee updated successfully!');
      } else {
        await API.post('/employees', formData, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });
        setMessage('Employee added successfully!');
      }
      setShowForm(false);
      fetchEmployees();
    } catch (err) {
      setError(err.response?.data?.message || 'Operation failed');
    }
  };

  // ─── EDIT ─────────────────────────────────────────────────
  const handleEdit = (emp) => {
    setEditItem(emp);
    setEmpName(emp.employee_name || '');
    setEmpRole(emp.employee_role || '');
    setEmpPhone(emp.employee_phone || '');
    setEmpEmail(emp.employee_email || '');
    setEmpSalary(emp.salary || '');
    setEmpDOB(emp.DOB?.split('T')[0] || '');
    setEmpJoining(emp.joining_date?.split('T')[0] || '');
    setPhotoPreview(emp.photo ? 'http://localhost:5000/uploads/' + emp.photo : null);
    setPhotoFile(null);
    setShowForm(true);
    setMessage(''); setError('');
  };

  // ─── DELETE ───────────────────────────────────────────────
  const handleDelete = async (id) => {
    if (!window.confirm('Delete this employee?')) return;
    try {
      await API.delete('/employees/' + id);
      setMessage('Employee deleted successfully!');
      fetchEmployees();
    } catch (err) {
      setError('Failed to delete employee');
    }
  };

  // ─── SEARCH FILTER ────────────────────────────────────────
  const filtered = employees.filter(e =>
    e.employee_name?.toLowerCase().includes(search.toLowerCase()) ||
    e.employee_role?.toLowerCase().includes(search.toLowerCase()) ||
    e.employee_email?.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) return <p style={styles.loading}>Loading employees...</p>;

  return (
    <div>
      {/* Header */}
      <div style={styles.pageHeader}>
        <div>
          <h1 style={styles.pageTitle}>Employees</h1>
          <p style={styles.pageSubtitle}>Manage all mall employees</p>
        </div>
        <button style={styles.addBtn} onClick={openAddForm}>
          + Add Employee
        </button>
      </div>

      {/* Messages */}
      {message && (
        <div style={styles.successMsg}>
          {message}
          <button style={styles.closeMsg} onClick={() => setMessage('')}>x</button>
        </div>
      )}
      {error && (
        <div style={styles.errorMsg}>
          {error}
          <button style={styles.closeMsg} onClick={() => setError('')}>x</button>
        </div>
      )}

      {/* Summary Cards */}
      <div style={styles.summaryCards}>
        <div style={{ ...styles.summaryCard, borderTop: '4px solid #16425b' }}>
          <p style={styles.summaryValue}>{employees.length}</p>
          <p style={styles.summaryLabel}>Total Employees</p>
        </div>
        <div style={{ ...styles.summaryCard, borderTop: '4px solid #27ae60' }}>
          <p style={styles.summaryValue}>
            {[...new Set(employees.map(e => e.employee_role))].length}
          </p>
          <p style={styles.summaryLabel}>Roles</p>
        </div>
      </div>

      {/* Search */}
      <div style={styles.searchBar}>
        <input
          style={styles.searchInput}
          type="text"
          placeholder="Search by name, role or email..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
      </div>

      {/* Form */}
      {showForm && (
        <div style={styles.formBox}>
          <div style={styles.formHeader}>
            <h3 style={styles.formTitle}>
              {editItem ? 'Edit Employee' : 'Add New Employee'}
            </h3>
            <button style={styles.closeFormBtn} onClick={() => setShowForm(false)}>x</button>
          </div>
          <form onSubmit={handleSubmit}>

            {/* Photo Upload */}
            <div style={styles.photoUploadRow}>
              <div style={styles.photoPreviewBox}>
                {photoPreview ? (
                  <img src={photoPreview} alt="preview" style={styles.photoPreviewImg} />
                ) : (
                  <div style={styles.photoPlaceholder}>
                    {empName ? empName.charAt(0).toUpperCase() : 'E'}
                  </div>
                )}
              </div>
              <div>
                <label style={styles.uploadLabel}>
                  Upload Photo
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handlePhotoChange}
                    style={{ display: 'none' }}
                  />
                </label>
                <p style={styles.uploadHint}>JPG, PNG supported</p>
              </div>
            </div>

            {/* Row 1 */}
            <div style={styles.formGrid}>
              <div style={styles.group}>
                <label style={styles.label}>Full Name *</label>
                <input
                  style={styles.input}
                  value={empName}
                  onChange={e => setEmpName(e.target.value)}
                  placeholder="Enter full name"
                  required
                />
              </div>
              <div style={styles.group}>
                <label style={styles.label}>Role *</label>
                <select
                  style={styles.input}
                  value={empRole}
                  onChange={e => setEmpRole(e.target.value)}
                  required
                >
                  <option value="">Select Role</option>
                  <option value="Manager">Manager</option>
                  <option value="Security">Security</option>
                  <option value="Cleaner">Cleaner</option>
                  <option value="Receptionist">Receptionist</option>
                  <option value="Technician">Technician</option>
                  <option value="Accountant">Accountant</option>
                  <option value="Supervisor">Supervisor</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              <div style={styles.group}>
                <label style={styles.label}>Phone</label>
                <input
                  style={styles.input}
                  value={empPhone}
                  onChange={e => setEmpPhone(e.target.value)}
                  placeholder="Enter phone number"
                />
              </div>
            </div>

            {/* Row 2 */}
            <div style={styles.formGrid}>
              <div style={styles.group}>
                <label style={styles.label}>Email</label>
                <input
                  style={styles.input}
                  type="email"
                  value={empEmail}
                  onChange={e => setEmpEmail(e.target.value)}
                  placeholder="Enter email"
                />
              </div>
              <div style={styles.group}>
                <label style={styles.label}>Salary (Rs.)</label>
                <input
                  style={styles.input}
                  type="number"
                  value={empSalary}
                  onChange={e => setEmpSalary(e.target.value)}
                  placeholder="Monthly salary"
                />
              </div>
              <div style={styles.group}>
                <label style={styles.label}>Date of Birth</label>
                <input
                  style={styles.input}
                  type="date"
                  value={empDOB}
                  onChange={e => setEmpDOB(e.target.value)}
                />
              </div>
            </div>

            {/* Row 3 */}
            <div style={styles.formGrid}>
              <div style={styles.group}>
                <label style={styles.label}>Joining Date</label>
                <input
                  style={styles.input}
                  type="date"
                  value={empJoining}
                  onChange={e => setEmpJoining(e.target.value)}
                />
              </div>
            </div>

            <div style={styles.formBtns}>
              <button style={styles.submitBtn} type="submit">
                {editItem ? 'Update Employee' : 'Add Employee'}
              </button>
              <button style={styles.cancelBtn} type="button" onClick={() => setShowForm(false)}>
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Table */}
      <div style={styles.tableBox}>
        <table style={styles.table}>
          <thead>
            <tr style={styles.tableHead}>
              <th style={styles.th}>#</th>
              <th style={styles.th}>Photo</th>
              <th style={styles.th}>Name</th>
              <th style={styles.th}>Role</th>
              <th style={styles.th}>Phone</th>
              <th style={styles.th}>Email</th>
              <th style={styles.th}>Salary</th>
              <th style={styles.th}>DOB</th>
              <th style={styles.th}>Joining</th>
              <th style={styles.th}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr>
                <td colSpan="10" style={styles.noData}>
                  No employees found.
                </td>
              </tr>
            ) : filtered.map((emp, i) => (
              <tr key={emp.employee_id} style={styles.tableRow}>
                <td style={styles.td}>{i + 1}</td>
                <td style={styles.td}>
                  {emp.photo ? (
                    <img
                      src={'http://localhost:5000/uploads/' + emp.photo}
                      alt="emp"
                      style={styles.empPhoto}
                    />
                  ) : (
                    <div style={styles.empPhotoPlaceholder}>
                      {emp.employee_name?.charAt(0).toUpperCase()}
                    </div>
                  )}
                </td>
                <td style={styles.td}><b>{emp.employee_name}</b></td>
                <td style={styles.td}>
                  <span style={styles.roleBadge}>{emp.employee_role}</span>
                </td>
                <td style={styles.td}>{emp.employee_phone}</td>
                <td style={styles.td}>{emp.employee_email}</td>
                <td style={styles.td}>Rs.{emp.salary}</td>
                <td style={styles.td}>{emp.DOB?.split('T')[0]}</td>
                <td style={styles.td}>{emp.joining_date?.split('T')[0]}</td>
                <td style={styles.td}>
                  <button style={styles.editBtn} onClick={() => handleEdit(emp)}>Edit</button>
                  <button style={styles.deleteBtn} onClick={() => handleDelete(emp.employee_id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

const styles = {
  loading: { textAlign: 'center', color: '#888', marginTop: '50px' },
  pageHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' },
  pageTitle: { fontSize: '24px', color: '#16425b', marginBottom: '5px', fontWeight: 'bold' },
  pageSubtitle: { color: '#888', fontSize: '14px', margin: 0 },
  addBtn: { padding: '10px 18px', backgroundColor: '#16425b', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontSize: '14px', fontWeight: 'bold' },
  successMsg: { backgroundColor: '#e8f5e9', color: '#27ae60', padding: '12px 16px', borderRadius: '8px', marginBottom: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  errorMsg: { backgroundColor: '#fdecea', color: '#e74c3c', padding: '12px 16px', borderRadius: '8px', marginBottom: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  closeMsg: { background: 'none', border: 'none', cursor: 'pointer', fontSize: '18px', color: 'inherit' },
  summaryCards: { display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '16px', marginBottom: '20px', maxWidth: '400px' },
  summaryCard: { backgroundColor: 'white', padding: '20px', borderRadius: '10px', boxShadow: '0 2px 8px rgba(0,0,0,0.06)', textAlign: 'center' },
  summaryValue: { fontSize: '28px', fontWeight: 'bold', color: '#16425b', margin: 0 },
  summaryLabel: { fontSize: '13px', color: '#888', margin: '5px 0 0 0' },
  searchBar: { marginBottom: '20px' },
  searchInput: { width: '100%', maxWidth: '400px', padding: '10px 15px', borderRadius: '8px', border: '1px solid #ddd', fontSize: '14px', boxSizing: 'border-box', outline: 'none' },
  formBox: { backgroundColor: 'white', padding: '25px', borderRadius: '10px', boxShadow: '0 2px 8px rgba(0,0,0,0.06)', marginBottom: '20px' },
  formHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' },
  formTitle: { color: '#16425b', fontSize: '16px', fontWeight: 'bold', margin: 0 },
  closeFormBtn: { background: 'none', border: 'none', fontSize: '20px', cursor: 'pointer', color: '#888' },
  photoUploadRow: { display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '20px', padding: '15px', backgroundColor: '#f8f9fa', borderRadius: '8px' },
  photoPreviewBox: { width: '80px', height: '80px', flexShrink: 0 },
  photoPreviewImg: { width: '80px', height: '80px', borderRadius: '50%', objectFit: 'cover', border: '3px solid #16425b' },
  photoPlaceholder: { width: '80px', height: '80px', borderRadius: '50%', backgroundColor: '#16425b', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '28px', fontWeight: 'bold' },
  uploadLabel: { display: 'inline-block', padding: '9px 18px', backgroundColor: '#16425b', color: 'white', borderRadius: '8px', cursor: 'pointer', fontSize: '13px', fontWeight: 'bold' },
  uploadHint: { fontSize: '11px', color: '#aaa', marginTop: '6px' },
  formGrid: { display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '15px', marginBottom: '15px' },
  group: { marginBottom: '5px' },
  label: { display: 'block', marginBottom: '5px', fontWeight: 'bold', color: '#333', fontSize: '12px' },
  input: { width: '100%', padding: '9px 12px', borderRadius: '6px', border: '1px solid #ddd', fontSize: '13px', boxSizing: 'border-box' },
  formBtns: { display: 'flex', gap: '10px', marginTop: '20px' },
  submitBtn: { padding: '10px 24px', backgroundColor: '#16425b', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold', fontSize: '13px' },
  cancelBtn: { padding: '10px 24px', backgroundColor: '#f0f2f5', color: '#555', border: 'none', borderRadius: '6px', cursor: 'pointer', fontSize: '13px' },
  tableBox: { backgroundColor: 'white', borderRadius: '10px', boxShadow: '0 2px 8px rgba(0,0,0,0.06)', overflow: 'hidden' },
  table: { width: '100%', borderCollapse: 'collapse' },
  tableHead: { backgroundColor: '#16425b' },
  th: { padding: '13px 16px', textAlign: 'left', color: 'white', fontSize: '13px', fontWeight: 'bold' },
  tableRow: { borderBottom: '1px solid #f0f2f5' },
  td: { padding: '12px 16px', fontSize: '13px', color: '#333' },
  noData: { textAlign: 'center', padding: '40px', color: '#888' },
  empPhoto: { width: '40px', height: '40px', borderRadius: '50%', objectFit: 'cover', border: '2px solid #16425b' },
  empPhotoPlaceholder: { width: '40px', height: '40px', borderRadius: '50%', backgroundColor: '#16425b', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', fontSize: '16px' },
  roleBadge: { backgroundColor: '#e8f0fe', color: '#16425b', padding: '3px 10px', borderRadius: '20px', fontSize: '11px', fontWeight: 'bold' },
  editBtn: { padding: '6px 12px', backgroundColor: '#e8f4f8', color: '#16425b', border: 'none', borderRadius: '5px', cursor: 'pointer', marginRight: '6px', fontSize: '12px', fontWeight: 'bold' },
  deleteBtn: { padding: '6px 12px', backgroundColor: '#fdecea', color: '#e74c3c', border: 'none', borderRadius: '5px', cursor: 'pointer', fontSize: '12px', fontWeight: 'bold' },
};

export default Employees;