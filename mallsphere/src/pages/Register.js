import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../api/axios';
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";
import { FaStore, FaUser } from "react-icons/fa";
import logo from "../assets/logo.webp";
import background from "../assets/background.png";

const Register = () => {
  const navigate = useNavigate();
  const [role, setRole] = useState('shopowner');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // Shop Owner fields
  const [ownerName, setOwnerName] = useState('');
  const [ownerEmail, setOwnerEmail] = useState('');
  const [ownerPhone, setOwnerPhone] = useState('');
  const [ownerPassword, setOwnerPassword] = useState('');
  const [ownerConfirmPassword, setOwnerConfirmPassword] = useState('');

  // Customer fields
  const [custName, setCustName] = useState('');
  const [custEmail, setCustEmail] = useState('');
  const [custPhone, setCustPhone] = useState('');

  const handleRegister = async (e) => {
    e.preventDefault();
    setMessage(''); setError('');
    if (role === 'shopowner' && ownerPassword !== ownerConfirmPassword) {
      setError('Passwords do not match!'); return;
    }
    setLoading(true);
    try {
      if (role === 'shopowner') {
        await API.post('/auth/shopowner/register', {
          owner_name: ownerName, owner_email: ownerEmail,
          owner_phone: ownerPhone, owner_password: ownerPassword,
        });
      } else {
        await API.post('/auth/customer/register', {
          customer_name: custName, customer_email: custEmail,
          customer_phone: custPhone,
        });
      }
      setMessage('Registered successfully! You can now login.');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.overlay}></div>
      <div style={styles.card}>

        {/* Logo */}
        <div style={styles.logoArea}>
          <img src={logo} alt="logo" style={styles.logo} />
          <p style={styles.logoSubtext}>Mall Management System</p>
        </div>

        {/* Role Tabs */}
        <div style={styles.roleSelector}>
          <button
            style={role === 'shopowner' ? styles.roleActive : styles.roleBtn}
            onClick={() => { setRole('shopowner'); setError(''); setMessage(''); }}
          >
            <FaStore size={14} style={{ marginRight: 6 }} />
            Shop Owner
          </button>
          <button
            style={role === 'customer' ? styles.roleActive : styles.roleBtn}
            onClick={() => { setRole('customer'); setError(''); setMessage(''); }}
          >
            <FaUser size={13} style={{ marginRight: 6 }} />
            Customer
          </button>
        </div>

        {/* Messages */}
        {message && (
          <div style={styles.successMsg}>
            <p style={{ margin: '0 0 10px 0' }}>{message}</p>
            <button style={styles.loginNowBtn} onClick={() => navigate('/login')}>
              Login Now
            </button>
          </div>
        )}
        {error && <p style={styles.errorMsg}>{error}</p>}

        {/* Shop Owner Form */}
        {role === 'shopowner' && (
          <form onSubmit={handleRegister}>
            <div style={styles.group}>
              <label style={styles.label}>Full Name *</label>
              <input style={styles.input} value={ownerName} onChange={e => setOwnerName(e.target.value)} placeholder="Enter full name" required />
            </div>
            <div style={styles.group}>
              <label style={styles.label}>Email *</label>
              <input style={styles.input} type="email" value={ownerEmail} onChange={e => setOwnerEmail(e.target.value)} placeholder="Enter email" required />
            </div>
            <div style={styles.group}>
              <label style={styles.label}>Phone</label>
              <input style={styles.input} value={ownerPhone} onChange={e => setOwnerPhone(e.target.value)} placeholder="Enter phone number" />
            </div>
            <div style={styles.group}>
              <label style={styles.label}>Password *</label>
              <div style={styles.passwordWrapper}>
                <input
                  style={styles.passwordInput}
                  type={showPassword ? "text" : "password"}
                  value={ownerPassword}
                  onChange={e => setOwnerPassword(e.target.value)}
                  placeholder="Create password" required
                />
                <button type="button" style={styles.eyeBtn} onClick={() => setShowPassword(!showPassword)}>
                  {showPassword ? <AiOutlineEyeInvisible size={20} color="#16425b" /> : <AiOutlineEye size={20} color="#16425b" />}
                </button>
              </div>
            </div>
            <div style={styles.group}>
              <label style={styles.label}>Confirm Password *</label>
              <div style={styles.passwordWrapper}>
                <input
                  style={styles.passwordInput}
                  type={showConfirmPassword ? "text" : "password"}
                  value={ownerConfirmPassword}
                  onChange={e => setOwnerConfirmPassword(e.target.value)}
                  placeholder="Confirm password" required
                />
                <button type="button" style={styles.eyeBtn} onClick={() => setShowConfirmPassword(!showConfirmPassword)}>
                  {showConfirmPassword ? <AiOutlineEyeInvisible size={20} color="#16425b" /> : <AiOutlineEye size={20} color="#16425b" />}
                </button>
              </div>
            </div>
            <button style={loading ? styles.buttonDisabled : styles.button} type="submit" disabled={loading}>
              {loading ? "Registering..." : "Register as Shop Owner"}
            </button>
          </form>
        )}

        {/* Customer Form */}
        {role === 'customer' && (
          <form onSubmit={handleRegister}>
            <div style={styles.group}>
              <label style={styles.label}>Full Name *</label>
              <input style={styles.input} value={custName} onChange={e => setCustName(e.target.value)} placeholder="Enter full name" required />
            </div>
            <div style={styles.group}>
              <label style={styles.label}>Email *</label>
              <input style={styles.input} type="email" value={custEmail} onChange={e => setCustEmail(e.target.value)} placeholder="Enter email" required />
            </div>
            <div style={styles.group}>
              <label style={styles.label}>Phone</label>
              <input style={styles.input} value={custPhone} onChange={e => setCustPhone(e.target.value)} placeholder="Enter phone number" />
            </div>
            <p style={styles.hint}>No password needed. Login with email only.</p>
            <button style={loading ? styles.buttonDisabled : styles.button} type="submit" disabled={loading}>
              {loading ? "Registering..." : "Register as Customer"}
            </button>
          </form>
        )}

        {/* Login Link */}
        <p style={styles.loginLink}>
          Already have an account?{' '}
          <span style={styles.loginLinkBtn} onClick={() => navigate('/login')}>
            Login here
          </span>
        </p>
        <p style={styles.backLink} onClick={() => navigate('/')}>
          Back to Home
        </p>

      </div>
    </div>
  );
};

