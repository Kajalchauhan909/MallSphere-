import React, { useState, useEffect } from 'react';
import API from '../../api/axios';

const CProfile = () => {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [editMode, setEditMode] = useState(false);

  // Form states
  const [custName, setCustName] = useState('');
  const [custPhone, setCustPhone] = useState('');

  // ─── FETCH ────────────────────────────────────────────────
  const fetchProfile = async () => {
    try {
      const res = await API.get('/customers/me');
      setProfile(res.data);
      setCustName(res.data.customer_name);
      setCustPhone(res.data.customer_phone);
    } catch (err) {
      setError('Failed to load profile');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchProfile(); }, []);

  // ─── UPDATE ───────────────────────────────────────────────
  const handleUpdate = async (e) => {
    e.preventDefault();
    setMessage(''); setError('');
    try {
      await API.put('/customers/me', {
        customer_name: custName,
        customer_phone: custPhone,
      });
      setMessage('Profile updated successfully!');
      setEditMode(false);
      fetchProfile();
    } catch (err) {
      setError('Failed to update profile');
    }
  };

  if (loading) return <p style={styles.loading}>Loading profile...</p>;

  return (
    <div style={styles.wrapper}>
      {/* Header */}
      <div style={styles.pageHeader}>
        <h1 style={styles.pageTitle}>My Profile</h1>
        <p style={styles.pageSubtitle}>View and update your profile</p>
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

      <div style={styles.profileGrid}>

        {/* Avatar Card */}
        <div style={styles.avatarCard}>
          <div style={styles.avatarBox}>
            {profile?.customer_name?.charAt(0).toUpperCase() || 'C'}
          </div>
          <h2 style={styles.avatarName}>{profile?.customer_name}</h2>
          <span style={styles.roleBadge}>Customer</span>
          <div style={styles.avatarDetails}>
            <p style={styles.avatarDetail}>📧 {profile?.customer_email}</p>
            <p style={styles.avatarDetail}>📞 {profile?.customer_phone || 'Not set'}</p>
          </div>
        </div>

        {/* Details Card */}
        <div style={styles.detailsCard}>
          <div style={styles.cardHeader}>
            <h3 style={styles.sectionTitle}>Profile Details</h3>
            <button
              style={styles.editBtn}
              onClick={() => setEditMode(!editMode)}
            >
              {editMode ? 'Cancel' : 'Edit Profile'}
            </button>
          </div>

          {editMode ? (
            <form onSubmit={handleUpdate}>
              <div style={styles.group}>
                <label style={styles.label}>Full Name</label>
                <input
                  style={styles.input}
                  value={custName}
                  onChange={e => setCustName(e.target.value)}
                  required
                />
              </div>
              <div style={styles.group}>
                <label style={styles.label}>Phone</label>
                <input
                  style={styles.input}
                  value={custPhone}
                  onChange={e => setCustPhone(e.target.value)}
                />
              </div>
              <div style={styles.group}>
                <label style={styles.label}>Email (cannot be changed)</label>
                <input
                  style={{ ...styles.input, backgroundColor: '#f8f8f8', color: '#888' }}
                  value={profile?.customer_email}
                  disabled
                />
              </div>
              <button style={styles.saveBtn} type="submit">
                Save Changes
              </button>
            </form>
          ) : (
            <div>
              <div style={styles.detailRow}>
                <span style={styles.detailKey}>Full Name</span>
                <span style={styles.detailValue}>{profile?.customer_name}</span>
              </div>
              <div style={styles.detailRow}>
                <span style={styles.detailKey}>Email</span>
                <span style={styles.detailValue}>{profile?.customer_email}</span>
              </div>
              <div style={styles.detailRow}>
                <span style={styles.detailKey}>Phone</span>
                <span style={styles.detailValue}>{profile?.customer_phone || 'Not set'}</span>
              </div>
              <div style={styles.detailRow}>
                <span style={styles.detailKey}>Role</span>
                <span style={styles.detailValue}>
                  <span style={styles.roleBadge}>Customer</span>
                </span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const styles = {
  loading: { textAlign: 'center', color: '#888', marginTop: '50px' },
  wrapper: { padding: '30px 40px', maxWidth: '1200px', margin: '0 auto' },
  pageHeader: { marginBottom: '25px' },
  pageTitle: { fontSize: '28px', fontWeight: 'bold', color: '#1a1a2e', margin: '0 0 5px 0' },
  pageSubtitle: { fontSize: '14px', color: '#888', margin: 0 },
  successMsg: { backgroundColor: '#e8f5e9', color: '#27ae60', padding: '12px 16px', borderRadius: '8px', marginBottom: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  errorMsg: { backgroundColor: '#fdecea', color: '#e74c3c', padding: '12px 16px', borderRadius: '8px', marginBottom: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  closeMsg: { background: 'none', border: 'none', cursor: 'pointer', fontSize: '18px', color: 'inherit' },
  profileGrid: { display: 'grid', gridTemplateColumns: '260px 1fr', gap: '25px' },
  avatarCard: { backgroundColor: 'white', borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.06)', padding: '30px 20px', textAlign: 'center' },
  avatarBox: { width: '100px', height: '100px', borderRadius: '50%', backgroundColor: '#e84118', color: 'white', fontSize: '40px', fontWeight: 'bold', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 15px auto' },
  avatarName: { fontSize: '18px', color: '#333', fontWeight: 'bold', margin: '0 0 8px 0' },
  roleBadge: { backgroundColor: '#fff3f0', color: '#e84118', padding: '3px 12px', borderRadius: '20px', fontSize: '12px', fontWeight: 'bold' },
  avatarDetails: { marginTop: '20px', textAlign: 'left' },
  avatarDetail: { fontSize: '13px', color: '#555', margin: '8px 0' },
  detailsCard: { backgroundColor: 'white', borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.06)', padding: '30px' },
  cardHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '25px' },
  sectionTitle: { fontSize: '16px', color: '#1a1a2e', fontWeight: 'bold', margin: 0 },
  editBtn: { padding: '8px 18px', backgroundColor: '#e84118', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontSize: '13px', fontWeight: 'bold' },
  detailRow: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 0', borderBottom: '1px solid #f0f2f5' },
  detailKey: { fontSize: '13px', color: '#888', fontWeight: 'bold' },
  detailValue: { fontSize: '14px', color: '#333' },
  group: { marginBottom: '18px' },
  label: { display: 'block', fontSize: '12px', fontWeight: 'bold', color: '#555', marginBottom: '6px' },
  input: { width: '100%', padding: '10px 14px', borderRadius: '8px', border: '1px solid #ddd', fontSize: '14px', boxSizing: 'border-box', outline: 'none' },
  saveBtn: { padding: '11px 30px', backgroundColor: '#e84118', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontSize: '14px', fontWeight: 'bold' },
};

export default CProfile;