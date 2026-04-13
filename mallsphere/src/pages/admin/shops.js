import React, { useState, useEffect } from 'react';
import API from '../../api/axios';

const Shops = () => {
  const [shops, setShops] = useState([]);
  const [slots, setSlots] = useState([]);
  const [owners, setOwners] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [filterStatus, setFilterStatus] = useState('all');

  // Form states
  const [shopName, setShopName] = useState('');
  const [category, setCategory] = useState('');
  const [description, setDescription] = useState('');
  const [slotId, setSlotId] = useState('');
  const [ownerId, setOwnerId] = useState('');
  const [agreementDate, setAgreementDate] = useState('');
  const [endAgreementDate, setEndAgreementDate] = useState('');
  const [status, setStatus] = useState('active');
  const [openingTime, setOpeningTime] = useState('');
  const [closingTime, setClosingTime] = useState('');
  const [logoFile, setLogoFile] = useState(null);
  const [logoPreview, setLogoPreview] = useState(null);

  // ─── FETCH ────────────────────────────────────────────────
  const fetchData = async () => {
    try {
      const [shopsRes, slotsRes, ownersRes] = await Promise.all([
        API.get('/shops'),
        API.get('/slots'),
        API.get('/shops/owners'),
      ]);
      setShops(shopsRes.data);
      setSlots(slotsRes.data);
      setOwners(ownersRes.data);
    } catch (err) {
      setError('Failed to fetch data');
    } finally {
      setLoading(false);
    }
  };

  // ─── AUTO FILL WHEN OWNER SELECTED ───────────────────────
  const handleOwnerChange = (e) => {
    const selectedOwnerId = e.target.value;
    setOwnerId(selectedOwnerId);
    // Find owner from list
    const selectedOwner = owners.find(o => o.owner_id === parseInt(selectedOwnerId));
    if (selectedOwner && !editItem) {
      // Auto fill shop name and category from application
      setShopName(selectedOwner.app_shop_name || '');
      setCategory(selectedOwner.app_category || '');
    }
  };

  useEffect(() => { fetchData(); }, []);

  // ─── OPEN ADD FORM ────────────────────────────────────────
  const openAddForm = () => {
    setEditItem(null);
    setShopName(''); setCategory(''); setDescription('');
    setSlotId(''); setOwnerId(''); setAgreementDate('');
    setEndAgreementDate(''); setStatus('active');
    setOpeningTime(''); setClosingTime('');
    setLogoFile(null); setLogoPreview(null);
    setShowForm(true);
    setMessage(''); setError('');
  };

  // ─── LOGO PREVIEW ─────────────────────────────────────────
  const handleLogoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setLogoFile(file);
      setLogoPreview(URL.createObjectURL(file));
    }
  };

  // ─── SUBMIT ───────────────────────────────────────────────
  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage(''); setError('');
    try {
      const formData = new FormData();
      formData.append('shop_name', shopName);
      formData.append('category', category);
      formData.append('description', description);
      formData.append('slot_id', slotId);
      formData.append('owner_id', ownerId);
      formData.append('agreement_date', agreementDate);
      formData.append('end_agreement_date', endAgreementDate);
      formData.append('status', status);
      formData.append('opening_time', openingTime);
      formData.append('closing_time', closingTime);
      if (logoFile) formData.append('logo', logoFile);

      if (editItem) {
        await API.put('/shops/' + editItem.shop_id, formData, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });
        setMessage('Shop updated successfully!');
      } else {
        await API.post('/shops', formData, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });
        setMessage('Shop added successfully!');
      }
      setShowForm(false);
      fetchData();
    } catch (err) {
      setError(err.response?.data?.message || 'Operation failed');
    }
  };

  // ─── EDIT ─────────────────────────────────────────────────
  const handleEdit = (shop) => {
    setEditItem(shop);
    setShopName(shop.shop_name || '');
    setCategory(shop.category || '');
    setDescription(shop.description || '');
    setSlotId(shop.slot_id || '');
    setOwnerId(shop.owner_id || '');
    setAgreementDate(shop.agreement_date?.split('T')[0] || '');
    setEndAgreementDate(shop.end_agreement_date?.split('T')[0] || '');
    setStatus(shop.status || 'active');
    setOpeningTime(shop.opening_time || '');
    setClosingTime(shop.closing_time || '');
    setLogoPreview(shop.logo ? 'http://localhost:5000/uploads/' + shop.logo : null);
    setLogoFile(null);
    setShowForm(true);
    setMessage(''); setError('');
  };

  // ─── DELETE ───────────────────────────────────────────────
  const handleDelete = async (id) => {
    if (!window.confirm('Delete this shop?')) return;
    try {
      await API.delete('/shops/' + id);
      setMessage('Shop deleted successfully!');
      fetchData();
    } catch (err) {
      setError('Failed to delete shop');
    }
  };

  const filteredShops = filterStatus === 'all'
    ? shops : shops.filter(s => s.status === filterStatus);

  if (loading) return <p style={styles.loading}>Loading shops...</p>;

  return (
    <div>
      {/* Header */}
      <div style={styles.pageHeader}>
        <div>
          <h1 style={styles.pageTitle}>Shops</h1>
          <p style={styles.pageSubtitle}>Manage all mall shops</p>
        </div>
        <button style={styles.addBtn} onClick={openAddForm}>
          + Add Shop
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
          <p style={styles.summaryValue}>{shops.length}</p>
          <p style={styles.summaryLabel}>Total Shops</p>
        </div>
        <div style={{ ...styles.summaryCard, borderTop: '4px solid #27ae60' }}>
          <p style={styles.summaryValue}>{shops.filter(s => s.status === 'active').length}</p>
          <p style={styles.summaryLabel}>Active</p>
        </div>
        <div style={{ ...styles.summaryCard, borderTop: '4px solid #f39c12' }}>
          <p style={styles.summaryValue}>{shops.filter(s => s.status === 'pending').length}</p>
          <p style={styles.summaryLabel}>Pending</p>
        </div>
        <div style={{ ...styles.summaryCard, borderTop: '4px solid #e94560' }}>
          <p style={styles.summaryValue}>{shops.filter(s => s.status === 'inactive').length}</p>
          <p style={styles.summaryLabel}>Inactive</p>
        </div>
      </div>

      {/* Form */}
      {showForm && (
        <div style={styles.formBox}>
          <div style={styles.formHeader}>
            <h3 style={styles.formTitle}>{editItem ? 'Edit Shop' : 'Add New Shop'}</h3>
            <button style={styles.closeFormBtn} onClick={() => setShowForm(false)}>x</button>
          </div>
          <form onSubmit={handleSubmit}>

            {/* Logo Upload */}
            <div style={styles.logoUploadRow}>
              <div style={styles.logoPreviewBox}>
                {logoPreview ? (
                  <img src={logoPreview} alt="logo" style={styles.logoPreviewImg} />
                ) : (
                  <div style={styles.logoPlaceholder}>Logo</div>
                )}
              </div>
              <div>
                <label style={styles.uploadLabel}>
                  Upload Shop Logo
                  <input type="file" accept="image/*" onChange={handleLogoChange} style={{ display: 'none' }} />
                </label>
                <p style={styles.uploadHint}>JPG, PNG supported. Recommended 200x200px</p>
              </div>
            </div>

            {/* Row 1 */}
            <div style={styles.formGrid}>
              <div style={styles.group}>
                <label style={styles.label}>Shop Owner * (Approved Applicants Only)</label>
                <select style={styles.input} value={ownerId} onChange={handleOwnerChange} required>
                  <option value="">Select Owner</option>
                  {owners.length === 0 ? (
                    <option disabled>No approved applications yet</option>
                  ) : owners.map(owner => (
                    <option key={owner.owner_id} value={owner.owner_id}>
                      {owner.owner_name} — {owner.app_shop_name} ({owner.app_category})
                    </option>
                  ))}
                </select>
                {owners.length === 0 && (
                  <p style={{ fontSize: '11px', color: '#e74c3c', marginTop: '4px' }}>
                    No approved applications. Approve an application first!
                  </p>
                )}
              </div>
             <div style={styles.group}>
                <label style={styles.label}>Shop Name * {shopName && <span style={{ color: '#27ae60', fontSize: '10px' }}>✓ Auto filled</span>}</label>
                <input style={styles.input} value={shopName} onChange={e => setShopName(e.target.value)} placeholder="Select owner first to auto-fill" required />
              </div>
              <div style={styles.group}>
                <label style={styles.label}>Category * {category && <span style={{ color: '#27ae60', fontSize: '10px' }}>✓ Auto filled</span>}</label>
                <select style={styles.input} value={category} onChange={e => setCategory(e.target.value)} required>
                  <option value="">Select Category</option>
                  <option value="Food & Beverage">Food and Beverage</option>
                  <option value="Fashion">Fashion</option>
                  <option value="Electronics">Electronics</option>
                  <option value="Beauty">Beauty</option>
                  <option value="Sports">Sports</option>
                  <option value="Books">Books</option>
                  <option value="Toys">Toys</option>
                  <option value="Jewelry">Jewelry</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              <div style={styles.group}>
                <label style={styles.label}>Status</label>
                <select style={styles.input} value={status} onChange={e => setStatus(e.target.value)}>
                  <option value="active">Active</option>
                  <option value="pending">Pending</option>
                  <option value="inactive">Inactive</option>
                </select>
              </div>
            </div>

            {/* Description */}
            <div style={styles.group}>
              <label style={styles.label}>Description</label>
              <textarea
                style={{ ...styles.input, height: '80px', resize: 'vertical' }}
                value={description}
                onChange={e => setDescription(e.target.value)}
                placeholder="Enter shop description..."
              />
            </div>

            {/* Row 2 */}
            <div style={styles.formGrid}>
              <div style={styles.group}>
                <label style={styles.label}>Slot *</label>
                <select style={styles.input} value={slotId} onChange={e => setSlotId(e.target.value)} required>
                  <option value="">Select Slot</option>
                  {slots.filter(s => s.status === 'available' || s.slot_id === editItem?.slot_id).map(slot => (
                    <option key={slot.slot_id} value={slot.slot_id}>
                      {slot.slot_no} - Floor {slot.floor_no} - Rs.{slot.rent_amount}/mo
                    </option>
                  ))}
                </select>
              </div>
             
              <div style={styles.group}>
                <label style={styles.label}>Agreement Date</label>
                <input style={styles.input} type="date" value={agreementDate} onChange={e => setAgreementDate(e.target.value)} />
              </div>
            </div>

            {/* Row 3 */}
            <div style={styles.formGrid}>
              <div style={styles.group}>
                <label style={styles.label}>End Agreement Date</label>
                <input style={styles.input} type="date" value={endAgreementDate} onChange={e => setEndAgreementDate(e.target.value)} />
              </div>
              <div style={styles.group}>
                <label style={styles.label}>Opening Time</label>
                <input style={styles.input} type="time" value={openingTime} onChange={e => setOpeningTime(e.target.value)} />
              </div>
              <div style={styles.group}>
                <label style={styles.label}>Closing Time</label>
                <input style={styles.input} type="time" value={closingTime} onChange={e => setClosingTime(e.target.value)} />
              </div>
            </div>

            <div style={styles.formBtns}>
              <button style={styles.submitBtn} type="submit">
                {editItem ? 'Update Shop' : 'Add Shop'}
              </button>
              <button style={styles.cancelBtn} type="button" onClick={() => setShowForm(false)}>
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Filter */}
      <div style={styles.filterBar}>
        <span style={styles.filterLabel}>Filter:</span>
        {['all', 'active', 'pending', 'inactive'].map(f => (
          <button
            key={f}
            style={filterStatus === f ? styles.filterBtnActive : styles.filterBtn}
            onClick={() => setFilterStatus(f)}
          >
            {f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        ))}
      </div>

      {/* Table */}
      <div style={styles.tableBox}>
        <table style={styles.table}>
          <thead>
            <tr style={styles.tableHead}>
              <th style={styles.th}>#</th>
              <th style={styles.th}>Logo</th>
              <th style={styles.th}>Shop Name</th>
              <th style={styles.th}>Category</th>
              <th style={styles.th}>Owner</th>
              <th style={styles.th}>Slot</th>
              <th style={styles.th}>Floor</th>
              <th style={styles.th}>Rent</th>
              <th style={styles.th}>Opening</th>
              <th style={styles.th}>Closing</th>
              <th style={styles.th}>Status</th>
              <th style={styles.th}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredShops.length === 0 ? (
              <tr>
                <td colSpan="12" style={styles.noData}>No shops found.</td>
              </tr>
            ) : filteredShops.map((shop, i) => (
              <tr key={shop.shop_id} style={styles.tableRow}>
                <td style={styles.td}>{i + 1}</td>
                <td style={styles.td}>
                  {shop.logo ? (
                    <img src={'http://localhost:5000/uploads/' + shop.logo} alt="logo" style={styles.shopLogo} />
                  ) : (
                    <div style={styles.shopLogoPlaceholder}>
                      {shop.shop_name?.charAt(0).toUpperCase()}
                    </div>
                  )}
                </td>
                <td style={styles.td}><b>{shop.shop_name}</b></td>
                <td style={styles.td}>{shop.category}</td>
                <td style={styles.td}>{shop.owner_name}</td>
                <td style={styles.td}>{shop.slot_no}</td>
                <td style={styles.td}>Floor {shop.floor_no}</td>
                <td style={styles.td}>Rs.{shop.rent_amount}</td>
                <td style={styles.td}>{shop.opening_time || '-'}</td>
                <td style={styles.td}>{shop.closing_time || '-'}</td>
                <td style={styles.td}>
                  <span style={
                    shop.status === 'active'   ? styles.badgeActive   :
                    shop.status === 'pending'  ? styles.badgePending  :
                    styles.badgeInactive
                  }>
                    {shop.status}
                  </span>
                </td>
                <td style={styles.td}>
                  <button style={styles.editBtn} onClick={() => handleEdit(shop)}>Edit</button>
                  <button style={styles.deleteBtn} onClick={() => handleDelete(shop.shop_id)}>Delete</button>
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
  formBox: { backgroundColor: 'white', padding: '25px', borderRadius: '10px', boxShadow: '0 2px 8px rgba(0,0,0,0.06)', marginBottom: '20px' },
  formHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' },
  formTitle: { color: '#16425b', fontSize: '16px', fontWeight: 'bold', margin: 0 },
  closeFormBtn: { background: 'none', border: 'none', fontSize: '20px', cursor: 'pointer', color: '#888' },
  logoUploadRow: { display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '20px', padding: '15px', backgroundColor: '#f8f9fa', borderRadius: '8px' },
  logoPreviewBox: { width: '80px', height: '80px', flexShrink: 0 },
  logoPreviewImg: { width: '80px', height: '80px', borderRadius: '10px', objectFit: 'cover', border: '2px solid #16425b' },
  logoPlaceholder: { width: '80px', height: '80px', borderRadius: '10px', backgroundColor: '#d9dcd6', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#888', fontSize: '13px', fontWeight: 'bold' },
  uploadLabel: { display: 'inline-block', padding: '9px 18px', backgroundColor: '#16425b', color: 'white', borderRadius: '8px', cursor: 'pointer', fontSize: '13px', fontWeight: 'bold' },
  uploadHint: { fontSize: '11px', color: '#aaa', marginTop: '6px' },
  formGrid: { display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '15px', marginBottom: '15px' },
  group: { marginBottom: '5px' },
  label: { display: 'block', marginBottom: '5px', fontWeight: 'bold', color: '#333', fontSize: '12px' },
  input: { width: '100%', padding: '9px 12px', borderRadius: '6px', border: '1px solid #ddd', fontSize: '13px', boxSizing: 'border-box' },
  formBtns: { display: 'flex', gap: '10px', marginTop: '20px' },
  submitBtn: { padding: '10px 24px', backgroundColor: '#16425b', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold', fontSize: '13px' },
  cancelBtn: { padding: '10px 24px', backgroundColor: '#f0f2f5', color: '#555', border: 'none', borderRadius: '6px', cursor: 'pointer', fontSize: '13px' },
  filterBar: { display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' },
  filterLabel: { fontSize: '13px', color: '#555', fontWeight: 'bold' },
  filterBtn: { padding: '7px 16px', backgroundColor: 'white', color: '#555', border: '1px solid #ddd', borderRadius: '20px', cursor: 'pointer', fontSize: '13px' },
  filterBtnActive: { padding: '7px 16px', backgroundColor: '#16425b', color: 'white', border: '1px solid #16425b', borderRadius: '20px', cursor: 'pointer', fontSize: '13px', fontWeight: 'bold' },
  tableBox: { backgroundColor: 'white', borderRadius: '10px', boxShadow: '0 2px 8px rgba(0,0,0,0.06)', overflow: 'hidden' },
  table: { width: '100%', borderCollapse: 'collapse' },
  tableHead: { backgroundColor: '#16425b' },
  th: { padding: '13px 16px', textAlign: 'left', color: 'white', fontSize: '13px', fontWeight: 'bold' },
  tableRow: { borderBottom: '1px solid #f0f2f5' },
  td: { padding: '12px 16px', fontSize: '13px', color: '#333' },
  noData: { textAlign: 'center', padding: '40px', color: '#888' },
  shopLogo: { width: '40px', height: '40px', borderRadius: '8px', objectFit: 'cover' },
  shopLogoPlaceholder: { width: '40px', height: '40px', borderRadius: '8px', backgroundColor: '#16425b', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', fontSize: '16px' },
  editBtn: { padding: '6px 12px', backgroundColor: '#e8f4f8', color: '#16425b', border: 'none', borderRadius: '5px', cursor: 'pointer', marginRight: '6px', fontSize: '12px', fontWeight: 'bold' },
  deleteBtn: { padding: '6px 12px', backgroundColor: '#fdecea', color: '#e74c3c', border: 'none', borderRadius: '5px', cursor: 'pointer', fontSize: '12px', fontWeight: 'bold' },
  badgeActive:   { backgroundColor: '#e8f5e9', color: '#27ae60', padding: '3px 10px', borderRadius: '20px', fontSize: '11px', fontWeight: 'bold' },
  badgePending:  { backgroundColor: '#fff8e1', color: '#f39c12', padding: '3px 10px', borderRadius: '20px', fontSize: '11px', fontWeight: 'bold' },
  badgeInactive: { backgroundColor: '#fdecea', color: '#e74c3c', padding: '3px 10px', borderRadius: '20px', fontSize: '11px', fontWeight: 'bold' },
};

export default Shops;