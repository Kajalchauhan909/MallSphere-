import React, { useState, useEffect } from 'react';
import API from '../../api/axios';

const SOOffers = () => {
  const [offers, setOffers] = useState([]);
  const [shop, setShop] = useState(null);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editItem, setEditItem] = useState(null);

  // Form states
  const [title, setTitle] = useState('');
  const [discountPercent, setDiscountPercent] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [status, setStatus] = useState('active');

  // ─── FETCH ────────────────────────────────────────────────
  const fetchData = async () => {
    try {
      const [shopRes, offersRes] = await Promise.all([
        API.get('/shops/myshop'),
        API.get('/offers/my'),
      ]);
      setShop(shopRes.data);
      setOffers(offersRes.data);
    } catch (err) {
      setError('Failed to fetch data');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchData(); }, []);

  // ─── OPEN ADD FORM ────────────────────────────────────────
  const openAddForm = () => {
    setEditItem(null);
    setTitle(''); setDiscountPercent('');
    setStartDate(''); setEndDate('');
    setStatus('active');
    setShowForm(true);
    setMessage(''); setError('');
  };

  // ─── SUBMIT ───────────────────────────────────────────────
  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage(''); setError('');
    try {
      const payload = {
        title,
        discount_percent: discountPercent,
        start_date: startDate,
        end_date: endDate,
        status,
        shop_id: shop?.shop_id,
      };
      if (editItem) {
        await API.put('/offers/' + editItem.offer_id, payload);
        setMessage('Offer updated successfully!');
      } else {
        await API.post('/offers', payload);
        setMessage('Offer added successfully!');
      }
      setShowForm(false);
      fetchData();
    } catch (err) {
      setError(err.response?.data?.message || 'Operation failed');
    }
  };

  // ─── EDIT ─────────────────────────────────────────────────
  const handleEdit = (offer) => {
    setEditItem(offer);
    setTitle(offer.title || '');
    setDiscountPercent(offer.discount_percent || '');
    setStartDate(offer.start_date?.split('T')[0] || '');
    setEndDate(offer.end_date?.split('T')[0] || '');
    setStatus(offer.status || 'active');
    setShowForm(true);
    setMessage(''); setError('');
  };

  // ─── DELETE ───────────────────────────────────────────────
  const handleDelete = async (id) => {
    if (!window.confirm('Delete this offer?')) return;
    try {
      await API.delete('/offers/' + id);
      setMessage('Offer deleted successfully!');
      fetchData();
    } catch (err) {
      setError('Failed to delete offer');
    }
  };

  if (loading) return <p style={styles.loading}>Loading offers...</p>;

  if (!shop) return (
    <div style={styles.noShopBox}>
      <h2 style={styles.noShopTitle}>No Shop Assigned</h2>
      <p style={styles.noShopDesc}>You need a shop to add offers.</p>
    </div>
  );

  return (
    <div>
      {/* Header */}
      <div style={styles.pageHeader}>
        <div>
          <h1 style={styles.pageTitle}>My Offers</h1>
          <p style={styles.pageSubtitle}>Manage offers for {shop.shop_name}</p>
        </div>
        <button style={styles.addBtn} onClick={openAddForm}>
          + Add Offer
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
          <p style={styles.summaryValue}>{offers.length}</p>
          <p style={styles.summaryLabel}>Total Offers</p>
        </div>
        <div style={{ ...styles.summaryCard, borderTop: '4px solid #27ae60' }}>
          <p style={styles.summaryValue}>{offers.filter(o => o.status === 'active').length}</p>
          <p style={styles.summaryLabel}>Active</p>
        </div>
        <div style={{ ...styles.summaryCard, borderTop: '4px solid #e94560' }}>
          <p style={styles.summaryValue}>{offers.filter(o => o.status === 'inactive').length}</p>
          <p style={styles.summaryLabel}>Inactive</p>
        </div>
        <div style={{ ...styles.summaryCard, borderTop: '4px solid #888' }}>
          <p style={styles.summaryValue}>{offers.filter(o => o.status === 'expired').length}</p>
          <p style={styles.summaryLabel}>Expired</p>
        </div>
      </div>

      {/* Form Modal */}
      {showForm && (
        <div style={styles.modalOverlay}>
          <div style={styles.modal}>
            <div style={styles.modalHeader}>
              <h3 style={styles.modalTitle}>
                {editItem ? 'Edit Offer' : 'Add New Offer'}
              </h3>
              <button style={styles.closeFormBtn} onClick={() => setShowForm(false)}>x</button>
            </div>
            <form onSubmit={handleSubmit}>
              <div style={styles.group}>
                <label style={styles.label}>Offer Title *</label>
                <input
                  style={styles.input}
                  value={title}
                  onChange={e => setTitle(e.target.value)}
                  placeholder="e.g. Summer Sale"
                  required
                />
              </div>
              <div style={styles.group}>
                <label style={styles.label}>Discount Percent *</label>
                <input
                  style={styles.input}
                  type="number"
                  min="1"
                  max="100"
                  value={discountPercent}
                  onChange={e => setDiscountPercent(e.target.value)}
                  placeholder="e.g. 20"
                  required
                />
              </div>
              <div style={styles.formRow}>
                <div style={styles.group}>
                  <label style={styles.label}>Start Date *</label>
                  <input
                    style={styles.input}
                    type="date"
                    value={startDate}
                    onChange={e => setStartDate(e.target.value)}
                    required
                  />
                </div>
                <div style={styles.group}>
                  <label style={styles.label}>End Date *</label>
                  <input
                    style={styles.input}
                    type="date"
                    value={endDate}
                    onChange={e => setEndDate(e.target.value)}
                    required
                  />
                </div>
              </div>
              <div style={styles.group}>
                <label style={styles.label}>Status</label>
                <select
                  style={styles.input}
                  value={status}
                  onChange={e => setStatus(e.target.value)}
                >
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                  <option value="expired">Expired</option>
                </select>
              </div>
              <div style={styles.formBtns}>
                <button style={styles.submitBtn} type="submit">
                  {editItem ? 'Update Offer' : 'Add Offer'}
                </button>
                <button style={styles.cancelBtn} type="button" onClick={() => setShowForm(false)}>
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Offers Grid */}
      {offers.length === 0 ? (
        <div style={styles.emptyBox}>
          <p style={styles.noData}>No offers yet. Click Add Offer to create one!</p>
        </div>
      ) : (
        <div style={styles.offersGrid}>
          {offers.map((offer) => (
            <div key={offer.offer_id} style={styles.offerCard}>
              <div style={styles.discountBadge}>
                {offer.discount_percent}% OFF
              </div>
              <h3 style={styles.offerTitle}>{offer.title}</h3>
              <p style={styles.offerDate}>From: {offer.start_date?.split('T')[0]}</p>
              <p style={styles.offerDate}>To: {offer.end_date?.split('T')[0]}</p>
              <div style={styles.cardFooter}>
                <span style={
                  offer.status === 'active'   ? styles.badgeActive   :
                  offer.status === 'inactive' ? styles.badgeInactive :
                  styles.badgeExpired
                }>
                  {offer.status}
                </span>
                <div style={styles.cardActions}>
                  <button style={styles.editBtn} onClick={() => handleEdit(offer)}>Edit</button>
                  <button style={styles.deleteBtn} onClick={() => handleDelete(offer.offer_id)}>Delete</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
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
  addBtn: { padding: '10px 18px', backgroundColor: '#16425b', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontSize: '14px', fontWeight: 'bold' },
  successMsg: { backgroundColor: '#e8f5e9', color: '#27ae60', padding: '12px 16px', borderRadius: '8px', marginBottom: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  errorMsg: { backgroundColor: '#fdecea', color: '#e74c3c', padding: '12px 16px', borderRadius: '8px', marginBottom: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  closeMsg: { background: 'none', border: 'none', cursor: 'pointer', fontSize: '18px', color: 'inherit' },
  summaryCards: { display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px', marginBottom: '20px' },
  summaryCard: { backgroundColor: 'white', padding: '20px', borderRadius: '10px', boxShadow: '0 2px 8px rgba(0,0,0,0.06)', textAlign: 'center' },
  summaryValue: { fontSize: '28px', fontWeight: 'bold', color: '#16425b', margin: 0 },
  summaryLabel: { fontSize: '13px', color: '#888', margin: '5px 0 0 0' },
  modalOverlay: { position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 },
  modal: { backgroundColor: 'white', borderRadius: '12px', padding: '30px', width: '480px', maxWidth: '95%', boxShadow: '0 10px 40px rgba(0,0,0,0.2)' },
  modalHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' },
  modalTitle: { fontSize: '18px', color: '#16425b', fontWeight: 'bold', margin: 0 },
  closeFormBtn: { background: 'none', border: 'none', fontSize: '20px', cursor: 'pointer', color: '#888' },
  formRow: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' },
  group: { marginBottom: '15px' },
  label: { display: 'block', marginBottom: '5px', fontWeight: 'bold', color: '#333', fontSize: '12px' },
  input: { width: '100%', padding: '10px 12px', borderRadius: '8px', border: '1px solid #ddd', fontSize: '13px', boxSizing: 'border-box' },
  formBtns: { display: 'flex', gap: '10px', marginTop: '10px' },
  submitBtn: { flex: 1, padding: '11px', backgroundColor: '#16425b', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold', fontSize: '14px' },
  cancelBtn: { flex: 1, padding: '11px', backgroundColor: '#f0f2f5', color: '#555', border: 'none', borderRadius: '8px', cursor: 'pointer', fontSize: '14px' },
  emptyBox: { backgroundColor: 'white', borderRadius: '10px', padding: '40px', textAlign: 'center' },
  noData: { color: '#888', fontSize: '14px' },
  offersGrid: { display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px' },
  offerCard: { backgroundColor: 'white', padding: '20px', borderRadius: '10px', boxShadow: '0 2px 8px rgba(0,0,0,0.06)' },
  discountBadge: { fontSize: '32px', fontWeight: 'bold', color: '#16425b', marginBottom: '8px' },
  offerTitle: { fontSize: '15px', color: '#333', margin: '0 0 8px 0', fontWeight: 'bold' },
  offerDate: { fontSize: '12px', color: '#aaa', margin: '0 0 4px 0' },
  cardFooter: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '15px' },
  cardActions: { display: 'flex', gap: '8px' },
  editBtn: { padding: '5px 12px', backgroundColor: '#e8f4f8', color: '#16425b', border: 'none', borderRadius: '5px', cursor: 'pointer', fontSize: '12px', fontWeight: 'bold' },
  deleteBtn: { padding: '5px 12px', backgroundColor: '#fdecea', color: '#e74c3c', border: 'none', borderRadius: '5px', cursor: 'pointer', fontSize: '12px', fontWeight: 'bold' },
  badgeActive:   { backgroundColor: '#e8f5e9', color: '#27ae60', padding: '3px 10px', borderRadius: '20px', fontSize: '11px', fontWeight: 'bold' },
  badgeInactive: { backgroundColor: '#fdecea', color: '#e74c3c', padding: '3px 10px', borderRadius: '20px', fontSize: '11px', fontWeight: 'bold' },
  badgeExpired:  { backgroundColor: '#f0f2f5', color: '#888',    padding: '3px 10px', borderRadius: '20px', fontSize: '11px', fontWeight: 'bold' },
};

export default SOOffers;