import React, { useState, useEffect } from 'react';
import API from '../../api/axios';

const Slots = () => {
  const [slots, setSlots] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [filterStatus, setFilterStatus] = useState('all');

  // Form states
  const [slotNo, setSlotNo] = useState('');
  const [floorNo, setFloorNo] = useState('');
  const [slotSize, setSlotSize] = useState('');
  const [slotRent, setSlotRent] = useState('');
  const [slotStatus, setSlotStatus] = useState('available');

  // ─── FETCH ────────────────────────────────────────────────
  const fetchSlots = async () => {
    try {
      const res = await API.get('/slots');
      setSlots(res.data);
    } catch (err) {
      setError('Failed to fetch slots');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchSlots(); }, []);

  // ─── OPEN ADD FORM ────────────────────────────────────────
  const openAddForm = () => {
    setEditItem(null);
    setSlotNo(''); setFloorNo(''); setSlotSize('');
    setSlotRent(''); setSlotStatus('available');
    setShowForm(true);
    setMessage(''); setError('');
  };

  // ─── SUBMIT ───────────────────────────────────────────────
  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage(''); setError('');
    try {
      if (editItem) {
        await API.put('/slots/' + editItem.slot_id, {
          slot_no: slotNo, floor_no: floorNo,
          size: slotSize, rent_amount: slotRent, status: slotStatus,
        });
        setMessage('Slot updated successfully!');
      } else {
        await API.post('/slots', {
          slot_no: slotNo, floor_no: floorNo,
          size: slotSize, rent_amount: slotRent,
        });
        setMessage('Slot added successfully!');
      }
      setShowForm(false);
      fetchSlots();
    } catch (err) {
      setError(err.response?.data?.message || 'Operation failed');
    }
  };

  // ─── EDIT ─────────────────────────────────────────────────
  const handleEdit = (slot) => {
    setEditItem(slot);
    setSlotNo(slot.slot_no);
    setFloorNo(slot.floor_no);
    setSlotSize(slot.size);
    setSlotRent(slot.rent_amount);
    setSlotStatus(slot.status);
    setShowForm(true);
    setMessage(''); setError('');
  };

  // ─── DELETE ───────────────────────────────────────────────
  const handleDelete = async (id) => {
    if (!window.confirm('Delete this slot?')) return;
    try {
      await API.delete('/slots/' + id);
      setMessage('Slot deleted successfully!');
      fetchSlots();
    } catch (err) {
      setError('Failed to delete slot');
    }
  };

  const filteredSlots = filterStatus === 'all'
    ? slots : slots.filter(s => s.status === filterStatus);

  if (loading) return <p style={styles.loading}>Loading slots...</p>;

  return (
    <div>
      {/* Header */}
      <div style={styles.pageHeader}>
        <div>
          <h1 style={styles.pageTitle}>Slots</h1>
          <p style={styles.pageSubtitle}>Manage all mall slots</p>
        </div>
        <button style={styles.addBtn} onClick={openAddForm}>
          + Add Slot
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
          <p style={styles.summaryValue}>{slots.length}</p>
          <p style={styles.summaryLabel}>Total Slots</p>
        </div>
        <div style={{ ...styles.summaryCard, borderTop: '4px solid #27ae60' }}>
          <p style={styles.summaryValue}>{slots.filter(s => s.status === 'available').length}</p>
          <p style={styles.summaryLabel}>Available</p>
        </div>
        <div style={{ ...styles.summaryCard, borderTop: '4px solid #e94560' }}>
          <p style={styles.summaryValue}>{slots.filter(s => s.status === 'occupied').length}</p>
          <p style={styles.summaryLabel}>Occupied</p>
        </div>
        <div style={{ ...styles.summaryCard, borderTop: '4px solid #f39c12' }}>
          <p style={styles.summaryValue}>{slots.filter(s => s.status === 'reserved').length}</p>
          <p style={styles.summaryLabel}>Reserved</p>
        </div>
      </div>

      {/* Filter */}
      <div style={styles.filterBar}>
        <span style={styles.filterLabel}>Filter:</span>
        {['all', 'available', 'occupied', 'reserved'].map(f => (
          <button
            key={f}
            style={filterStatus === f ? styles.filterBtnActive : styles.filterBtn}
            onClick={() => setFilterStatus(f)}
          >
            {f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        ))}
      </div>

      {/* Form Modal */}
      {showForm && (
        <div style={styles.modalOverlay}>
          <div style={styles.modal}>

            {/* Modal Header */}
            <div style={styles.modalHeader}>
              <h3 style={styles.modalTitle}>
                {editItem ? 'Edit Slot' : 'Add New Slot'}
              </h3>
              <button style={styles.closeFormBtn} onClick={() => setShowForm(false)}>x</button>
            </div>

            {/* Modal Body */}
            <form onSubmit={handleSubmit}>

              {/* Slot No + Floor No */}
              <div style={styles.formRow}>
                <div style={styles.group}>
                  <label style={styles.label}>Slot Number *</label>
                  <input
                    style={styles.input}
                    value={slotNo}
                    onChange={e => setSlotNo(e.target.value)}
                    placeholder="e.g. A101"
                    required
                  />
                  <p style={styles.hint}>Unique identifier for this slot</p>
                </div>
                <div style={styles.group}>
                  <label style={styles.label}>Floor Number *</label>
                  <select
                    style={styles.input}
                    value={floorNo}
                    onChange={e => setFloorNo(e.target.value)}
                    required
                  >
                    <option value="">Select Floor</option>
                    <option value="0">Ground Floor</option>
                    <option value="1">Floor 1</option>
                    <option value="2">Floor 2</option>
                    <option value="3">Floor 3</option>
                    <option value="4">Floor 4</option>
                    <option value="5">Floor 5</option>
                  </select>
                </div>
              </div>

              {/* Size + Rent */}
              <div style={styles.formRow}>
                <div style={styles.group}>
                  <label style={styles.label}>Size</label>
                  <input
                    style={styles.input}
                    value={slotSize}
                    onChange={e => setSlotSize(e.target.value)}
                    placeholder="e.g. 200 sq ft"
                  />
                  <p style={styles.hint}>Enter size in square feet</p>
                </div>
                <div style={styles.group}>
                  <label style={styles.label}>Rent Amount (Rs.) *</label>
                  <input
                    style={styles.input}
                    type="number"
                    value={slotRent}
                    onChange={e => setSlotRent(e.target.value)}
                    placeholder="Monthly rent"
                    required
                  />
                  <p style={styles.hint}>Monthly rent in rupees</p>
                </div>
              </div>

              {/* Status - only show when editing */}
              {editItem && (
                <div style={styles.group}>
                  <label style={styles.label}>Status</label>
                  <div style={styles.statusOptions}>
                    {['available', 'occupied', 'reserved'].map(s => (
                      <label key={s} style={styles.radioLabel}>
                        <input
                          type="radio"
                          name="status"
                          value={s}
                          checked={slotStatus === s}
                          onChange={e => setSlotStatus(e.target.value)}
                          style={{ marginRight: 6 }}
                        />
                        <span style={{
                          ...styles.statusBadge,
                          backgroundColor:
                            s === 'available' ? '#e8f5e9' :
                            s === 'occupied'  ? '#fdecea' : '#fff8e1',
                          color:
                            s === 'available' ? '#27ae60' :
                            s === 'occupied'  ? '#e74c3c' : '#f39c12',
                        }}>
                          {s.charAt(0).toUpperCase() + s.slice(1)}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>
              )}

              {/* Buttons */}
              <div style={styles.formBtns}>
                <button style={styles.submitBtn} type="submit">
                  {editItem ? 'Update Slot' : 'Add Slot'}
                </button>
                <button style={styles.cancelBtn} type="button" onClick={() => setShowForm(false)}>
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Table */}
      <div style={styles.tableBox}>
        <table style={styles.table}>
          <thead>
            <tr style={styles.tableHead}>
              <th style={styles.th}>#</th>
              <th style={styles.th}>Slot No</th>
              <th style={styles.th}>Floor</th>
              <th style={styles.th}>Size</th>
              <th style={styles.th}>Rent/Month</th>
              <th style={styles.th}>Status</th>
              <th style={styles.th}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredSlots.length === 0 ? (
              <tr>
                <td colSpan="7" style={styles.noData}>
                  No slots found.
                </td>
              </tr>
            ) : filteredSlots.map((slot, i) => (
              <tr key={slot.slot_id} style={styles.tableRow}>
                <td style={styles.td}>{i + 1}</td>
                <td style={styles.td}><b>{slot.slot_no}</b></td>
                <td style={styles.td}>
                  {slot.floor_no === 0 ? 'Ground Floor' : 'Floor ' + slot.floor_no}
                </td>
                <td style={styles.td}>{slot.size || '-'}</td>
                <td style={styles.td}>Rs.{slot.rent_amount}</td>
                <td style={styles.td}>
                  <span style={
                    slot.status === 'available' ? styles.badgeAvailable :
                    slot.status === 'occupied'  ? styles.badgeOccupied  :
                    styles.badgeReserved
                  }>
                    {slot.status}
                  </span>
                </td>
                <td style={styles.td}>
                  <button style={styles.editBtn} onClick={() => handleEdit(slot)}>Edit</button>
                  <button style={styles.deleteBtn} onClick={() => handleDelete(slot.slot_id)}>Delete</button>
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
  summaryCards: { display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px', marginBottom: '20px' },
  summaryCard: { backgroundColor: 'white', padding: '20px', borderRadius: '10px', boxShadow: '0 2px 8px rgba(0,0,0,0.06)', textAlign: 'center' },
  summaryValue: { fontSize: '28px', fontWeight: 'bold', color: '#16425b', margin: 0 },
  summaryLabel: { fontSize: '13px', color: '#888', margin: '5px 0 0 0' },
  filterBar: { display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' },
  filterLabel: { fontSize: '13px', color: '#555', fontWeight: 'bold' },
  filterBtn: { padding: '7px 16px', backgroundColor: 'white', color: '#555', border: '1px solid #ddd', borderRadius: '20px', cursor: 'pointer', fontSize: '13px' },
  filterBtnActive: { padding: '7px 16px', backgroundColor: '#16425b', color: 'white', border: '1px solid #16425b', borderRadius: '20px', cursor: 'pointer', fontSize: '13px', fontWeight: 'bold' },

  // Modal
  modalOverlay: { position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 },
  modal: { backgroundColor: 'white', borderRadius: '12px', padding: '30px', width: '500px', maxWidth: '95%', boxShadow: '0 10px 40px rgba(0,0,0,0.2)' },
  modalHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '25px' },
  modalTitle: { fontSize: '18px', color: '#16425b', fontWeight: 'bold', margin: 0 },
  closeFormBtn: { background: 'none', border: 'none', fontSize: '20px', cursor: 'pointer', color: '#888' },
  formRow: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', marginBottom: '15px' },
  group: { marginBottom: '5px' },
  label: { display: 'block', marginBottom: '5px', fontWeight: 'bold', color: '#333', fontSize: '12px' },
  input: { width: '100%', padding: '10px 12px', borderRadius: '8px', border: '1px solid #ddd', fontSize: '13px', boxSizing: 'border-box', outline: 'none' },
  hint: { fontSize: '11px', color: '#aaa', margin: '4px 0 0 0' },
  statusOptions: { display: 'flex', gap: '15px', marginTop: '8px' },
  radioLabel: { display: 'flex', alignItems: 'center', cursor: 'pointer' },
  statusBadge: { padding: '4px 12px', borderRadius: '20px', fontSize: '12px', fontWeight: 'bold' },
  formBtns: { display: 'flex', gap: '10px', marginTop: '25px' },
  submitBtn: { flex: 1, padding: '11px', backgroundColor: '#16425b', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold', fontSize: '14px' },
  cancelBtn: { flex: 1, padding: '11px', backgroundColor: '#f0f2f5', color: '#555', border: 'none', borderRadius: '8px', cursor: 'pointer', fontSize: '14px' },

  // Table
  tableBox: { backgroundColor: 'white', borderRadius: '10px', boxShadow: '0 2px 8px rgba(0,0,0,0.06)', overflow: 'hidden' },
  table: { width: '100%', borderCollapse: 'collapse' },
  tableHead: { backgroundColor: '#16425b' },
  th: { padding: '13px 16px', textAlign: 'left', color: 'white', fontSize: '13px', fontWeight: 'bold' },
  tableRow: { borderBottom: '1px solid #f0f2f5' },
  td: { padding: '12px 16px', fontSize: '13px', color: '#333' },
  noData: { textAlign: 'center', padding: '40px', color: '#888' },
  editBtn: { padding: '6px 12px', backgroundColor: '#e8f4f8', color: '#16425b', border: 'none', borderRadius: '5px', cursor: 'pointer', marginRight: '6px', fontSize: '12px', fontWeight: 'bold' },
  deleteBtn: { padding: '6px 12px', backgroundColor: '#fdecea', color: '#e74c3c', border: 'none', borderRadius: '5px', cursor: 'pointer', fontSize: '12px', fontWeight: 'bold' },
  badgeAvailable: { backgroundColor: '#e8f5e9', color: '#27ae60', padding: '3px 10px', borderRadius: '20px', fontSize: '11px', fontWeight: 'bold' },
  badgeOccupied:  { backgroundColor: '#fdecea', color: '#e74c3c', padding: '3px 10px', borderRadius: '20px', fontSize: '11px', fontWeight: 'bold' },
  badgeReserved:  { backgroundColor: '#fff8e1', color: '#f39c12', padding: '3px 10px', borderRadius: '20px', fontSize: '11px', fontWeight: 'bold' },
};

export default Slots;