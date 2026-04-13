import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import API from '../../api/axios';
import {
  MdDashboard, MdStore, MdLocalOffer,
  MdAssignment, MdPerson, MdLogout, MdMenu, MdClose
} from 'react-icons/md';

import SOHome from './SOHome';
import SOMyShop from './SOMyShop';
import SOOffers from './SOOffers';
import SOApplication from './SOApplication';
import SOProfile from './SOProfile';

const ShopOwnerDashboard = () => {
  const { user, logout } = useAuth();
  const [active, setActive] = useState('home');
  const [menuOpen, setMenuOpen] = useState(false);
  const [ownerProfile, setOwnerProfile] = useState(null);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await API.get('/auth/shopowner/profile');
        setOwnerProfile(res.data);
      } catch (err) {}
    };
    fetchProfile();
  }, []);

  const menuItems = [
    { key: 'home',        label: 'Dashboard',   icon: <MdDashboard size={18} /> },
    { key: 'myshop',      label: 'My Shop',      icon: <MdStore size={18} /> },
    { key: 'offers',      label: 'My Offers',    icon: <MdLocalOffer size={18} /> },
    { key: 'application', label: 'Application',  icon: <MdAssignment size={18} /> },
    { key: 'profile',     label: 'Profile',      icon: <MdPerson size={18} /> },
  ];

  const renderContent = () => {
    switch (active) {
      case 'home':        return <SOHome setActive={setActive} />;
      case 'myshop':      return <SOMyShop />;
      case 'offers':      return <SOOffers />;
      case 'application': return <SOApplication />;
      case 'profile':     return <SOProfile />;
      default:            return <SOHome setActive={setActive} />;
    }
  };

  return (
    <div style={styles.root}>

      {/* ── TOP NAVBAR ──────────────────────────────────── */}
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

        {/* Center: Menu Items (desktop) */}
        <nav style={styles.navLinks}>
          {menuItems.map(item => (
            <button
              key={item.key}
              style={{
                ...styles.navLink,
                backgroundColor: active === item.key ? '#16425b' : 'transparent',
                color: active === item.key ? 'white' : '#16425b',
              }}
              onClick={() => setActive(item.key)}
            >
              <span style={{ marginRight: 6 }}>{item.icon}</span>
              {item.label}
            </button>
          ))}
        </nav>

        {/* Right: Profile + Logout */}
        <div style={styles.topRight}>
          {/* Profile Avatar */}
          <div style={styles.profileBox}>
            {ownerProfile?.photo ? (
              <img
                src={'http://localhost:5000/uploads/' + ownerProfile.photo}
                alt="profile"
                style={styles.profilePhoto}
              />
            ) : (
              <div style={styles.profileAvatar}>
                {user?.name?.charAt(0).toUpperCase() || 'S'}
              </div>
            )}
            <div style={styles.profileInfo}>
              <span style={styles.profileName}>{user?.name || 'Shop Owner'}</span>
              <span style={styles.profileRole}>Shop Owner</span>
            </div>
          </div>

          {/* Logout */}
          <button style={styles.logoutBtn} onClick={logout}>
            <MdLogout size={18} style={{ marginRight: 5 }} />
            Logout
          </button>

          {/* Hamburger for mobile */}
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
                backgroundColor: active === item.key ? '#16425b' : 'white',
                color: active === item.key ? 'white' : '#16425b',
              }}
              onClick={() => { setActive(item.key); setMenuOpen(false); }}
            >
              <span style={{ marginRight: 8 }}>{item.icon}</span>
              {item.label}
            </button>
          ))}
        </div>
      )}

      {/* ── PAGE CONTENT ────────────────────────────────── */}
      <div style={styles.content}>
        {renderContent()}
      </div>

    </div>
  );
};

const styles = {
  root: { minHeight: '100vh', backgroundColor: '#f0f2f5', fontFamily: 'Segoe UI, sans-serif' },

  // Top Nav
  topNav: { backgroundColor: 'white', padding: '0 30px', height: '65px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', boxShadow: '0 2px 8px rgba(0,0,0,0.08)', position: 'sticky', top: 0, zIndex: 100 },
  topLeft: { display: 'flex', alignItems: 'center', gap: '10px' },
  logoImg: { width: '38px', height: '38px', borderRadius: '50%', objectFit: 'cover', border: '2px solid #16425b' },
  logoText: { fontSize: '16px', fontWeight: 'bold', color: '#16425b' },

  // Nav Links
  navLinks: { display: 'flex', alignItems: 'center', gap: '5px' },
  navLink: { display: 'flex', alignItems: 'center', padding: '8px 14px', border: 'none', borderRadius: '8px', cursor: 'pointer', fontSize: '13px', fontWeight: 'bold', transition: 'all 0.2s' },

  // Top Right
  topRight: { display: 'flex', alignItems: 'center', gap: '12px' },
  profileBox: { display: 'flex', alignItems: 'center', gap: '8px' },
  profilePhoto: { width: '35px', height: '35px', borderRadius: '50%', objectFit: 'cover', border: '2px solid #16425b' },
  profileAvatar: { width: '35px', height: '35px', borderRadius: '50%', backgroundColor: '#16425b', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', fontSize: '14px' },
  profileInfo: { display: 'flex', flexDirection: 'column' },
  profileName: { fontSize: '13px', fontWeight: 'bold', color: '#333' },
  profileRole: { fontSize: '11px', color: '#888' },
  logoutBtn: { display: 'flex', alignItems: 'center', padding: '8px 16px', backgroundColor: '#fdecea', color: '#e74c3c', border: 'none', borderRadius: '8px', cursor: 'pointer', fontSize: '13px', fontWeight: 'bold' },
  hamburger: { display: 'none', background: 'none', border: 'none', cursor: 'pointer', color: '#16425b' },

  // Mobile Menu
  mobileMenu: { backgroundColor: 'white', borderBottom: '1px solid #eee', padding: '10px' },
  mobileMenuItem: { width: '100%', display: 'flex', alignItems: 'center', padding: '12px 15px', border: 'none', borderRadius: '8px', cursor: 'pointer', fontSize: '14px', fontWeight: 'bold', marginBottom: '5px' },

  // Content
  content: { padding: '25px', maxWidth: '1200px', margin: '0 auto' },
};

export default ShopOwnerDashboard;