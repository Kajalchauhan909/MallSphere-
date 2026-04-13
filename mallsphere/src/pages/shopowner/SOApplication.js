import React, { useState, useEffect } from 'react';
import API from '../../api/axios';

const SOApplication = () => {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);

  // Form states
  const [shopName, setShopName] = useState('');
  const [category, setCategory] = useState('');
  const [preferredFloor, setPreferredFloor] = useState('');
  const [preferredSize, setPreferredSize] = useState('');
  const [businessDescription, setBusinessDescription] = useState('');
  const [document, setDocument] = useState(null);
  const [docName, setDocName] = useState('');

  // ─── FETCH ────────────────────────────────────────────────
  const fetchApplications = async () => {
    try {
      const res = await API.get('/applications/my');
      setApplications(res.data);
    } catch (err) {
      setError('Failed to fetch applications');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchApplications(); }, []);

  // ─── DOCUMENT CHANGE ──────────────────────────────────────
  const handleDocChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setDocument(file);
      setDocName(file.name);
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
      formData.append('preferred_floor', preferredFloor);
      formData.append('preferred_size', preferredSize);
      formData.append('business_description', businessDescription);
      if (document) formData.append('document', document);
      await API.post('/applications', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      setMessage('Application submitted successfully! Admin will review it.');
      setShowForm(false);
      setShopName(''); setCategory(''); setPreferredFloor('');
      setPreferredSize(''); setBusinessDescription('');
      setDocument(null); setDocName('');
      fetchApplications();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to submit application');
    }
  };

  if (loading) return <p style={styles.loading}>Loading applications...</p>;

  return (
    <div>
      {/* Header */}
      <div style={styles.pageHeader}>
        <div>
          <h1 style={styles.pageTitle}>Apply for Shop Slot</h1>
          <p style={styles.pageSubtitle}>Request a slot in the mall for your shop</p>
        </div>
        <button style={styles.addBtn} onClick={() => setShowForm(!showForm)}>
          + New Application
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

      {/* Info Banner */}
      <div style={styles.infoBanner}>
        <h3 style={styles.bannerTitle}>How it works</h3>
        <div style={styles.bannerSteps}>
          <div style={styles.bannerStep}>
            <div style={styles.stepNum}>1</div>
            <p style={styles.stepText}>Fill the application form with your shop details</p>
          </div>
          <div style={styles.bannerArrow}>→</div>
          <div style={styles.bannerStep}>
            <div style={styles.stepNum}>2</div>
            <p style={styles.stepText}>Admin reviews your application</p>
          </div>
          <div style={styles.bannerArrow}>→</div>
          <div style={styles.bannerStep}>
            <div style={styles.stepNum}>3</div>
            <p style={styles.stepText}>Get approved and receive your slot</p>
          </div>
        </div>
      </div>

      {/* Application Form */}
      {showForm && (
        <div style={styles.formCard}>
          <div style={styles.formHeader}>
            <h3 style={styles.formTitle}>New Shop Slot Application</h3>
            <button style={styles.closeFormBtn} onClick={() => setShowForm(false)}>x</button>
          </div>

          <form onSubmit={handleSubmit}>

            {/* Row 1 */}
            <div style={styles.formRow}>
              <div style={styles.group}>
                <label style={styles.label}>Shop Name *</label>
                <input
                  style={styles.input}
                  value={shopName}
                  onChange={e => setShopName(e.target.value)}
                  placeholder="Enter your shop name"
                  required
                />
              </div>
              <div style={styles.group}>
                <label style={styles.label}>Shop Category *</label>
                <select
                  style={styles.input}
                  value={category}
                  onChange={e => setCategory(e.target.value)}
                  required
                >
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
            </div>

            {/* Row 2 */}
            <div style={styles.formRow}>
              <div style={styles.group}>
                <label style={styles.label}>Preferred Floor</label>
                <select
                  style={styles.input}
                  value={preferredFloor}
                  onChange={e => setPreferredFloor(e.target.value)}
                >
                  <option value="">No Preference</option>
                  <option value="Ground Floor">Ground Floor</option>
                  <option value="Floor 1">Floor 1</option>
                  <option value="Floor 2">Floor 2</option>
                  <option value="Floor 3">Floor 3</option>
                  <option value="Floor 4">Floor 4</option>
                </select>
              </div>
              <div style={styles.group}>
                <label style={styles.label}>Preferred Slot Size</label>
                <select
                  style={styles.input}
                  value={preferredSize}
                  onChange={e => setPreferredSize(e.target.value)}
                >
                  <option value="">No Preference</option>
                  <option value="Small (up to 100 sq ft)">Small (up to 100 sq ft)</option>
                  <option value="Medium (100-300 sq ft)">Medium (100-300 sq ft)</option>
                  <option value="Large (300-500 sq ft)">Large (300-500 sq ft)</option>
                  <option value="Extra Large (500+ sq ft)">Extra Large (500+ sq ft)</option>
                </select>
              </div>
            </div>

            {/* Business Description */}
            <div style={styles.group}>
              <label style={styles.label}>Business Description *</label>
              <textarea
                style={{ ...styles.input, height: '100px', resize: 'vertical' }}
                value={businessDescription}
                onChange={e => setBusinessDescription(e.target.value)}
                placeholder="Describe your business, products/services you plan to offer..."
                required
              />
            </div>

            {/* Document Upload */}
            <div style={styles.group}>
              <label style={styles.label}>Supporting Document</label>
              <div style={styles.docUploadBox}>
                <label style={styles.docUploadLabel}>
                  Choose File
                  <input
                    type="file"
                    accept=".pdf,.jpg,.jpeg,.png"
                    onChange={handleDocChange}
                    style={{ display: 'none' }}
                  />
                </label>
                {docName ? (
                  <span style={styles.docSelected}>✓ {docName}</span>
                ) : (
                  <span style={styles.docHint}>PDF, JPG, PNG — Business license, ID proof</span>
                )}
              </div>
            </div>

            <div style={styles.formBtns}>
              <button style={styles.submitBtn} type="submit">
                Submit Application
              </button>
              <button style={styles.cancelBtn} type="button" onClick={() => setShowForm(false)}>
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Applications List */}
      {applications.length === 0 ? (
        <div style={styles.emptyBox}>
          <h3 style={styles.emptyTitle}>No Applications Yet</h3>
          <p style={styles.emptyDesc}>Click New Application to apply for a shop slot.</p>
        </div>
      ) : (
        <div style={styles.appsList}>
          <h2 style={styles.sectionTitle}>My Applications</h2>
          {applications.map((app, i) => (
            <div key={app.application_id} style={styles.appCard}>

              {/* Status Banner */}
              <div style={{
                ...styles.statusBanner,
                backgroundColor:
                  app.status === 'pending'  ? '#fff8e1' :
                  app.status === 'approved' ? '#e8f5e9' : '#fdecea'
              }}>
                <span style={{
                  ...styles.statusDot,
                  backgroundColor:
                    app.status === 'pending'  ? '#f39c12' :
                    app.status === 'approved' ? '#27ae60' : '#e74c3c'
                }}></span>
                <span style={styles.statusText}>
                  {app.status === 'pending'  ? 'Under Review — Admin will respond soon' :
                   app.status === 'approved' ? 'Approved — Congratulations!' :
                   'Rejected — You may apply again'}
                </span>
              </div>

              {/* Card Body */}
              <div style={styles.cardBody}>
                <div style={styles.cardLeft}>
                  <h3 style={styles.appShopName}>{app.shop_name}</h3>
                  <p style={styles.appCategory}>{app.category}</p>
                  {app.preferred_floor && (
                    <p style={styles.appMeta}>Preferred Floor: {app.preferred_floor}</p>
                  )}
                  {app.preferred_size && (
                    <p style={styles.appMeta}>Preferred Size: {app.preferred_size}</p>
                  )}
                  {app.business_description && (
                    <p style={styles.appDesc}>{app.business_description}</p>
                  )}
                </div>
                <div style={styles.cardRight}>
                  <span style={
                    app.status === 'pending'  ? styles.badgePending  :
                    app.status === 'approved' ? styles.badgeApproved :
                    styles.badgeRejected
                  }>
                    {app.status}
                  </span>
                  {app.document && (<a
                    
                      href={'http://localhost:5000/uploads/' + app.document}
                      target="_blank"
                      rel="noreferrer"
                      style={styles.docLink}
                    >
                      View Document
                    </a>
                  )}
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
  addBtn: { padding: '10px 18px', backgroundColor: '#16425b', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontSize: '14px', fontWeight: 'bold' },
  successMsg: { backgroundColor: '#e8f5e9', color: '#27ae60', padding: '12px 16px', borderRadius: '8px', marginBottom: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  errorMsg: { backgroundColor: '#fdecea', color: '#e74c3c', padding: '12px 16px', borderRadius: '8px', marginBottom: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  closeMsg: { background: 'none', border: 'none', cursor: 'pointer', fontSize: '18px', color: 'inherit' },

  // Info Banner
  infoBanner: { backgroundColor: 'white', borderRadius: '12px', padding: '20px 25px', boxShadow: '0 2px 8px rgba(0,0,0,0.06)', marginBottom: '25px' },
  bannerTitle: { fontSize: '15px', color: '#16425b', fontWeight: 'bold', margin: '0 0 15px 0' },
  bannerSteps: { display: 'flex', alignItems: 'center', gap: '10px' },
  bannerStep: { flex: 1, display: 'flex', alignItems: 'center', gap: '10px' },
  stepNum: { width: '30px', height: '30px', borderRadius: '50%', backgroundColor: '#16425b', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', fontSize: '14px', flexShrink: 0 },
  stepText: { fontSize: '12px', color: '#555', margin: 0 },
  bannerArrow: { fontSize: '20px', color: '#16425b', fontWeight: 'bold' },

  // Form
  formCard: { backgroundColor: 'white', borderRadius: '12px', padding: '25px', boxShadow: '0 2px 8px rgba(0,0,0,0.06)', marginBottom: '25px' },
  formHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' },
  formTitle: { fontSize: '16px', color: '#16425b', fontWeight: 'bold', margin: 0 },
  closeFormBtn: { background: 'none', border: 'none', fontSize: '20px', cursor: 'pointer', color: '#888' },
  formRow: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', marginBottom: '5px' },
  group: { marginBottom: '18px' },
  label: { display: 'block', marginBottom: '5px', fontWeight: 'bold', color: '#333', fontSize: '12px' },
  input: { width: '100%', padding: '10px 12px', borderRadius: '8px', border: '1px solid #ddd', fontSize: '13px', boxSizing: 'border-box' },
  docUploadBox: { display: 'flex', alignItems: 'center', gap: '12px' },
  docUploadLabel: { display: 'inline-block', padding: '10px 18px', backgroundColor: '#f0f2f5', color: '#16425b', borderRadius: '8px', cursor: 'pointer', fontSize: '13px', fontWeight: 'bold', border: '1px dashed #16425b' },
  docSelected: { fontSize: '13px', color: '#27ae60', fontWeight: 'bold' },
  docHint: { fontSize: '12px', color: '#aaa' },
  formBtns: { display: 'flex', gap: '10px', marginTop: '10px' },
  submitBtn: { flex: 1, padding: '11px', backgroundColor: '#16425b', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold', fontSize: '14px' },
  cancelBtn: { flex: 1, padding: '11px', backgroundColor: '#f0f2f5', color: '#555', border: 'none', borderRadius: '8px', cursor: 'pointer', fontSize: '14px' },

  // Applications List
  emptyBox: { backgroundColor: 'white', borderRadius: '12px', padding: '60px', textAlign: 'center', boxShadow: '0 2px 8px rgba(0,0,0,0.06)' },
  emptyTitle: { fontSize: '18px', color: '#333', margin: '0 0 10px 0' },
  emptyDesc: { fontSize: '14px', color: '#888', margin: 0 },
  sectionTitle: { fontSize: '18px', color: '#16425b', fontWeight: 'bold', marginBottom: '15px' },
  appsList: { display: 'flex', flexDirection: 'column', gap: '15px' },
  appCard: { backgroundColor: 'white', borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.06)', overflow: 'hidden' },
  statusBanner: { padding: '10px 20px', display: 'flex', alignItems: 'center', gap: '10px' },
  statusDot: { width: '8px', height: '8px', borderRadius: '50%', flexShrink: 0 },
  statusText: { fontSize: '13px', fontWeight: 'bold', color: '#333' },
  cardBody: { padding: '20px', display: 'flex', justifyContent: 'space-between', gap: '20px' },
  cardLeft: { flex: 1 },
  cardRight: { display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '10px' },
  appShopName: { fontSize: '16px', fontWeight: 'bold', color: '#1a1a2e', margin: '0 0 4px 0' },
  appCategory: { fontSize: '13px', color: '#888', margin: '0 0 8px 0' },
  appMeta: { fontSize: '12px', color: '#555', margin: '0 0 4px 0' },
  appDesc: { fontSize: '13px', color: '#555', margin: '8px 0 0 0', lineHeight: '1.5' },
  docLink: { fontSize: '13px', color: '#16425b', textDecoration: 'none', fontWeight: 'bold' },
  badgePending:  { backgroundColor: '#fff8e1', color: '#f39c12', padding: '4px 12px', borderRadius: '20px', fontSize: '11px', fontWeight: 'bold' },
  badgeApproved: { backgroundColor: '#e8f5e9', color: '#27ae60', padding: '4px 12px', borderRadius: '20px', fontSize: '11px', fontWeight: 'bold' },
  badgeRejected: { backgroundColor: '#fdecea', color: '#e74c3c', padding: '4px 12px', borderRadius: '20px', fontSize: '11px', fontWeight: 'bold' },
};

export default SOApplication;