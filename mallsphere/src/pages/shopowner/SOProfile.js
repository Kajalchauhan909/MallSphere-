import React, { useState, useEffect } from 'react';
import API from '../../api/axios';

const SOProfile = () => {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [editMode, setEditMode] = useState(false);

  // Form states
  const [ownerName, setOwnerName] = useState('');
  const [ownerPhone, setOwnerPhone] = useState('');
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassForm, setShowPassForm] = useState(false);

  // ─── FETCH ────────────────────────────────────────────────
  const fetchProfile = async () => {
    try {
      const res = await API.get('/auth/shopowner/profile');
      setProfile(res.data);
      setOwnerName(res.data.owner_name);
      setOwnerPhone(res.data.owner_phone);
    } catch (err) {
      setError('Failed to load profile');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchProfile(); }, []);

  // ─── UPDATE PROFILE ───────────────────────────────────────
  const handleUpdate = async (e) => {
    e.preventDefault();
    setMessage(''); setError('');
    try {
      await API.put('/auth/shopowner/profile', {
        owner_name: ownerName,
        owner_phone: ownerPhone,
      });
      setMessage('Profile updated successfully!');
      setEditMode(false);
      fetchProfile();
    } catch (err) {
      setError('Failed to update profile');
    }
  };

  // ─── CHANGE PASSWORD ──────────────────────────────────────
  const handleChangePassword = async (e) => {
    e.preventDefault();
    setMessage(''); setError('');
    if (newPassword !== confirmPassword) {
      setError('New passwords do not match!');
      return;
    }
    try {
      await API.put('/auth/shopowner/change-password', {
        old_password: oldPassword,
        new_password: newPassword,
      });
      setMessage('Password changed successfully!');
      setShowPassForm(false);
      setOldPassword(''); setNewPassword(''); setConfirmPassword('');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to change password');
    }
  };

  if (loading) return <p style={styles.loading}>Loading profile...</p>;

  return (
    <div>
      {/* Header */}
      <div style={styles.pageHeader}>
        <div>
          <h1 style={styles.pageTitle}>My Profile</h1>
          <p style={styles.pageSubtitle}>View and update your profile</p>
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

      <div style={styles.profileGrid}>

        {/* ── LEFT: Avatar Card ── */}
        <div style={styles.avatarCard}>
          <div style={styles.avatarBox}>
            {profile?.owner_name?.charAt(0).toUpperCase() || 'S'}
          </div>
          <h2 style={styles.avatarName}>{profile?.owner_name}</h2>
          <span style={styles.roleBadge}>Shop Owner</span>
          <div style={styles.avatarDetails}>
            <p style={styles.avatarDetail}>📧 {profile?.owner_email}</p>
            <p style={styles.avatarDetail}>📞 {profile?.owner_phone || 'Not set'}</p>
          </div>
        </div>

        {/* ── RIGHT: Details Card ── */}
        <div style={styles.detailsCard}>

          {/* Profile Details */}
          <div style={styles.cardSection}>
            <div style={styles.sectionHeader}>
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
                    value={ownerName}
                    onChange={e => setOwnerName(e.target.value)}
                    required
                  />
                </div>
                <div style={styles.group}>
                  <label style={styles.label}>Phone</label>
                  <input
                    style={styles.input}
                    value={ownerPhone}
                    onChange={e => setOwnerPhone(e.target.value)}
                  />
                </div>
                <div style={styles.group}>
                  <label style={styles.label}>Email (cannot be changed)</label>
                  <input
                    style={{ ...styles.input, backgroundColor: '#f0f2f5', color: '#888' }}
                    value={profile?.owner_email}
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
                  <span style={styles.detailValue}>{profile?.owner_name}</span>
                </div>
                <div style={styles.detailRow}>
                  <span style={styles.detailKey}>Email</span>
                  <span style={styles.detailValue}>{profile?.owner_email}</span>
                </div>
                <div style={styles.detailRow}>
                  <span style={styles.detailKey}>Phone</span>
                  <span style={styles.detailValue}>{profile?.owner_phone || 'Not set'}</span>
                </div>
                <div style={styles.detailRow}>
                  <span style={styles.detailKey}>Role</span>
                  <span style={styles.detailValue}>
                    <span style={styles.roleBadge}>Shop Owner</span>
                  </span>
                </div>
              </div>
            )}
          </div>

          <div style={styles.divider}></div>

          {/* Change Password */}
          <div style={styles.cardSection}>
            <div style={styles.sectionHeader}>
              <h3 style={styles.sectionTitle}>Change Password</h3>
              <button
                style={styles.editBtn}
                onClick={() => setShowPassForm(!showPassForm)}
              >
                {showPassForm ? 'Cancel' : 'Change Password'}
              </button>
            </div>

            {showPassForm && (
              <form onSubmit={handleChangePassword}>
                <div style={styles.group}>
                  <label style={styles.label}>Current Password</label>
                  <input
                    style={styles.input}
                    type="password"
                    value={oldPassword}
                    onChange={e => setOldPassword(e.target.value)}
                    placeholder="Enter current password"
                    required
                  />
                </div>
                <div style={styles.group}>
                  <label style={styles.label}>New Password</label>
                  <input
                    style={styles.input}
                    type="password"
                    value={newPassword}
                    onChange={e => setNewPassword(e.target.value)}
                    placeholder="Enter new password"
                    required
                  />
                </div>
                <div style={styles.group}>
                  <label style={styles.label}>Confirm New Password</label>
                  <input
                    style={styles.input}
                    type="password"
                    value={confirmPassword}
                    onChange={e => setConfirmPassword(e.target.value)}
                    placeholder="Confirm new password"
                    required
                  />
                </div>
                <button style={styles.saveBtn} type="submit">
                  Update Password
                </button>
              </form>
            )}

            {!showPassForm && (
              <p style={styles.passHint}>
                Click Change Password to update your login password.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

const styles = {
  loading: { textAlign: 'center', color: '#888', marginTop: '50px' },
  pageHeader: { marginBottom: '25px' },
  pageTitle: { fontSize: '24px', color: '#16425b', marginBottom: '5px', fontWeight: 'bold' },
  pageSubtitle: { color: '#888', fontSize: '14px', margin: 0 },
  successMsg: { backgroundColor: '#e8f5e9', color: '#27ae60', padding: '12px 16px', borderRadius: '8px', marginBottom: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  errorMsg: { backgroundColor: '#fdecea', color: '#e74c3c', padding: '12px 16px', borderRadius: '8px', marginBottom: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  closeMsg: { background: 'none', border: 'none', cursor: 'pointer', fontSize: '18px', color: 'inherit' },
  profileGrid: { display: 'grid', gridTemplateColumns: '260px 1fr', gap: '25px' },

  // Avatar Card
  avatarCard: { backgroundColor: 'white', borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.06)', padding: '30px 20px', textAlign: 'center' },
  avatarBox: { width: '100px', height: '100px', borderRadius: '50%', backgroundColor: '#16425b', color: 'white', fontSize: '40px', fontWeight: 'bold', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 15px auto' },
  avatarName: { fontSize: '18px', color: '#333', fontWeight: 'bold', margin: '0 0 8px 0' },
  roleBadge: { backgroundColor: '#e8f0fe', color: '#16425b', padding: '3px 12px', borderRadius: '20px', fontSize: '12px', fontWeight: 'bold' },
  avatarDetails: { marginTop: '20px', textAlign: 'left' },
  avatarDetail: { fontSize: '13px', color: '#555', margin: '8px 0' },

  // Details Card
  detailsCard: { backgroundColor: 'white', borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.06)', padding: '30px' },
  cardSection: { marginBottom: '10px' },
  sectionHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' },
  sectionTitle: { fontSize: '16px', color: '#16425b', fontWeight: 'bold', margin: 0 },
  editBtn: { padding: '8px 18px', backgroundColor: '#16425b', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontSize: '13px', fontWeight: 'bold' },
  detailRow: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 0', borderBottom: '1px solid #f0f2f5' },
  detailKey: { fontSize: '13px', color: '#888', fontWeight: 'bold' },
  detailValue: { fontSize: '14px', color: '#333' },
  divider: { height: '1px', backgroundColor: '#f0f2f5', margin: '25px 0' },
  passHint: { fontSize: '13px', color: '#aaa' },

  // Form
  group: { marginBottom: '18px' },
  label: { display: 'block', fontSize: '12px', fontWeight: 'bold', color: '#555', marginBottom: '6px' },
  input: { width: '100%', padding: '10px 14px', borderRadius: '8px', border: '1px solid #ddd', fontSize: '14px', boxSizing: 'border-box', outline: 'none' },
  saveBtn: { padding: '11px 30px', backgroundColor: '#16425b', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontSize: '14px', fontWeight: 'bold' },
};

export default SOProfile;