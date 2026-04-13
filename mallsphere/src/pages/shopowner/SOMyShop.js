import React, { useState, useEffect } from 'react';
import API from '../../api/axios';

const SOMyShop = () => {
  const [shop, setShop] = useState(null);
  const [loading, setLoading] = useState(true);
  const [editMode, setEditMode] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  // Form states
  const [description, setDescription] = useState('');
  const [openingTime, setOpeningTime] = useState('');
  const [closingTime, setClosingTime] = useState('');
  const [logoFile, setLogoFile] = useState(null);
  const [logoPreview, setLogoPreview] = useState(null);

  // ─── FETCH ────────────────────────────────────────────────
  const fetchShop = async () => {
    try {
      const res = await API.get('/shops/myshop');
      setShop(res.data);
      if (res.data) {
        setDescription(res.data.description || '');
        setOpeningTime(res.data.opening_time || '');
        setClosingTime(res.data.closing_time || '');
        setLogoPreview(res.data.logo
          ? 'http://localhost:5000/uploads/' + res.data.logo
          : null
        );
      }
    } catch (err) {
      setError('Failed to load shop');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchShop(); }, []);

  // ─── LOGO CHANGE ──────────────────────────────────────────
  const handleLogoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setLogoFile(file);
      setLogoPreview(URL.createObjectURL(file));
    }
  };

  // ─── UPDATE ───────────────────────────────────────────────
  const handleUpdate = async (e) => {
    e.preventDefault();
    setMessage(''); setError('');
    try {
      const formData = new FormData();
      formData.append('shop_name', shop.shop_name);
      formData.append('category', shop.category);
      formData.append('description', description);
      formData.append('slot_id', shop.slot_id);
      formData.append('owner_id', shop.owner_id);
      formData.append('status', shop.status);
      formData.append('opening_time', openingTime);
      formData.append('closing_time', closingTime);
      if (logoFile) formData.append('logo', logoFile);
      await API.put('/shops/' + shop.shop_id, formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      setMessage('Shop updated successfully!');
      setEditMode(false);
      setLogoFile(null);
      fetchShop();
    } catch (err) {
      setError('Failed to update shop');
    }
  };

  if (loading) return <p style={styles.loading}>Loading shop...</p>;

  if (!shop) return (
    <div style={styles.noShopBox}>
      <h2 style={styles.noShopTitle}>No Shop Assigned</h2>
      <p style={styles.noShopDesc}>
        You don't have a shop yet. Please apply for one from the Application section.
      </p>
    </div>
  );

  return (
    <div>
      {/* Header */}
      <div style={styles.pageHeader}>
        <div>
          <h1 style={styles.pageTitle}>My Shop</h1>
          <p style={styles.pageSubtitle}>View and manage your shop details</p>
        </div>
        <button
          style={styles.editBtn}
          onClick={() => setEditMode(!editMode)}
        >
          {editMode ? 'Cancel' : 'Edit Shop'}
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

      {/* Shop Card */}
      <div style={styles.shopCard}>

        {/* Logo + Basic Info */}
        <div style={styles.shopTop}>
          <div style={styles.logoBox}>
            {logoPreview ? (
              <img src={logoPreview} alt="logo" style={styles.shopLogo} />
            ) : (
              <div style={styles.shopLogoPlaceholder}>
                {shop.shop_name?.charAt(0).toUpperCase()}
              </div>
            )}
            {editMode && (
              <label style={styles.uploadLabel}>
                Change Logo
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleLogoChange}
                  style={{ display: 'none' }}
                />
              </label>
            )}
          </div>

          <div style={styles.shopBasic}>
            <h2 style={styles.shopName}>{shop.shop_name}</h2>
            <span style={styles.categoryBadge}>{shop.category}</span>
            <span style={{
              ...styles.statusBadge,
              backgroundColor: shop.status === 'active' ? '#e8f5e9' : '#fff8e1',
              color: shop.status === 'active' ? '#27ae60' : '#f39c12',
            }}>
              {shop.status}
            </span>
          </div>
        </div>

        {/* Details Grid */}
        <div style={styles.detailsGrid}>
          <div style={styles.detailBox}>
            <p style={styles.detailKey}>Slot Number</p>
            <p style={styles.detailValue}>{shop.slot_no}</p>
          </div>
          <div style={styles.detailBox}>
            <p style={styles.detailKey}>Floor</p>
            <p style={styles.detailValue}>Floor {shop.floor_no}</p>
          </div>
          <div style={styles.detailBox}>
            <p style={styles.detailKey}>Monthly Rent</p>
            <p style={styles.detailValue}>Rs.{shop.rent_amount}</p>
          </div>
          <div style={styles.detailBox}>
            <p style={styles.detailKey}>Agreement Date</p>
            <p style={styles.detailValue}>{shop.agreement_date?.split('T')[0] || 'N/A'}</p>
          </div>
          <div style={styles.detailBox}>
            <p style={styles.detailKey}>End Date</p>
            <p style={styles.detailValue}>{shop.end_agreement_date?.split('T')[0] || 'N/A'}</p>
          </div>
          <div style={styles.detailBox}>
            <p style={styles.detailKey}>Owner</p>
            <p style={styles.detailValue}>{shop.owner_name}</p>
          </div>
        </div>

        {/* Editable Fields */}
        {editMode ? (
          <form onSubmit={handleUpdate}>
            <div style={styles.editGrid}>
              <div style={styles.group}>
                <label style={styles.label}>Opening Time</label>
                <input
                  style={styles.input}
                  type="time"
                  value={openingTime}
                  onChange={e => setOpeningTime(e.target.value)}
                />
              </div>
              <div style={styles.group}>
                <label style={styles.label}>Closing Time</label>
                <input
                  style={styles.input}
                  type="time"
                  value={closingTime}
                  onChange={e => setClosingTime(e.target.value)}
                />
              </div>
            </div>
            <div style={styles.group}>
              <label style={styles.label}>Description</label>
              <textarea
                style={{ ...styles.input, height: '100px', resize: 'vertical' }}
                value={description}
                onChange={e => setDescription(e.target.value)}
                placeholder="Describe your shop..."
              />
            </div>
            <button style={styles.saveBtn} type="submit">
              Save Changes
            </button>
          </form>
        ) : (
          <div>
            <div style={styles.infoRow}>
              <span style={styles.infoKey}>Opening Time:</span>
              <span style={styles.infoValue}>{shop.opening_time || 'Not set'}</span>
            </div>
            <div style={styles.infoRow}>
              <span style={styles.infoKey}>Closing Time:</span>
              <span style={styles.infoValue}>{shop.closing_time || 'Not set'}</span>
            </div>
            <div style={styles.infoRow}>
              <span style={styles.infoKey}>Description:</span>
              <span style={styles.infoValue}>{shop.description || 'No description added'}</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

const styles = {
  loading: { textAlign: 'center', color: '#888', marginTop: '50px' },
  noShopBox: { backgroundColor: 'white', borderRadius: '12px', padding: '60px', textAlign: 'center', boxShadow: '0 2px 8px rgba(0,0,0,0.06)' },
  noShopTitle: { fontSize: '20px', color: '#333', margin: '0 0 10px 0' },
  noShopDesc: { fontSize: '14px', color: '#888' },
  pageHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' },
  pageTitle: { fontSize: '24px', color: '#16425b', marginBottom: '5px', fontWeight: 'bold' },
  pageSubtitle: { color: '#888', fontSize: '14px', margin: 0 },
  editBtn: { padding: '10px 20px', backgroundColor: '#16425b', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontSize: '13px', fontWeight: 'bold' },
  successMsg: { backgroundColor: '#e8f5e9', color: '#27ae60', padding: '12px 16px', borderRadius: '8px', marginBottom: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  errorMsg: { backgroundColor: '#fdecea', color: '#e74c3c', padding: '12px 16px', borderRadius: '8px', marginBottom: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  closeMsg: { background: 'none', border: 'none', cursor: 'pointer', fontSize: '18px', color: 'inherit' },
  shopCard: { backgroundColor: 'white', borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.06)', padding: '30px' },
  shopTop: { display: 'flex', alignItems: 'flex-start', gap: '20px', marginBottom: '25px', paddingBottom: '25px', borderBottom: '1px solid #f0f2f5' },
  logoBox: { display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px' },
  shopLogo: { width: '100px', height: '100px', borderRadius: '12px', objectFit: 'cover', border: '3px solid #16425b' },
  shopLogoPlaceholder: { width: '100px', height: '100px', borderRadius: '12px', backgroundColor: '#16425b', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '40px', fontWeight: 'bold' },
  uploadLabel: { display: 'inline-block', padding: '6px 14px', backgroundColor: '#f0f2f5', color: '#16425b', borderRadius: '6px', cursor: 'pointer', fontSize: '12px', fontWeight: 'bold' },
  shopBasic: { flex: 1 },
  shopName: { fontSize: '22px', fontWeight: 'bold', color: '#1a1a2e', margin: '0 0 10px 0' },
  categoryBadge: { backgroundColor: '#e8f0fe', color: '#16425b', padding: '4px 12px', borderRadius: '20px', fontSize: '12px', fontWeight: 'bold', marginRight: '8px' },
  statusBadge: { padding: '4px 12px', borderRadius: '20px', fontSize: '12px', fontWeight: 'bold' },
  detailsGrid: { display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '15px', marginBottom: '25px', paddingBottom: '25px', borderBottom: '1px solid #f0f2f5' },
  detailBox: { backgroundColor: '#f8f9fa', padding: '15px', borderRadius: '8px' },
  detailKey: { fontSize: '11px', color: '#888', margin: '0 0 5px 0', fontWeight: 'bold', textTransform: 'uppercase' },
  detailValue: { fontSize: '15px', color: '#333', fontWeight: 'bold', margin: 0 },
  editGrid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', marginBottom: '15px' },
  group: { marginBottom: '15px' },
  label: { display: 'block', marginBottom: '5px', fontWeight: 'bold', color: '#333', fontSize: '12px' },
  input: { width: '100%', padding: '10px 12px', borderRadius: '8px', border: '1px solid #ddd', fontSize: '13px', boxSizing: 'border-box' },
  saveBtn: { padding: '11px 30px', backgroundColor: '#16425b', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold', fontSize: '14px' },
  infoRow: { display: 'flex', gap: '15px', padding: '12px 0', borderBottom: '1px solid #f0f2f5' },
  infoKey: { fontSize: '13px', color: '#888', fontWeight: 'bold', minWidth: '130px' },
  infoValue: { fontSize: '13px', color: '#333' },
};

export default SOMyShop;