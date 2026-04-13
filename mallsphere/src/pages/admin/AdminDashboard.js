import React, { useState, useEffect } from 'react';
import API from '../../api/axios';
import { useAuth } from '../../context/AuthContext';
import Home from './home';
import Employees from './employees';
import Slots from './slots';
import Shops from './shops';
import Applications from './applications';
import Offers from './offers';
import FloorMap from './floormap';
import Feedback from './feedback';
import Customers from './customers';
import Profile from './profile';
import {
  MdDashboard, MdStore, MdPeople, MdGridOn,
  MdAssignment, MdLocalOffer, MdMap, MdFeedback,
  MdPersonOutline, MdMenu, MdClose, MdSearch,
  MdNotifications, MdLogout, MdAccountCircle
} from 'react-icons/md';

const AdminDashboard = () => {
 const { user, logout } = useAuth();
const [active, setActive] = useState('home');
const [sidebarOpen, setSidebarOpen] = useState(true);
const [profileOpen, setProfileOpen] = useState(false);
const [searchQuery, setSearchQuery] = useState('');
const [adminPhoto, setAdminPhoto] = useState(null);

useEffect(() => {
  const fetchPhoto = async () => {
    try {
      const res = await API.get('/auth/admin/profile');
      if (res.data.profile_photo) {
        setAdminPhoto('http://localhost:5000/uploads/' + res.data.profile_photo);
      }
    } catch (err) {}
  };
  fetchPhoto();
}, []);
  const menuItems = [
    { key: "home", label: "Dashboard", icon: <MdDashboard size={20} /> },
    { key: "shops", label: "Shops", icon: <MdStore size={20} /> },
    { key: "employees", label: "Employees", icon: <MdPeople size={20} /> },
    { key: "slots", label: "Slots", icon: <MdGridOn size={20} /> },
    {
      key: "applications",
      label: "Applications",
      icon: <MdAssignment size={20} />,
    },
    { key: "offers", label: "Offers", icon: <MdLocalOffer size={20} /> },
    { key: "floormap", label: "Floor Map", icon: <MdMap size={20} /> },
    { key: "feedback", label: "Feedback", icon: <MdFeedback size={20} /> },
    {
      key: "customers",
      label: "Customers",
      icon: <MdPersonOutline size={20} />,
    },
  ];

  const renderContent = () => {
    switch (active) {
      case "home":
        return <Home setActive={setActive} />;
      case "shops":
        return <Shops />;
      case "employees":
        return <Employees />;
      case "slots":
        return <Slots />;
      case "applications":
        return <Applications />;
      case "offers":
        return <Offers />;
      case "floormap":
        return <FloorMap />;
      case "feedback":
        return <Feedback />;
      case "customers":
        return <Customers />;
      case 'profile': return <Profile setActive={setActive} />;
      default:
        return <Home setActive={setActive} />;
    }
  };

  return (
    <div style={styles.root}>
      {/* ── SIDEBAR ───────────────────────────────────── */}
      <div style={{ ...styles.sidebar, width: sidebarOpen ? "220px" : "65px" }}>
        {/* Logo */}
        <div style={styles.sidebarLogo}>
          <img
            src={require("../../assets/logo.webp")}
            alt="logo"
            style={styles.logoImg}
          />
          {sidebarOpen && <span style={styles.logoText}>MallSphere</span>}
        </div>

        {/* Menu */}
        <nav style={styles.nav}>
          {menuItems.map((item) => (
            <button
              key={item.key}
              style={{
                ...styles.navItem,
                backgroundColor:
                  active === item.key
                    ? "rgba(255,255,255,0.15)"
                    : "transparent",
                borderLeft:
                  active === item.key
                    ? "4px solid #d9dcd6"
                    : "4px solid transparent",
              }}
              onClick={() => setActive(item.key)}
            >
              <span style={styles.navIcon}>{item.icon}</span>
              {sidebarOpen && <span style={styles.navLabel}>{item.label}</span>}
            </button>
          ))}
        </nav>

        {/* Logout at bottom */}
        <button style={styles.logoutBtn} onClick={logout}>
          <MdLogout size={20} />
          {sidebarOpen && <span style={{ marginLeft: 10 }}>Logout</span>}
        </button>
      </div>

      {/* ── MAIN AREA ─────────────────────────────────── */}
      <div
        style={{ ...styles.main, marginLeft: sidebarOpen ? "220px" : "65px" }}
      >
        {/* ── TOP NAVBAR ──────────────────────────────── */}
        <div style={styles.topNav}>
          {/* Left: Hamburger + Page Title */}
          <div style={styles.topLeft}>
            <button
              style={styles.hamburger}
              onClick={() => setSidebarOpen(!sidebarOpen)}
            >
              {sidebarOpen ? <MdClose size={22} /> : <MdMenu size={22} />}
            </button>
            <span style={styles.pageLabel}>
              {menuItems.find((m) => m.key === active)?.label || "Dashboard"}
            </span>
          </div>

          {/* Center: Search Bar */}
          <div style={styles.searchBox}>
            <MdSearch size={18} style={styles.searchIcon} />
            <input
              style={styles.searchInput}
              type="text"
              placeholder="Search..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          {/* Right: Notifications + Profile */}
          <div style={styles.topRight}>
            {/* Notification Bell */}
            <button style={styles.iconBtn}>
              <MdNotifications size={22} color="#16425b" />
            </button>

            {/* Profile Menu */}
            <div style={{ position: "relative" }}>
              <button
                style={styles.profileBtn}
                onClick={() => setProfileOpen(!profileOpen)}
              >
                <div style={styles.profileAvatar}>
  {adminPhoto ? (
    <img src={adminPhoto} alt="admin" style={{ width: '32px', height: '32px', borderRadius: '50%', objectFit: 'cover' }} />
  ) : (
    user?.name ? user.name.charAt(0).toUpperCase() : 'A'
  )}
</div>
                <div style={styles.profileInfo}>
                  <span style={styles.profileName}>
                    {user?.name || "Admin"}
                  </span>
                  <span style={styles.profileRole}>Administrator</span>
                </div>
              </button>

              {/* Dropdown */}
              {profileOpen && (
                <div style={styles.dropdown}>
                  <div style={styles.dropdownHeader}>
                    <div style={styles.dropdownAvatar}>
  {adminPhoto ? (
    <img src={adminPhoto} alt="admin" style={{ width: '48px', height: '48px', borderRadius: '50%', objectFit: 'cover' }} />
  ) : (
    user?.name ? user.name.charAt(0).toUpperCase() : 'A'
  )}
</div>
                    <div>
                      <p style={styles.dropdownName}>{user?.name || "Admin"}</p>
                      <p style={styles.dropdownEmail}>
                        {user?.email || "admin@mallsphere.com"}
                      </p>
                      <span style={styles.dropdownRole}>Administrator</span>
                    </div>
                  </div>

                  <div style={styles.dropdownDivider}></div>

                  <button
                    style={styles.dropdownItem}
                    onClick={() => {
                      setActive("profile");
                      setProfileOpen(false);
                    }}
                  >
                    <MdAccountCircle size={16} style={{ marginRight: 8 }} />
                    My Profile
                  </button>

                  <div style={styles.dropdownDivider}></div>

                  <button
                    style={{ ...styles.dropdownItem, color: "#e74c3c" }}
                    onClick={logout}
                  >
                    <MdLogout size={16} style={{ marginRight: 8 }} />
                    Logout
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* ── PAGE CONTENT ────────────────────────────── */}
        <div style={styles.content}>{renderContent()}</div>
      </div>
    </div>
  );
};

const styles = {
  root: {
    display: "flex",
    minHeight: "100vh",
    backgroundColor: "#f0f2f5",
    fontFamily: "Segoe UI, sans-serif",
  },

  // Sidebar
  sidebar: {
    position: "fixed",
    top: 0,
    left: 0,
    height: "100vh",
    backgroundColor: "#16425b",
    display: "flex",
    flexDirection: "column",
    transition: "width 0.3s",
    overflow: "hidden",
    zIndex: 100,
  },
  sidebarLogo: {
    padding: "10px 15px",
    borderBottom: "1px solid rgba(255,255,255,0.1)",
    minHeight: "64px",
    display: "flex",
    alignItems: "center",
    gap: "10px",
  },
  logoText: {
    color: "white",
    fontWeight: "bold",
    fontSize: "16px",
    whiteSpace: "nowrap",
  },
  logoImg: {
    width: "38px",
    height: "38px",
    objectFit: "cover",
    flexShrink: 0,
  },
  nav: { flex: 1, paddingTop: "10px", overflowY: "auto" },
  navItem: {
    width: "100%",
    display: "flex",
    alignItems: "center",
    padding: "12px 15px",
    color: "white",
    border: "none",
    cursor: "pointer",
    fontSize: "14px",
    transition: "all 0.2s",
    textAlign: "left",
  },
  navIcon: { minWidth: "24px", display: "flex", alignItems: "center" },
  navLabel: { marginLeft: "10px", whiteSpace: "nowrap" },
  logoutBtn: {
    display: "flex",
    alignItems: "center",
    padding: "15px",
    color: "white",
    border: "none",
    backgroundColor: "rgba(0,0,0,0.2)",
    cursor: "pointer",
    fontSize: "14px",
  },

  // Main
  main: { flex: 1, transition: "margin-left 0.3s", minHeight: "100vh" },

  // Top Nav
  topNav: {
    position: "sticky",
    top: 0,
    zIndex: 99,
    backgroundColor: "white",
    padding: "0 25px",
    height: "64px",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
  },
  topLeft: { display: "flex", alignItems: "center", gap: "15px" },
  hamburger: {
    background: "none",
    border: "none",
    cursor: "pointer",
    color: "#16425b",
    display: "flex",
    alignItems: "center",
  },
  pageLabel: { fontSize: "18px", fontWeight: "bold", color: "#16425b" },

  // Search
  searchBox: {
    display: "flex",
    alignItems: "center",
    backgroundColor: "#f0f2f5",
    borderRadius: "25px",
    padding: "8px 16px",
    width: "280px",
  },
  searchIcon: { color: "#888", marginRight: "8px" },
  searchInput: {
    border: "none",
    background: "none",
    outline: "none",
    fontSize: "14px",
    color: "#333",
    width: "100%",
  },

  // Top Right
  topRight: { display: "flex", alignItems: "center", gap: "10px" },
  iconBtn: {
    background: "none",
    border: "none",
    cursor: "pointer",
    padding: "8px",
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
  },

  // Profile
  profileBtn: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    background: "none",
    border: "1px solid #eee",
    borderRadius: "30px",
    padding: "6px 12px",
    cursor: "pointer",
  },
  profileAvatar: {
    width: "32px",
    height: "32px",
    borderRadius: "50%",
    backgroundColor: "#16425b",
    color: "white",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: "bold",
    fontSize: "14px",
  },
  profileInfo: { display: "flex", flexDirection: "column", textAlign: "left" },
  profileName: { fontSize: "13px", fontWeight: "bold", color: "#333" },
  profileRole: { fontSize: "11px", color: "#888" },

  // Dropdown
  dropdown: {
    position: "absolute",
    right: 0,
    top: "50px",
    backgroundColor: "white",
    borderRadius: "12px",
    boxShadow: "0 8px 30px rgba(0,0,0,0.15)",
    width: "260px",
    zIndex: 999,
    overflow: "hidden",
  },
  dropdownHeader: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    padding: "16px",
  },
  dropdownAvatar: {
    width: "48px",
    height: "48px",
    borderRadius: "50%",
    backgroundColor: "#16425b",
    color: "white",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: "bold",
    fontSize: "20px",
    flexShrink: 0,
  },
  dropdownName: {
    fontSize: "14px",
    fontWeight: "bold",
    color: "#333",
    margin: "0 0 2px 0",
  },
  dropdownEmail: { fontSize: "12px", color: "#888", margin: "0 0 5px 0" },
  dropdownRole: {
    fontSize: "11px",
    backgroundColor: "#e8f0fe",
    color: "#16425b",
    padding: "2px 8px",
    borderRadius: "10px",
    fontWeight: "bold",
  },
  dropdownDivider: { height: "1px", backgroundColor: "#f0f2f5" },
  dropdownItem: {
    width: "100%",
    display: "flex",
    alignItems: "center",
    padding: "12px 16px",
    background: "none",
    border: "none",
    cursor: "pointer",
    fontSize: "13px",
    color: "#333",
    textAlign: "left",
  },

  // Content
  content: { padding: "25px" },
};

export default AdminDashboard;
