import React, { useState, useEffect } from 'react';
import API from '../../api/axios';

const Feedback = () => {
  const [feedback, setFeedback] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [filterRating, setFilterRating] = useState('all');

  // ─── FETCH ────────────────────────────────────────────────
  const fetchFeedback = async () => {
    try {
      const res = await API.get('/feedback');
      setFeedback(res.data);
    } catch (err) {
      setError('Failed to fetch feedback');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchFeedback(); }, []);

  // ─── DELETE ───────────────────────────────────────────────
  const handleDelete = async (id) => {
    if (!window.confirm('Delete this feedback?')) return;
    try {
      await API.delete('/feedback/' + id);
      setMessage('Feedback deleted successfully!');
      fetchFeedback();
    } catch (err) {
      setError('Failed to delete feedback');
    }
  };

  // ─── FILTER ───────────────────────────────────────────────
  const filteredFeedback = filterRating === 'all'
    ? feedback
    : feedback.filter(f => f.rating === parseInt(filterRating));

  // ─── AVERAGE RATING ───────────────────────────────────────
  const avgRating = feedback.length > 0
    ? (feedback.reduce((sum, f) => sum + f.rating, 0) / feedback.length).toFixed(1)
    : 0;

  // ─── STAR DISPLAY ─────────────────────────────────────────
  const renderStars = (rating) => {
    return '★'.repeat(rating) + '☆'.repeat(5 - rating);
  };

  if (loading) return <p style={styles.loading}>Loading feedback...</p>;

  return (
    <div>
      {/* Header */}
      <div style={styles.pageHeader}>
        <div>
          <h1 style={styles.pageTitle}>Customer Feedback</h1>
          <p style={styles.pageSubtitle}>View all customer feedback and ratings</p>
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
          <p style={styles.summaryValue}>{feedback.length}</p>
          <p style={styles.summaryLabel}>Total Feedback</p>
        </div>
        <div style={{ ...styles.summaryCard, borderTop: '4px solid #f39c12' }}>
          <p style={styles.summaryValue}>{avgRating}</p>
          <p style={styles.summaryLabel}>Average Rating</p>
        </div>
        <div style={{ ...styles.summaryCard, borderTop: '4px solid #27ae60' }}>
          <p style={styles.summaryValue}>
            {feedback.filter(f => f.rating >= 4).length}
          </p>
          <p style={styles.summaryLabel}>Positive (4-5)</p>
        </div>
        <div style={{ ...styles.summaryCard, borderTop: '4px solid #e94560' }}>
          <p style={styles.summaryValue}>
            {feedback.filter(f => f.rating <= 2).length}
          </p>
          <p style={styles.summaryLabel}>Negative (1-2)</p>
        </div>
      </div>

      {/* Filter by Rating */}
      <div style={styles.filterBar}>
        <span style={styles.filterLabel}>Filter by Rating:</span>
        {['all', '5', '4', '3', '2', '1'].map(r => (
          <button
            key={r}
            style={filterRating === r ? styles.filterBtnActive : styles.filterBtn}
            onClick={() => setFilterRating(r)}
          >
            {r === 'all' ? 'All' : r + ' Star'}
          </button>
        ))}
      </div>

      {/* Feedback Cards */}
      {filteredFeedback.length === 0 ? (
        <div style={styles.emptyBox}>
          <p style={styles.noData}>No feedback found.</p>
        </div>
      ) : (
        <div style={styles.feedbackGrid}>
          {filteredFeedback.map((fb) => (
            <div key={fb.feedback_id} style={styles.feedbackCard}>

              {/* Card Header */}
              <div style={styles.cardHeader}>
                <div style={styles.customerInfo}>
                  <div style={styles.avatar}>
                    {fb.customer_name ? fb.customer_name.charAt(0).toUpperCase() : 'C'}
                  </div>
                  <div>
                    <p style={styles.customerName}>{fb.customer_name}</p>
                    <p style={styles.customerEmail}>{fb.customer_email}</p>
                  </div>
                </div>
                <button
                  style={styles.deleteBtn}
                  onClick={() => handleDelete(fb.feedback_id)}
                >
                  Delete
                </button>
              </div>

              {/* Stars */}
              <div style={styles.starsRow}>
                <span style={styles.stars}>{renderStars(fb.rating)}</span>
                <span style={styles.ratingNum}>{fb.rating}/5</span>
              </div>

              {/* Comment */}
              <p style={styles.comment}>{fb.comment}</p>

              {/* Date */}
              <p style={styles.date}>
                {fb.fdate ? fb.fdate.split('T')[0] : 'N/A'}
              </p>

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
  filterBar: { display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px', flexWrap: 'wrap' },
  filterLabel: { fontSize: '13px', color: '#555', fontWeight: 'bold' },
  filterBtn: { padding: '7px 16px', backgroundColor: 'white', color: '#555', border: '1px solid #ddd', borderRadius: '20px', cursor: 'pointer', fontSize: '13px' },
  filterBtnActive: { padding: '7px 16px', backgroundColor: '#16425b', color: 'white', border: '1px solid #16425b', borderRadius: '20px', cursor: 'pointer', fontSize: '13px', fontWeight: 'bold' },
  emptyBox: { backgroundColor: 'white', borderRadius: '10px', padding: '40px', textAlign: 'center' },
  noData: { color: '#888', fontSize: '14px' },
  feedbackGrid: { display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px' },
  feedbackCard: { backgroundColor: 'white', padding: '20px', borderRadius: '10px', boxShadow: '0 2px 8px rgba(0,0,0,0.06)' },
  cardHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' },
  customerInfo: { display: 'flex', alignItems: 'center', gap: '10px' },
  avatar: { width: '40px', height: '40px', borderRadius: '50%', backgroundColor: '#16425b', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', fontSize: '16px' },
  customerName: { fontSize: '14px', fontWeight: 'bold', color: '#333', margin: 0 },
  customerEmail: { fontSize: '12px', color: '#888', margin: 0 },
  starsRow: { display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '10px' },
  stars: { color: '#f39c12', fontSize: '18px', letterSpacing: '2px' },
  ratingNum: { fontSize: '13px', color: '#888', fontWeight: 'bold' },
  comment: { fontSize: '13px', color: '#555', lineHeight: '1.5', margin: '0 0 10px 0' },
  date: { fontSize: '11px', color: '#aaa', margin: 0 },
  deleteBtn: { padding: '5px 12px', backgroundColor: '#fdecea', color: '#e74c3c', border: 'none', borderRadius: '5px', cursor: 'pointer', fontSize: '12px', fontWeight: 'bold' },
};

export default Feedback;