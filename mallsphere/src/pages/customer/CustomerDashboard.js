import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import {
  MdHome, MdStore, MdLocalOffer,
  MdFeedback, MdPerson, MdLogout, MdMenu, MdClose
} from 'react-icons/md';

import CHome from './CHome.js';
import CShops from './CShops.js';
import COffers from './COffers.js';
import CFeedback from './CFeedback.js';
import CProfile from './CProfile';
import Footer from './Footer.js';

const CustomerDashboard = () => {
  const { user, logout } = useAuth();
  const [active, setActive] = useState('home');
  const [menuOpen, setMenuOpen] = useState(false);

  const menuItems = [
    { key: 'home',     label: 'Home',     icon: <MdHome size={18} /> },
    { key: 'shops',    label: 'Shops',    icon: <MdStore size={18} /> },
    { key: 'offers',   label: 'Offers',   icon: <MdLocalOffer size={18} /> },
    { key: 'feedback', label: 'Feedback', icon: <MdFeedback size={18} /> },
    { key: 'profile',  label: 'Profile',  icon: <MdPerson size={18} /> },
  ];

  const renderContent = () => {
    switch (active) {
      case 'home':     return <CHome setActive={setActive} />;
      case 'shops':    return <CShops />;
      case 'offers':   return <COffers />;
      case 'feedback': return <CFeedback />;
      case 'profile':  return <CProfile />;
      default:         return <CHome setActive={setActive} />;
    }
  };

  return (
    <div style={styles.root}>

      {/* ── TOP NAVBAR ── */}
      <div style={styles.topNav}>

        {/* Left: Logo */}
        <div style={styles.topLeft}>
          <img
            src={require('../../assets/logo.webp')}
            alt="logo"
            style={styles.logoImg}
          />
          <span style={styles.logoText}>MallSphere</span>
        </div>

        {/* Center: Nav Links */}
        <nav style={styles.navLinks}>
          {menuItems.map(item => (
            <button
              key={item.key}
              style={{
                ...styles.navLink,
                backgroundColor: active === item.key ? '#e84118' : 'transparent',
                color: active === item.key ? 'white' : '#333',
                borderBottom: active === item.key ? 'none' : '2px solid transparent',
              }}
              onClick={() => setActive(item.key)}
            >
              <span style={{ marginRight: 6 }}>{item.icon}</span>
              {item.label}
            </button>
          ))}
        </nav>

        {/* Right: User + Logout */}
        <div style={styles.topRight}>
          <div style={styles.userBox}>
            <div style={styles.userAvatar}>
              {user?.name?.charAt(0).toUpperCase() || 'C'}
            </div>
            <span style={styles.userName}>{user?.name || 'Customer'}</span>
          </div>
          <button style={styles.logoutBtn} onClick={logout}>
            <MdLogout size={16} style={{ marginRight: 4 }} />
            Logout
          </button>
          <button style={styles.hamburger} onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <MdClose size={22} /> : <MdMenu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div style={styles.mobileMenu}>
          {menuItems.map(item => (
            <button
              key={item.key}
              style={{
                ...styles.mobileMenuItem,
                backgroundColor: active === item.key ? '#e84118' : 'white',
                color: active === item.key ? 'white' : '#333',
              }}
              onClick={() => { setActive(item.key); setMenuOpen(false); }}
            >
              <span style={{ marginRight: 8 }}>{item.icon}</span>
              {item.label}
            </button>
          ))}
        </div>
      )}

      {/* Content */}
  <div style={styles.content}>
    {renderContent()}
    <Footer setActive={setActive} />
  </div>

    </div>
  );
};

const styles = {
  root: { minHeight: '100vh', backgroundColor: '#f8f8f8', fontFamily: 'Segoe UI, sans-serif' },
  topNav: { backgroundColor: 'white', padding: '0 30px', height: '65px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', boxShadow: '0 2px 8px rgba(0,0,0,0.08)', position: 'sticky', top: 0, zIndex: 100 },
  topLeft: { display: 'flex', alignItems: 'center', gap: '10px' },
  logoImg: { width: '38px', height: '38px', borderRadius: '50%', objectFit: 'cover', border: '2px solid #e84118' },
  logoText: { fontSize: '16px', fontWeight: 'bold', color: '#e84118' },
  navLinks: { display: 'flex', alignItems: 'center', gap: '5px' },
  navLink: { display: 'flex', alignItems: 'center', padding: '8px 14px', border: 'none', borderRadius: '8px', cursor: 'pointer', fontSize: '13px', fontWeight: 'bold', transition: 'all 0.2s' },
  topRight: { display: 'flex', alignItems: 'center', gap: '12px' },
  userBox: { display: 'flex', alignItems: 'center', gap: '8px' },
  userAvatar: { width: '35px', height: '35px', borderRadius: '50%', backgroundColor: '#e84118', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', fontSize: '14px' },
  userName: { fontSize: '13px', fontWeight: 'bold', color: '#333' },
  logoutBtn: { display: 'flex', alignItems: 'center', padding: '8px 16px', backgroundColor: '#fff3f0', color: '#e84118', border: 'none', borderRadius: '8px', cursor: 'pointer', fontSize: '13px', fontWeight: 'bold' },
  hamburger: { display: 'none', background: 'none', border: 'none', cursor: 'pointer', color: '#e84118' },
  mobileMenu: { backgroundColor: 'white', borderBottom: '1px solid #eee', padding: '10px' },
  mobileMenuItem: { width: '100%', display: 'flex', alignItems: 'center', padding: '12px 15px', border: 'none', borderRadius: '8px', cursor: 'pointer', fontSize: '14px', fontWeight: 'bold', marginBottom: '5px' },
  content: { padding: '0' },
};

export default CustomerDashboard;