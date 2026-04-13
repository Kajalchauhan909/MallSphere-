import React, { useState, useEffect } from 'react';
import API from '../../api/axios';
import { MdSearch, MdLocationOn, MdAccessTime } from 'react-icons/md';

const CShops = () => {
  const [shops, setShops] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');
  const [filterFloor, setFilterFloor] = useState('all');

  const categories = ['all', 'Food & Beverage', 'Fashion', 'Electronics', 'Beauty', 'Sports', 'Books', 'Toys', 'Jewelry', 'Other'];

  useEffect(() => {
    const fetchShops = async () => {
      try {
        const res = await API.get('/shops/public');
        setShops(res.data);
      } catch (err) {
        console.log('Fetch error:', err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchShops();
  }, []);

  // Get unique floors
  const floors = ['all', ...new Set(shops.map(s => s.floor_no))].sort();

  // Filter shops
  const filteredShops = shops.filter(shop => {
    const matchSearch = shop.shop_name?.toLowerCase().includes(search.toLowerCase()) ||
      shop.category?.toLowerCase().includes(search.toLowerCase());
    const matchCategory = filterCategory === 'all' || shop.category === filterCategory;
    const matchFloor = filterFloor === 'all' || shop.floor_no === parseInt(filterFloor);
    return matchSearch && matchCategory && matchFloor;
  });

  if (loading) return <p style={styles.loading}>Loading shops...</p>;

  return (
    <div style={styles.wrapper}>
      {/* Header */}
      <div style={styles.pageHeader}>
        <h1 style={styles.pageTitle}>All Shops</h1>
        <p style={styles.pageSubtitle}>{shops.length} shops available in MallSphere</p>
      </div>

      {/* Search + Filter Bar */}
      <div style={styles.filterSection}>
        {/* Search */}
        <div style={styles.searchBox}>
          <MdSearch size={20} color="#888" style={{ marginRight: 8 }} />
          <input
            style={styles.searchInput}
            type="text"
            placeholder="Search shops..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>

        {/* Category Filter */}
        <div style={styles.filterScroll}>
          {categories.map(cat => (
            <button
              key={cat}
              style={filterCategory === cat ? styles.filterBtnActive : styles.filterBtn}
              onClick={() => setFilterCategory(cat)}
            >
              {cat === 'all' ? 'All Categories' : cat}
            </button>
          ))}
        </div>

        {/* Floor Filter */}
        <div style={styles.floorFilter}>
          <span style={styles.floorLabel}>Floor:</span>
          {floors.map(floor => (
            <button
              key={floor}
              style={filterFloor === String(floor) ? styles.filterBtnActive : styles.filterBtn}
              onClick={() => setFilterFloor(String(floor))}
            >
              {floor === 'all' ? 'All' : floor === 0 ? 'Ground' : 'Floor ' + floor}
            </button>
          ))}
        </div>
      </div>

      {/* Results Count */}
      <p style={styles.resultsCount}>
        Showing {filteredShops.length} of {shops.length} shops
      </p>

      {/* Shops Grid */}
      {filteredShops.length === 0 ? (
        <div style={styles.emptyBox}>
          <MdSearch size={48} color="#ddd" />
          <h3 style={styles.emptyTitle}>No shops found</h3>
          <p style={styles.emptyDesc}>Try changing your search or filters</p>
        </div>
      ) : (
        <div style={styles.shopsGrid}>
          {filteredShops.map(shop => (
            <div key={shop.shop_id} style={styles.shopCard}>

              {/* Logo */}
              <div style={styles.logoSection}>
                {shop.logo ? (
                  <img
                    src={'http://localhost:5000/uploads/' + shop.logo}
                    alt="logo"
                    style={styles.shopLogo}
                  />
                ) : (
                  <div style={styles.shopLogoPlaceholder}>
                    {shop.shop_name?.charAt(0).toUpperCase()}
                  </div>
                )}
                <span style={styles.categoryBadge}>{shop.category}</span>
              </div>

              {/* Info */}
              <div style={styles.shopInfo}>
                <h3 style={styles.shopName}>{shop.shop_name}</h3>
                {shop.description && (
                  <p style={styles.shopDesc}>{shop.description}</p>
                )}

                <div style={styles.shopMeta}>
                  <div style={styles.metaItem}>
                    <MdLocationOn size={14} color="#e84118" />
                    <span>
                      {shop.floor_no === 0 ? 'Ground Floor' : 'Floor ' + shop.floor_no} • Slot {shop.slot_no}
                    </span>
                  </div>
                  {shop.opening_time && (
                    <div style={styles.metaItem}>
                      <MdAccessTime size={14} color="#e84118" />
                      <span>{shop.opening_time} - {shop.closing_time}</span>
                    </div>
                  )}
                </div>

                <div style={styles.ownerRow}>
                  <span style={styles.ownerText}>Owner: {shop.owner_name}</span>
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
  filterSection: { backgroundColor: 'white', borderRadius: '12px', padding: '20px', boxShadow: '0 2px 8px rgba(0,0,0,0.06)', marginBottom: '20px' },
  searchBox: { display: 'flex', alignItems: 'center', backgroundColor: '#f8f8f8', borderRadius: '30px', padding: '10px 18px', marginBottom: '15px' },
  searchInput: { border: 'none', background: 'none', outline: 'none', fontSize: '14px', color: '#333', width: '100%' },
  filterScroll: { display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '12px' },
  floorFilter: { display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' },
  floorLabel: { fontSize: '13px', fontWeight: 'bold', color: '#555' },
  filterBtn: { padding: '6px 14px', backgroundColor: '#f8f8f8', color: '#555', border: 'none', borderRadius: '20px', cursor: 'pointer', fontSize: '12px' },
  filterBtnActive: { padding: '6px 14px', backgroundColor: '#e84118', color: 'white', border: 'none', borderRadius: '20px', cursor: 'pointer', fontSize: '12px', fontWeight: 'bold' },
  resultsCount: { fontSize: '13px', color: '#888', marginBottom: '15px' },
  emptyBox: { backgroundColor: 'white', borderRadius: '12px', padding: '60px', textAlign: 'center' },
  emptyTitle: { fontSize: '18px', color: '#333', margin: '15px 0 8px 0' },
  emptyDesc: { fontSize: '14px', color: '#888', margin: 0 },
  shopsGrid: { display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px' },
  shopCard: { backgroundColor: 'white', borderRadius: '12px', overflow: 'hidden', boxShadow: '0 2px 8px rgba(0,0,0,0.06)' },
  logoSection: { position: 'relative', backgroundColor: '#fff3f0', padding: '20px', display: 'flex', justifyContent: 'center' },
  shopLogo: { width: '80px', height: '80px', borderRadius: '12px', objectFit: 'cover', border: '3px solid white', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' },
  shopLogoPlaceholder: { width: '80px', height: '80px', borderRadius: '12px', backgroundColor: '#e84118', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '32px', fontWeight: 'bold' },
  categoryBadge: { position: 'absolute', top: '10px', right: '10px', backgroundColor: 'white', color: '#e84118', padding: '3px 10px', borderRadius: '20px', fontSize: '11px', fontWeight: 'bold' },
  shopInfo: { padding: '15px' },
  shopName: { fontSize: '16px', fontWeight: 'bold', color: '#1a1a2e', margin: '0 0 6px 0' },
  shopDesc: { fontSize: '12px', color: '#888', margin: '0 0 10px 0', lineHeight: '1.5' },
  shopMeta: { display: 'flex', flexDirection: 'column', gap: '5px', marginBottom: '10px' },
  metaItem: { display: 'flex', alignItems: 'center', gap: '5px', fontSize: '12px', color: '#555' },
  ownerRow: { borderTop: '1px solid #f0f2f5', paddingTop: '10px', marginTop: '5px' },
  ownerText: { fontSize: '12px', color: '#aaa' },
};

export default CShops;