const styles = {
  container: {
    display: 'flex', justifyContent: 'center', alignItems: 'center',
    minHeight: '100vh', padding: '20px',
    backgroundImage: `url(${background})`,
    backgroundSize: 'cover', backgroundPosition: 'center',
    backgroundRepeat: 'no-repeat', position: 'relative',
  },
  overlay: {
    position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
    backgroundColor: 'rgba(22, 66, 91, 0.55)',
    backdropFilter: 'blur(4px)', zIndex: 0,
  },
  card: {
    backgroundColor: 'white', padding: '35px 40px',
    borderRadius: '16px', boxShadow: '0 8px 30px rgba(0,0,0,0.3)',
    width: '100%', maxWidth: '450px', position: 'relative', zIndex: 1,
  },
  logoArea: { textAlign: 'center', marginBottom: '20px' },
  logo: { width: '100px', height: '100px', objectFit: 'cover' },
  logoSubtext: { fontSize: '13px', color: '#888', margin: '4px 0 0 0', letterSpacing: '1px' },
  roleSelector: { display: 'flex', gap: '8px', marginBottom: '20px' },
  roleBtn: {
    flex: 1, padding: '9px 5px', backgroundColor: '#f0f2f5', color: '#555',
    border: '2px solid transparent', borderRadius: '8px', cursor: 'pointer',
    fontSize: '13px', fontWeight: 'bold', display: 'flex', alignItems: 'center', justifyContent: 'center',
  },
  roleActive: {
      flex: 1, padding: '9px 5px', backgroundColor: '#e8f4f8', color: '#16425b',
    border: '2px solid #16425b', borderRadius: '8px', cursor: 'pointer',
    fontSize: '13px', fontWeight: 'bold', display: 'flex', alignItems: 'center', justifyContent: 'center',
  },
  successMsg: { backgroundColor: '#e8f5e9', color: '#27ae60', padding: '12px', borderRadius: '8px', marginBottom: '15px', fontSize: '13px', textAlign: 'center' },
  loginNowBtn: { padding: '7px 20px', backgroundColor: '#27ae60', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer', fontSize: '13px', fontWeight: 'bold' },
  errorMsg: { color: '#e74c3c', backgroundColor: '#fdecea', padding: '10px', borderRadius: '8px', fontSize: '13px', marginBottom: '15px', textAlign: 'center' },
  group: { marginBottom: '15px' },
  label: { display: 'block', fontSize: '13px', fontWeight: 'bold', color: '#333', marginBottom: '6px' },
  input: { width: '100%', padding: '11px 14px', borderRadius: '8px', border: '1px solid #ddd', fontSize: '14px', boxSizing: 'border-box', outline: 'none' },
  passwordWrapper: { display: 'flex', alignItems: 'center', border: '1px solid #ddd', borderRadius: '8px', overflow: 'hidden' },
  passwordInput: { flex: 1, padding: '11px 14px', border: 'none', fontSize: '14px', outline: 'none', boxSizing: 'border-box' },
  eyeBtn: { padding: '11px 12px', backgroundColor: 'transparent', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center' },
  hint: { fontSize: '12px', color: '#888', marginBottom: '15px', textAlign: 'center', fontStyle: 'italic' },
  button: { width: '100%', padding: '13px', backgroundColor: '#16425b', color: 'white', border: 'none', borderRadius: '8px', fontSize: '15px', fontWeight: 'bold', cursor: 'pointer', marginTop: '5px' },
  buttonDisabled: { width: '100%', padding: '13px', backgroundColor: '#aaa', color: 'white', border: 'none', borderRadius: '8px', fontSize: '15px', fontWeight: 'bold', cursor: 'not-allowed', marginTop: '5px' },
  loginLink: { textAlign: 'center', fontSize: '13px', color: '#888', marginTop: '20px', marginBottom: '5px' },
  loginLinkBtn: { color: '#16425b', cursor: 'pointer', fontWeight: 'bold' },
  backLink: { textAlign: 'center', fontSize: '12px', color: '#aaa', cursor: 'pointer' },
};

export default Register;