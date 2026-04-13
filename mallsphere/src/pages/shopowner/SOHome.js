import React, { useState, useEffect } from 'react';
import API from '../../api/axios';
import { MdStore, MdLocalOffer, MdAssignment, MdStar } from 'react-icons/md';

const SOHome = ({ setActive }) => {
  const [shop, setShop] = useState(null);
  const [offers, setOffers] = useState([]);
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [ownerProfile, setOwnerProfile] = useState(null);

  useEffect(() => {
    const fetchAll = async () => {
      try {
        const [profileRes, appsRes, offersRes] = await Promise.all([
          API.get('/auth/shopowner/profile'),
          API.get('/applications/my'),
          API.get('/offers'),
        ]);
        setOwnerProfile(profileRes.data);
        setApplications(appsRes.data);
        setOffers(offersRes.data);

        // Get shop for this owner
        const shopsRes = await API.get('/shops/myshop');
        setShop(shopsRes.data);
      } catch (err) {
        console.log('Fetch error:', err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchAll();
  }, []);

  const stats = [
    {
      label: 'My Shop',
      value: shop ? 1 : 0,
      icon: <MdStore size={28} />,
      color: '#16425b',
      key: 'myshop',
      desc: shop ? shop.shop_name : 'No shop yet'
    },
    {
      label: 'Active Offers',
      value: offers.filter(o => o.status === 'active').length,
      icon: <MdLocalOffer size={28} />,
      color: '#27ae60',
      key: 'offers',
      desc: 'Running offers'
    },
    {
      label: 'Applications',
      value: applications.length,
      icon: <MdAssignment size={28} />,
      color: '#f39c12',
      key: 'application',
      desc: applications.filter(a => a.status === 'pending').length + ' pending'
    },
    {
      label: 'Total Offers',
      value: offers.length,
      icon: <MdStar size={28} />,
      color: '#8e44ad',
      key: 'offers',
      desc: 'All time offers'
    },
  ];

  if (loading) return <p style={styles.loading}>Loading dashboard...</p>;

  return (
    <div>
      {/* Welcome */}
      <div style={styles.welcomeBox}>
        <div>
          <h1 style={styles.pageTitle}>
            Welcome, {ownerProfile?.owner_name || 'Shop Owner'} 
          </h1>
          <p style={styles.pageSubtitle}>
            Here is your MallSphere shop summary.
          </p>
        </div>
      </div>

      {/* Stats */}
      <div style={styles.statsGrid}>
        {stats.map((stat, i) => (
          <div
            key={i}
            style={{ ...styles.statCard, borderTop: '4px solid ' + stat.color }}
            onClick={() => setActive(stat.key)}
          >
            <div style={{ ...styles.statIcon, color: stat.color }}>
              {stat.icon}
            </div>
            <div style={{ flex: 1 }}>
              <p style={styles.statValue}>{stat.value}</p>
              <p style={styles.statLabel}>{stat.label}</p>
              <p style={styles.statDesc}>{stat.desc}</p>
            </div>
            <p style={styles.viewBtn}>View →</p>
          </div>
        ))}
      </div>

      {/* Shop Info Card */}
      {shop ? (
        <div style={styles.shopCard}>
          <div style={styles.shopCardHeader}>
            <h2 style={styles.sectionTitle}>My Shop</h2>
            <button style={styles.manageBtn} onClick={() => setActive('myshop')}>
              Manage Shop
            </button>
          </div>
          <div style={styles.shopInfo}>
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
            <div style={styles.shopDetails}>
              <h3 style={styles.shopName}>{shop.shop_name}</h3>
              <p style={styles.shopCategory}>{shop.category}</p>
              <p style={styles.shopDesc}>{shop.description || 'No description'}</p>
              <div style={styles.shopMeta}>
                <span style={styles.metaItem}>Floor {shop.floor_no}</span>
                <span style={styles.metaItem}>Slot {shop.slot_no}</span>
                <span style={styles.metaItem}>Rs.{shop.rent_amount}/mo</span>
                <span style={{
                  ...styles.statusBadge,
                  backgroundColor: shop.status === 'active' ? '#e8f5e9' : '#fff8e1',
                  color: shop.status === 'active' ? '#27ae60' : '#f39c12',
                }}>
                  {shop.status}
                </span>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div style={styles.noShopCard}>
          <MdStore size={48} color="#ddd" />
          <h3 style={styles.noShopTitle}>No Slot Yet</h3>
          <p style={styles.noShopDesc}>You don't have a slop assigned yet. Apply for one!</p>
          <button style={styles.applyBtn} onClick={() => setActive('application')}>
            Apply for Slot 
          </button>
        </div>
      )}

      {/* Recent Applications */}
      {applications.length > 0 && (
        <div style={styles.tableCard}>
          <h2 style={styles.sectionTitle}>My Applications</h2>
          <table style={styles.table}>
            <thead>
              <tr style={styles.tableHead}>
                <th style={styles.th}>#</th>
                <th style={styles.th}>Shop Name</th>
                <th style={styles.th}>Category</th>
                <th style={styles.th}>Status</th>
              </tr>
            </thead>
            <tbody>
              {applications.slice(0, 5).map((app, i) => (
                <tr key={app.application_id} style={styles.tableRow}>
                  <td style={styles.td}>{i + 1}</td>
                  <td style={styles.td}><b>{app.shop_name}</b></td>
                  <td style={styles.td}>{app.category}</td>
                  <td style={styles.td}>
                    <span style={
                      app.status === 'pending'  ? styles.badgePending  :
                      app.status === 'approved' ? styles.badgeApproved :
                      styles.badgeRejected
                    }>
                      {app.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

const styles = {
  loading: { textAlign: 'center', color: '#888', marginTop: '50px' },
  welcomeBox: { marginBottom: '25px' },
  pageTitle: { fontSize: '24px', color: '#16425b', marginBottom: '5px', fontWeight: 'bold' },
  pageSubtitle: { color: '#888', fontSize: '14px', margin: 0 },
  statsGrid: { display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px', marginBottom: '25px' },
  statCard: { backgroundColor: 'white', padding: '20px', borderRadius: '10px', boxShadow: '0 2px 8px rgba(0,0,0,0.06)', display: 'flex', alignItems: 'flex-start', gap: '15px', cursor: 'pointer', position: 'relative' },
  statIcon: { marginTop: '3px' },
  statValue: { fontSize: '24px', fontWeight: 'bold', color: '#1a1a2e', margin: '0 0 2px 0' },
  statLabel: { fontSize: '12px', color: '#888', margin: '0 0 2px 0' },
  statDesc: { fontSize: '11px', color: '#aaa', margin: 0 },
  viewBtn: { position: 'absolute', bottom: '10px', right: '12px', fontSize: '11px', color: '#aaa', margin: 0 },
  shopCard: { backgroundColor: 'white', borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.06)', padding: '25px', marginBottom: '25px' },
  shopCardHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' },
  sectionTitle: { fontSize: '18px', color: '#16425b', fontWeight: 'bold', margin: 0 },
  manageBtn: { padding: '8px 18px', backgroundColor: '#16425b', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontSize: '13px', fontWeight: 'bold' },
  shopInfo: { display: 'flex', gap: '20px', alignItems: 'flex-start' },
  shopLogo: { width: '80px', height: '80px', borderRadius: '12px', objectFit: 'cover', border: '2px solid #16425b', flexShrink: 0 },
  shopLogoPlaceholder: { width: '80px', height: '80px', borderRadius: '12px', backgroundColor: '#16425b', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '32px', fontWeight: 'bold', flexShrink: 0 },
  shopDetails: { flex: 1 },
  shopName: { fontSize: '18px', fontWeight: 'bold', color: '#1a1a2e', margin: '0 0 5px 0' },
  shopCategory: { fontSize: '13px', color: '#888', margin: '0 0 8px 0' },
  shopDesc: { fontSize: '13px', color: '#555', margin: '0 0 12px 0' },
  shopMeta: { display: 'flex', gap: '10px', flexWrap: 'wrap', alignItems: 'center' },
  metaItem: { fontSize: '12px', backgroundColor: '#f0f2f5', color: '#555', padding: '3px 10px', borderRadius: '20px' },
  statusBadge: { fontSize: '12px', padding: '3px 10px', borderRadius: '20px', fontWeight: 'bold' },
  noShopCard: { backgroundColor: 'white', borderRadius: '12px', padding: '40px', textAlign: 'center', boxShadow: '0 2px 8px rgba(0,0,0,0.06)', marginBottom: '25px' },
  noShopTitle: { fontSize: '18px', color: '#333', margin: '15px 0 8px 0' },
  noShopDesc: { fontSize: '14px', color: '#888', margin: '0 0 20px 0' },
  applyBtn: { padding: '10px 25px', backgroundColor: '#16425b', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontSize: '14px', fontWeight: 'bold' },
  tableCard: { backgroundColor: 'white', borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.06)', padding: '25px' },
  table: { width: '100%', borderCollapse: 'collapse', marginTop: '15px' },
  tableHead: { backgroundColor: '#16425b' },
  th: { padding: '12px 16px', textAlign: 'left', color: 'white', fontSize: '13px', fontWeight: 'bold' },
  tableRow: { borderBottom: '1px solid #f0f2f5' },
  td: { padding: '12px 16px', fontSize: '13px', color: '#333' },
  badgePending:  { backgroundColor: '#fff8e1', color: '#f39c12', padding: '3px 10px', borderRadius: '20px', fontSize: '11px', fontWeight: 'bold' },
  badgeApproved: { backgroundColor: '#e8f5e9', color: '#27ae60', padding: '3px 10px', borderRadius: '20px', fontSize: '11px', fontWeight: 'bold' },
  badgeRejected: { backgroundColor: '#fdecea', color: '#e74c3c', padding: '3px 10px', borderRadius: '20px', fontSize: '11px', fontWeight: 'bold' },
};

export default SOHome;