import React, { useState, useEffect } from 'react';
import API from '../../api/axios';
import { MdLocalOffer, MdStore, MdCalendarToday } from 'react-icons/md';

const COffers = () => {
  const [offers, setOffers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    const fetchOffers = async () => {
      try {
        const res = await API.get('/offers');
        setOffers(res.data);
      } catch (err) {
        console.log('Fetch error:', err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchOffers();
  }, []);

  const filteredOffers = offers.filter(o =>
    o.title?.toLowerCase().includes(search.toLowerCase()) ||
    o.shop_name?.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) return <p style={styles.loading}>Loading offers...</p>;

  return (
    <div style={styles.wrapper}>
      {/* Header */}
      <div style={styles.pageHeader}>
        <h1 style={styles.pageTitle}>Active Offers</h1>
        <p style={styles.pageSubtitle}>{offers.length} offers available right now</p>
      </div>

      {/* Search */}
      <div style={styles.searchBox}>
        <MdLocalOffer size={18} color="#e84118" style={{ marginRight: 8 }} />
        <input
          style={styles.searchInput}
          type="text"
          placeholder="Search offers or shop name..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
      </div>

      {/* Offers Grid */}
      {filteredOffers.length === 0 ? (
        <div style={styles.emptyBox}>
          <MdLocalOffer size={48} color="#ddd" />
          <h3 style={styles.emptyTitle}>No offers found</h3>
          <p style={styles.emptyDesc}>Check back later for new offers!</p>
        </div>
      ) : (
        <div style={styles.offersGrid}>
          {filteredOffers.map(offer => (
            <div key={offer.offer_id} style={styles.offerCard}>

              {/* Discount Circle */}
              <div style={styles.discountCircle}>
                <span style={styles.discountNum}>{offer.discount_percent}%</span>
                <span style={styles.discountOff}>OFF</span>
              </div>

              {/* Offer Info */}
              <div style={styles.offerInfo}>
                <h3 style={styles.offerTitle}>{offer.title}</h3>

                <div style={styles.metaRow}>
                  <MdStore size={14} color="#e84118" />
                  <span style={styles.metaText}>{offer.shop_name}</span>
                </div>

                <div style={styles.metaRow}>
                  <MdCalendarToday size={14} color="#e84118" />
                  <span style={styles.metaText}>
                    {offer.start_date?.split('T')[0]} to {offer.end_date?.split('T')[0]}
                  </span>
                </div>

                <div style={styles.validTag}>
                  Valid Offer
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
  wrapper: { padding: '30px 40px', maxWidth: '1200px', margin: '0 auto' },
  pageHeader: { marginBottom: '25px' },
  pageTitle: { fontSize: '28px', fontWeight: 'bold', color: '#1a1a2e', margin: '0 0 5px 0' },
  pageSubtitle: { fontSize: '14px', color: '#888', margin: 0 },
  searchBox: { display: 'flex', alignItems: 'center', backgroundColor: 'white', borderRadius: '30px', padding: '12px 20px', boxShadow: '0 2px 8px rgba(0,0,0,0.06)', marginBottom: '25px', maxWidth: '400px' },
  searchInput: { border: 'none', background: 'none', outline: 'none', fontSize: '14px', color: '#333', width: '100%' },
  emptyBox: { backgroundColor: 'white', borderRadius: '12px', padding: '60px', textAlign: 'center' },
  emptyTitle: { fontSize: '18px', color: '#333', margin: '15px 0 8px 0' },
  emptyDesc: { fontSize: '14px', color: '#888', margin: 0 },
  offersGrid: { display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px' },
  offerCard: { backgroundColor: 'white', borderRadius: '12px', padding: '20px', boxShadow: '0 2px 8px rgba(0,0,0,0.06)', display: 'flex', gap: '15px', alignItems: 'flex-start' },
  discountCircle: { width: '70px', height: '70px', borderRadius: '50%', background: 'linear-gradient(135deg, #e84118, #f39c12)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', flexShrink: 0 },
  discountNum: { fontSize: '20px', fontWeight: 'bold', color: 'white', lineHeight: 1 },
  discountOff: { fontSize: '10px', color: 'rgba(255,255,255,0.85)', fontWeight: 'bold' },
  offerInfo: { flex: 1 },
  offerTitle: { fontSize: '15px', fontWeight: 'bold', color: '#1a1a2e', margin: '0 0 10px 0' },
  metaRow: { display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '6px' },
  metaText: { fontSize: '12px', color: '#555' },
  validTag: { display: 'inline-block', backgroundColor: '#e8f5e9', color: '#27ae60', padding: '3px 10px', borderRadius: '20px', fontSize: '11px', fontWeight: 'bold', marginTop: '8px' },
};

export default COffers;