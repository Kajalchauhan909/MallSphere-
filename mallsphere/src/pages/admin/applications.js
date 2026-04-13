import React, { useState, useEffect } from 'react';
import API from '../../api/axios';
import { MdCheck, MdClose } from 'react-icons/md';

const Applications = () => {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [selectedApp, setSelectedApp] = useState(null);

  // ─── FETCH ────────────────────────────────────────────────
  const fetchApplications = async () => {
    try {
      const res = await API.get('/applications');
      setApplications(res.data);
    } catch (err) {
      setError('Failed to fetch applications');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchApplications(); }, []);

  // ─── APPROVE / REJECT ─────────────────────────────────────
  const handleStatus = async (id, status) => {
    try {
      await API.put('/applications/' + id + '/status', { status });
      setMessage('Application ' + status + ' successfully!');
      setSelectedApp(null);
      fetchApplications();
    } catch (err) {
      setError('Failed to update application status');
    }
  };

  // ─── FILTER ───────────────────────────────────────────────
  const filteredApps = filterStatus === 'all'
    ? applications
    : applications.filter(a => a.status === filterStatus);

  if (loading) return <p style={styles.loading}>Loading applications...</p>;

  return (
    <div>
      {/* Header */}
      <div style={styles.pageHeader}>
        <div>
          <h1 style={styles.pageTitle}>Shop Applications</h1>
          <p style={styles.pageSubtitle}>Review and manage shop slot applications</p>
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
          <p style={styles.summaryValue}>{applications.length}</p>
          <p style={styles.summaryLabel}>Total</p>
        </div>
        <div style={{ ...styles.summaryCard, borderTop: '4px solid #f39c12' }}>
          <p style={styles.summaryValue}>
            {applications.filter(a => a.status === 'pending').length}
          </p>
          <p style={styles.summaryLabel}>Pending</p>
        </div>
        <div style={{ ...styles.summaryCard, borderTop: '4px solid #27ae60' }}>
          <p style={styles.summaryValue}>
            {applications.filter(a => a.status === 'approved').length}
          </p>
          <p style={styles.summaryLabel}>Approved</p>
        </div>
        <div style={{ ...styles.summaryCard, borderTop: '4px solid #e94560' }}>
          <p style={styles.summaryValue}>
            {applications.filter(a => a.status === 'rejected').length}
          </p>
          <p style={styles.summaryLabel}>Rejected</p>
        </div>
      </div>

      {/* Filter */}
      <div style={styles.filterBar}>
        <span style={styles.filterLabel}>Filter:</span>
        {['all', 'pending', 'approved', 'rejected'].map(f => (
          <button
            key={f}
            style={filterStatus === f ? styles.filterBtnActive : styles.filterBtn}
            onClick={() => setFilterStatus(f)}
          >
            {f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        ))}
      </div>

      {/* Detail Modal */}
      {selectedApp && (
        <div style={styles.modalOverlay}>
          <div style={styles.modal}>
            <div style={styles.modalHeader}>
              <h3 style={styles.modalTitle}>Application Details</h3>
              <button style={styles.closeFormBtn} onClick={() => setSelectedApp(null)}>x</button>
            </div>

            <div style={styles.detailGrid}>
              <div style={styles.detailBox}>
                <p style={styles.detailKey}>Shop Name</p>
                <p style={styles.detailValue}>{selectedApp.shop_name}</p>
              </div>
              <div style={styles.detailBox}>
                <p style={styles.detailKey}>Category</p>
                <p style={styles.detailValue}>{selectedApp.category}</p>
              </div>
              <div style={styles.detailBox}>
                <p style={styles.detailKey}>Owner Name</p>
                <p style={styles.detailValue}>{selectedApp.owner_name}</p>
              </div>
              <div style={styles.detailBox}>
                <p style={styles.detailKey}>Owner Email</p>
                <p style={styles.detailValue}>{selectedApp.owner_email}</p>
              </div>
              <div style={styles.detailBox}>
                <p style={styles.detailKey}>Preferred Floor</p>
                <p style={styles.detailValue}>{selectedApp.preferred_floor || 'No preference'}</p>
              </div>
              <div style={styles.detailBox}>
                <p style={styles.detailKey}>Preferred Size</p>
                <p style={styles.detailValue}>{selectedApp.preferred_size || 'No preference'}</p>
              </div>
            </div>

            {selectedApp.business_description && (
              <div style={styles.descBox}>
                <p style={styles.detailKey}>Business Description</p>
                <p style={styles.descText}>{selectedApp.business_description}</p>
              </div>
            )}

            {selectedApp.document && (<a
              
                href={'http://localhost:5000/uploads/' + selectedApp.document}
                target="_blank"
                rel="noreferrer"
                style={styles.docLink}
              >
                View Document
              </a>
            )}

            {selectedApp.status === 'pending' && (
              <div style={styles.modalActions}>
                <button
                  style={styles.approveBtn}
                  onClick={() => handleStatus(selectedApp.application_id, 'approved')}
                >
                  <MdCheck size={16} style={{ marginRight: 5 }} />
                  Approve Application
                </button>
                <button
                  style={styles.rejectBtn}
                  onClick={() => handleStatus(selectedApp.application_id, 'rejected')}
                >
                  <MdClose size={16} style={{ marginRight: 5 }} />
                  Reject Application
                </button>
              </div>
            )}

            {selectedApp.status !== 'pending' && (
              <p style={styles.actionDone}>
                {selectedApp.status === 'approved' ? '✅ Already Approved' : '❌ Already Rejected'}
              </p>
            )}
          </div>
        </div>
      )}

      {/* Applications Table */}
      <div style={styles.tableBox}>
        <table style={styles.table}>
          <thead>
            <tr style={styles.tableHead}>
              <th style={styles.th}>#</th>
              <th style={styles.th}>Shop Name</th>
              <th style={styles.th}>Category</th>
              <th style={styles.th}>Owner</th>
              <th style={styles.th}>Preferred Floor</th>
              <th style={styles.th}>Preferred Size</th>
              <th style={styles.th}>Status</th>
              <th style={styles.th}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredApps.length === 0 ? (
              <tr>
                <td colSpan="8" style={styles.noData}>No applications found.</td>
              </tr>
            ) : filteredApps.map((app, i) => (
              <tr key={app.application_id} style={styles.tableRow}>
                <td style={styles.td}>{i + 1}</td>
                <td style={styles.td}><b>{app.shop_name}</b></td>
                <td style={styles.td}>{app.category}</td>
                <td style={styles.td}>
                  <div>
                    <p style={{ margin: 0, fontWeight: 'bold', fontSize: '13px' }}>{app.owner_name}</p>
                    <p style={{ margin: 0, fontSize: '11px', color: '#888' }}>{app.owner_email}</p>
                  </div>
                </td>
                <td style={styles.td}>{app.preferred_floor || '-'}</td>
                <td style={styles.td}>{app.preferred_size || '-'}</td>
                <td style={styles.td}>
                  <span style={
                    app.status === 'pending'  ? styles.badgePending  :
                    app.status === 'approved' ? styles.badgeApproved :
                    styles.badgeRejected
                  }>
                    {app.status}
                  </span>
                </td>
                <td style={styles.td}>
                  <button
                    style={styles.viewBtn}
                    onClick={() => setSelectedApp(app)}
                  >
                    View
                  </button>
                  {app.status === 'pending' && (
                    <>
                      <button
                        style={styles.approveSmBtn}
                        onClick={() => handleStatus(app.application_id, 'approved')}
                      >
                        ✓
                      </button>
                      <button
                        style={styles.rejectSmBtn}
                        onClick={() => handleStatus(app.application_id, 'rejected')}
                      >
                        ✗
                      </button>
                    </>
                  )}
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
  modalOverlay: { position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 },
  modal: { backgroundColor: 'white', borderRadius: '12px', padding: '30px', width: '580px', maxWidth: '95%', boxShadow: '0 10px 40px rgba(0,0,0,0.2)', maxHeight: '90vh', overflowY: 'auto' },
  modalHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' },
  modalTitle: { fontSize: '18px', color: '#16425b', fontWeight: 'bold', margin: 0 },
  closeFormBtn: { background: 'none', border: 'none', fontSize: '20px', cursor: 'pointer', color: '#888' },
  detailGrid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', marginBottom: '20px' },
  detailBox: { backgroundColor: '#f8f9fa', padding: '12px', borderRadius: '8px' },
  detailKey: { fontSize: '11px', color: '#888', fontWeight: 'bold', margin: '0 0 4px 0', textTransform: 'uppercase' },
  detailValue: { fontSize: '14px', color: '#333', fontWeight: 'bold', margin: 0 },
  descBox: { backgroundColor: '#f8f9fa', padding: '15px', borderRadius: '8px', marginBottom: '15px' },
  descText: { fontSize: '13px', color: '#555', margin: '8px 0 0 0', lineHeight: '1.6' },
  docLink: { display: 'inline-block', fontSize: '13px', color: '#16425b', textDecoration: 'none', fontWeight: 'bold', marginBottom: '20px', padding: '8px 16px', backgroundColor: '#e8f0fe', borderRadius: '8px' },
  modalActions: { display: 'flex', gap: '10px', marginTop: '20px' },
  approveBtn: { display: 'flex', alignItems: 'center', flex: 1, justifyContent: 'center', padding: '11px', backgroundColor: '#e8f5e9', color: '#27ae60', border: '1px solid #27ae60', borderRadius: '8px', cursor: 'pointer', fontSize: '14px', fontWeight: 'bold' },
  rejectBtn: { display: 'flex', alignItems: 'center', flex: 1, justifyContent: 'center', padding: '11px', backgroundColor: '#fdecea', color: '#e74c3c', border: '1px solid #e74c3c', borderRadius: '8px', cursor: 'pointer', fontSize: '14px', fontWeight: 'bold' },
  actionDone: { marginTop: '15px', fontSize: '13px', color: '#888', textAlign: 'center' },
  tableBox: { backgroundColor: 'white', borderRadius: '10px', boxShadow: '0 2px 8px rgba(0,0,0,0.06)', overflow: 'hidden' },
  table: { width: '100%', borderCollapse: 'collapse' },
  tableHead: { backgroundColor: '#16425b' },
  th: { padding: '13px 16px', textAlign: 'left', color: 'white', fontSize: '13px', fontWeight: 'bold' },
  tableRow: { borderBottom: '1px solid #f0f2f5' },
  td: { padding: '12px 16px', fontSize: '13px', color: '#333' },
  noData: { textAlign: 'center', padding: '40px', color: '#888' },
  viewBtn: { padding: '5px 12px', backgroundColor: '#e8f0fe', color: '#16425b', border: 'none', borderRadius: '5px', cursor: 'pointer', fontSize: '12px', fontWeight: 'bold', marginRight: '5px' },
  approveSmBtn: { padding: '5px 10px', backgroundColor: '#e8f5e9', color: '#27ae60', border: 'none', borderRadius: '5px', cursor: 'pointer', fontSize: '14px', fontWeight: 'bold', marginRight: '5px' },
  rejectSmBtn: { padding: '5px 10px', backgroundColor: '#fdecea', color: '#e74c3c', border: 'none', borderRadius: '5px', cursor: 'pointer', fontSize: '14px', fontWeight: 'bold' },
  badgePending:  { backgroundColor: '#fff8e1', color: '#f39c12', padding: '3px 10px', borderRadius: '20px', fontSize: '11px', fontWeight: 'bold' },
  badgeApproved: { backgroundColor: '#e8f5e9', color: '#27ae60', padding: '3px 10px', borderRadius: '20px', fontSize: '11px', fontWeight: 'bold' },
  badgeRejected: { backgroundColor: '#fdecea', color: '#e74c3c', padding: '3px 10px', borderRadius: '20px', fontSize: '11px', fontWeight: 'bold' },
};

export default Applications;