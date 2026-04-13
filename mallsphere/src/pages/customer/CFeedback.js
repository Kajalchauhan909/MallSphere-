import React, { useState, useEffect } from 'react';
import API from '../../api/axios';
import { MdStar, MdStarBorder } from 'react-icons/md';

const CFeedback = () => {
  const [feedbacks, setFeedbacks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);

  // Form states
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [comment, setComment] = useState('');

  // ─── FETCH ────────────────────────────────────────────────
  const fetchFeedbacks = async () => {
    try {
      const res = await API.get('/feedback/my');
      setFeedbacks(res.data);
    } catch (err) {
      console.log('Fetch error:', err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchFeedbacks(); }, []);

  // ─── SUBMIT ───────────────────────────────────────────────
  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage(''); setError('');
    if (rating === 0) {
      setError('Please select a rating!');
      return;
    }
    try {
      await API.post('/feedback', { rating, comment });
      setMessage('Thank you for your feedback!');
      setShowForm(false);
      setRating(0);
      setComment('');
      fetchFeedbacks();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to submit feedback');
    }
  };

  if (loading) return <p style={styles.loading}>Loading...</p>;

  return (
    <div style={styles.wrapper}>
      {/* Header */}
      <div style={styles.pageHeader}>
        <div>
          <h1 style={styles.pageTitle}>Feedback</h1>
          <p style={styles.pageSubtitle}>Share your experience with MallSphere</p>
        </div>
        <button style={styles.addBtn} onClick={() => setShowForm(!showForm)}>
          + Give Feedback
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

      {/* Feedback Form */}
      {showForm && (
        <div style={styles.formCard}>
          <div style={styles.formHeader}>
            <h3 style={styles.formTitle}>Share Your Experience</h3>
            <button style={styles.closeFormBtn} onClick={() => setShowForm(false)}>x</button>
          </div>

          <form onSubmit={handleSubmit}>
            {/* Star Rating */}
            <div style={styles.group}>
              <label style={styles.label}>Your Rating *</label>
              <div style={styles.starsRow}>
                {[1, 2, 3, 4, 5].map(star => (
                  <button
                    key={star}
                    type="button"
                    style={styles.starBtn}
                    onMouseEnter={() => setHoverRating(star)}
                    onMouseLeave={() => setHoverRating(0)}
                    onClick={() => setRating(star)}
                  >
                    {star <= (hoverRating || rating) ? (
                      <MdStar size={40} color="#e84118" />
                    ) : (
                      <MdStarBorder size={40} color="#ddd" />
                    )}
                  </button>
                ))}
                {rating > 0 && (
                  <span style={styles.ratingText}>
                    {rating === 1 ? 'Poor' :
                     rating === 2 ? 'Fair' :
                     rating === 3 ? 'Good' :
                     rating === 4 ? 'Very Good' : 'Excellent'}
                  </span>
                )}
              </div>
            </div>

            {/* Comment */}
            <div style={styles.group}>
              <label style={styles.label}>Your Comment</label>
              <textarea
                style={{ ...styles.input, height: '100px', resize: 'vertical' }}
                value={comment}
                onChange={e => setComment(e.target.value)}
                placeholder="Tell us about your experience at MallSphere..."
              />
            </div>

            <div style={styles.formBtns}>
              <button style={styles.submitBtn} type="submit">
                Submit Feedback
              </button>
              <button
                style={styles.cancelBtn}
                type="button"
                onClick={() => setShowForm(false)}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* My Feedbacks */}
      {feedbacks.length === 0 ? (
        <div style={styles.emptyBox}>
          <MdStar size={48} color="#ddd" />
          <h3 style={styles.emptyTitle}>No Feedback Yet</h3>
          <p style={styles.emptyDesc}>Click Give Feedback to share your experience!</p>
        </div>
      ) : (
        <div style={styles.feedbackList}>
          <h2 style={styles.sectionTitle}>My Feedback</h2>
          {feedbacks.map(fb => (
            <div key={fb.feedback_id} style={styles.feedbackCard}>
              <div style={styles.cardHeader}>
                <div style={styles.starsDisplay}>
                  {[1, 2, 3, 4, 5].map(star => (
                    star <= fb.rating
                      ? <MdStar key={star} size={20} color="#e84118" />
                      : <MdStarBorder key={star} size={20} color="#ddd" />
                  ))}
                  <span style={styles.ratingNum}>{fb.rating}/5</span>
                </div>
                <span style={styles.feedbackDate}>
                  {fb.fdate?.split('T')[0]}
                </span>
              </div>
              <p style={styles.feedbackComment}>{fb.comment}</p>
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
  pageHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '25px' },
  pageTitle: { fontSize: '28px', fontWeight: 'bold', color: '#1a1a2e', margin: '0 0 5px 0' },
  pageSubtitle: { fontSize: '14px', color: '#888', margin: 0 },
  addBtn: { padding: '10px 20px', backgroundColor: '#e84118', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontSize: '14px', fontWeight: 'bold' },
  successMsg: { backgroundColor: '#e8f5e9', color: '#27ae60', padding: '12px 16px', borderRadius: '8px', marginBottom: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  errorMsg: { backgroundColor: '#fdecea', color: '#e74c3c', padding: '12px 16px', borderRadius: '8px', marginBottom: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  closeMsg: { background: 'none', border: 'none', cursor: 'pointer', fontSize: '18px', color: 'inherit' },
  formCard: { backgroundColor: 'white', borderRadius: '12px', padding: '25px', boxShadow: '0 2px 8px rgba(0,0,0,0.06)', marginBottom: '25px' },
  formHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' },
  formTitle: { fontSize: '16px', color: '#1a1a2e', fontWeight: 'bold', margin: 0 },
  closeFormBtn: { background: 'none', border: 'none', fontSize: '20px', cursor: 'pointer', color: '#888' },
  group: { marginBottom: '20px' },
  label: { display: 'block', marginBottom: '8px', fontWeight: 'bold', color: '#333', fontSize: '13px' },
  starsRow: { display: 'flex', alignItems: 'center', gap: '5px' },
  starBtn: { background: 'none', border: 'none', cursor: 'pointer', padding: '2px' },
  ratingText: { fontSize: '14px', fontWeight: 'bold', color: '#e84118', marginLeft: '10px' },
  input: { width: '100%', padding: '10px 12px', borderRadius: '8px', border: '1px solid #ddd', fontSize: '13px', boxSizing: 'border-box' },
  formBtns: { display: 'flex', gap: '10px' },
  submitBtn: { flex: 1, padding: '11px', backgroundColor: '#e84118', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold', fontSize: '14px' },
  cancelBtn: { flex: 1, padding: '11px', backgroundColor: '#f8f8f8', color: '#555', border: 'none', borderRadius: '8px', cursor: 'pointer', fontSize: '14px' },
  emptyBox: { backgroundColor: 'white', borderRadius: '12px', padding: '60px', textAlign: 'center' },
  emptyTitle: { fontSize: '18px', color: '#333', margin: '15px 0 8px 0' },
  emptyDesc: { fontSize: '14px', color: '#888', margin: 0 },
  feedbackList: { display: 'flex', flexDirection: 'column', gap: '15px' },
  sectionTitle: { fontSize: '18px', fontWeight: 'bold', color: '#1a1a2e', marginBottom: '15px' },
  feedbackCard: { backgroundColor: 'white', borderRadius: '12px', padding: '20px', boxShadow: '0 2px 8px rgba(0,0,0,0.06)' },
  cardHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' },
  starsDisplay: { display: 'flex', alignItems: 'center', gap: '2px' },
  ratingNum: { fontSize: '13px', color: '#888', marginLeft: '8px' },
  feedbackDate: { fontSize: '12px', color: '#aaa' },
  feedbackComment: { fontSize: '14px', color: '#555', margin: 0, lineHeight: '1.6' },
};

export default CFeedback;