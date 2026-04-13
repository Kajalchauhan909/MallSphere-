import React, { useState, useEffect } from 'react';
import API from '../../api/axios';

const Offers = () => {
  const [offers, setOffers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');

  // ─── FETCH ────────────────────────────────────────────────
  const fetchOffers = async () => {
    try {
      const res = await API.get('/offers/all');
      setOffers(res.data);
    } catch (err) {
      setError('Failed to fetch offers');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchOffers(); }, []);

  // ─── UPDATE STATUS ────────────────────────────────────────
  const handleStatusChange = async (id, status) => {
    try {
      await API.put('/offers/' + id, { status });
      setMessage('Offer status updated!');
      fetchOffers();
    } catch (err) {
      setError('Failed to update offer status');
    }
  };

  // ─── DELETE ───────────────────────────────────────────────
  const handleDelete = async (id) => {
    if (!window.confirm('Delete this offer?')) return;
    try {
      await API.delete('/offers/' + id);
      setMessage('Offer deleted successfully!');
      fetchOffers();
    } catch (err) {
      setError('Failed to delete offer');
    }
  };

  // ─── FILTER ───────────────────────────────────────────────
  const filteredOffers = filterStatus === 'all'
    ? offers
    : offers.filter(o => o.status === filterStatus);

  if (loading) return <p style={styles.loading}>Loading offers...</p>;

  return (
    <div>
      {/* Header */}
      <div style={styles.pageHeader}>
        <div>
          <h1 style={styles.pageTitle}>Offers</h1>
          <p style={styles.pageSubtitle}>View and manage all shop offers</p>
        </div>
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
          <p style={styles.summaryValue}>
            {offers.filter(o => o.status === 'active').length}
          </p>
          <p style={styles.summaryLabel}>Active</p>
        </div>
        <div style={{ ...styles.summaryCard, borderTop: '4px solid #e94560' }}>
          <p style={styles.summaryValue}>
            {offers.filter(o => o.status === 'inactive').length}
          </p>
          <p style={styles.summaryLabel}>Inactive</p>
        </div>
        <div style={{ ...styles.summaryCard, borderTop: '4px solid #888' }}>
          <p style={styles.summaryValue}>
            {offers.filter(o => o.status === 'expired').length}
          </p>
          <p style={styles.summaryLabel}>Expired</p>
        </div>
      </div>

      {/* Filter */}
      <div style={styles.filterBar}>
        <span style={styles.filterLabel}>Filter:</span>
        {['all', 'active', 'inactive', 'expired'].map(f => (
          <button
            key={f}
            style={filterStatus === f ? styles.filterBtnActive : styles.filterBtn}
            onClick={() => setFilterStatus(f)}
          >
            {f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        ))}
      </div>

      {/* Offers Grid */}
      {filteredOffers.length === 0 ? (
        <div style={styles.emptyBox}>
          <p style={styles.noData}>No offers found.</p>
        </div>
      ) : (
        <div style={styles.offersGrid}>
          {filteredOffers.map((offer) => (
            <div key={offer.offer_id} style={styles.offerCard}>

              {/* Discount Badge */}
              <div style={styles.discountBadge}>
                {offer.discount_percent}% OFF
              </div>

              {/* Offer Info */}
              <h3 style={styles.offerTitle}>{offer.title}</h3>
              <p style={styles.offerShop}>Shop: {offer.shop_name}</p>
              <p style={styles.offerDate}>
                From: {offer.start_date ? offer.start_date.split('T')[0] : 'N/A'}
              </p>
              <p style={styles.offerDate}>
                To: {offer.end_date ? offer.end_date.split('T')[0] : 'N/A'}
              </p>

              {/* Status Badge */}
              <div style={styles.cardFooter}>
                <span style={
                  offer.status === 'active'   ? styles.badgeActive   :
                  offer.status === 'inactive' ? styles.badgeInactive :
                  styles.badgeExpired
                }>
                  {offer.status}
                </span>

                {/* Actions */}
                <div style={styles.actions}>
                  <select
                    style={styles.statusSelect}
                    value={offer.status}
                    onChange={(e) => handleStatusChange(offer.offer_id, e.target.value)}
                  >
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                    <option value="expired">Expired</option>
                  </select>
                  <button
                    style={styles.deleteBtn}
                    onClick={() => handleDelete(offer.offer_id)}
                  >
                    Delete
                  </button>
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
  pageHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' },
  pageTitle: { fontSize: '24px', color: '#16425b', marginBottom: '5px', fontWeight: 'bold' },
  pageSubtitle: { color: '#888', fontSize: '14px', margin: 0 },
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
  emptyBox: { backgroundColor: 'white', borderRadius: '10px', padding: '40px', textAlign: 'center' },
  noData: { color: '#888', fontSize: '14px' },
  offersGrid: { display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px' },
  offerCard: { backgroundColor: 'white', padding: '20px', borderRadius: '10px', boxShadow: '0 2px 8px rgba(0,0,0,0.06)' },
  discountBadge: { fontSize: '28px', fontWeight: 'bold', color: '#16425b', marginBottom: '10px' },
  offerTitle: { fontSize: '15px', color: '#333', margin: '0 0 8px 0', fontWeight: 'bold' },
  offerShop: { fontSize: '13px', color: '#888', margin: '0 0 5px 0' },
  offerDate: { fontSize: '12px', color: '#aaa', margin: '0 0 3px 0' },
  cardFooter: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '15px' },
  actions: { display: 'flex', gap: '8px', alignItems: 'center' },
  statusSelect: { padding: '5px 8px', borderRadius: '5px', border: '1px solid #ddd', fontSize: '12px', cursor: 'pointer' },
  deleteBtn: { padding: '5px 12px', backgroundColor: '#fdecea', color: '#e74c3c', border: 'none', borderRadius: '5px', cursor: 'pointer', fontSize: '12px', fontWeight: 'bold' },
  badgeActive:   { backgroundColor: '#e8f5e9', color: '#27ae60', padding: '3px 10px', borderRadius: '20px', fontSize: '11px', fontWeight: 'bold' },
  badgeInactive: { backgroundColor: '#fdecea', color: '#e74c3c', padding: '3px 10px', borderRadius: '20px', fontSize: '11px', fontWeight: 'bold' },
  badgeExpired:  { backgroundColor: '#f0f2f5', color: '#888',    padding: '3px 10px', borderRadius: '20px', fontSize: '11px', fontWeight: 'bold' },
};

export default Offers;