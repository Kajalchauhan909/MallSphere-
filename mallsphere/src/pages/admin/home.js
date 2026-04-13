import React, { useState, useEffect } from "react";
import API from "../../api/axios";
import {
  MdPeople, MdStore, MdApartment, MdAssignment,
  MdFeedback, MdPerson, MdLocalOffer,
} from "react-icons/md";

const Home = ({ setActive }) => {
  const [employees, setEmployees] = useState([]);
  const [slots, setSlots] = useState([]);
  const [shops, setShops] = useState([]);
  const [applications, setApplications] = useState([]);
  const [feedback, setFeedback] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [offers, setOffers] = useState([]);
  const [loading, setLoading] = useState(true);
  

  useEffect(() => {
    const fetchAll = async () => {
      try {
        const [emp, slt, shp, app, fb, cust, off] = await Promise.all([
          API.get("/employees"),
          API.get("/slots"),
          API.get("/shops"),
          API.get("/applications"),
          API.get("/feedback"),
          API.get("/customers"),
          API.get("/offers/all"),
          
        ]);
        setEmployees(emp.data);
        setSlots(slt.data);
        setShops(shp.data);
        setApplications(app.data);
        setFeedback(fb.data);
        setCustomers(cust.data);
        setOffers(off.data);
       
      } catch (err) {
        console.log("Fetch error:", err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchAll();
  }, []);

  const stats = [
    { label: "Total Employees",      value: employees.length,                                      icon: <MdPeople size={28} />,    color: "#16425b", key: "employees"    },
    { label: "Total Slots",          value: slots.length,                                           icon: <MdApartment size={28} />, color: "#2e86ab", key: "slots"        },
    { label: "Available Slots",      value: slots.filter(s => s.status === "available").length,    icon: <MdApartment size={28} />, color: "#27ae60", key: "slots"        },
    { label: "Total Shops",          value: shops.length,                                           icon: <MdStore size={28} />,     color: "#e67e22", key: "shops"        },
    { label: "Pending Applications", value: applications.filter(a => a.status === "pending").length, icon: <MdAssignment size={28} />, color: "#e94560", key: "applications" },
    { label: "Total Customers",      value: customers.length,                                       icon: <MdPerson size={28} />,    color: "#8e44ad", key: "customers"    },
    { label: "Active Offers",        value: offers.filter(o => o.status === "active").length,      icon: <MdLocalOffer size={28} />, color: "#16a085", key: "offers"       },
    { label: "Total Feedback",       value: feedback.length,                                        icon: <MdFeedback size={28} />,  color: "#2c3e50", key: "feedback"     },
  ];

  if (loading) return <p style={styles.loading}>Loading dashboard...</p>;

  return (
    <div>
     <h1 style={styles.pageTitle}>Dashboard</h1>
      <p style={styles.pageSubtitle}>Welcome to MallSphere Admin Panel</p>

        
      {/* Stats Grid */}
      <div style={styles.statsGrid}>
        {stats.map((stat, i) => (
          <div
            key={i}
            style={{ ...styles.statCard, borderTop: '4px solid ' + stat.color }}
            onClick={() => setActive(stat.key)}
          >
            <div style={{ ...styles.statIcon, color: stat.color }}>
              {stat.icon}
            </div>
            <div>
              <p style={styles.statValue}>{stat.value}</p>
              <p style={styles.statLabel}>{stat.label}</p>
            </div>
            <div style={styles.clickHint}>View →</div>
          </div>
        ))}
      </div>

      {/* Recent Applications */}
      <h2 style={styles.sectionTitle}>Recent Applications</h2>
      <div style={styles.tableBox}>
        <table style={styles.table}>
          <thead>
            <tr style={styles.tableHead}>
              <th style={styles.th}>#</th>
              <th style={styles.th}>Shop Name</th>
              <th style={styles.th}>Category</th>
              <th style={styles.th}>Owner</th>
              <th style={styles.th}>Status</th>
            </tr>
          </thead>
          <tbody>
            {applications.length === 0 ? (
              <tr>
                <td colSpan="5" style={styles.noData}>No applications yet</td>
              </tr>
            ) : (
              applications.slice(0, 5).map((app, i) => (
                <tr key={app.application_id} style={styles.tableRow}>
                  <td style={styles.td}>{i + 1}</td>
                  <td style={styles.td}>{app.shop_name}</td>
                  <td style={styles.td}>{app.category}</td>
                  <td style={styles.td}>{app.owner_name}</td>
                  <td style={styles.td}>
                    <span style={
                      app.status === "pending"  ? styles.badgePending  :
                      app.status === "approved" ? styles.badgeApproved :
                      styles.badgeRejected
                    }>
                      {app.status}
                    </span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

const styles = {
  loading: { textAlign: "center", color: "#888", marginTop: "50px" },

  // Top Row
  topRow: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '25px', gap: '20px' },
  welcomeBox: { flex: 1 },
  pageTitle: { fontSize: "24px", color: "#16425b", marginBottom: "5px", fontWeight: "bold" },
  pageSubtitle: { color: "#888", fontSize: "14px", margin: 0 },

  // Profile Card
  profileCard: { backgroundColor: 'white', borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.08)', padding: '20px', display: 'flex', alignItems: 'center', gap: '15px', minWidth: '380px' },
  profilePhotoBox: { flexShrink: 0 },
  profilePhoto: { width: '65px', height: '65px', borderRadius: '50%', objectFit: 'cover', border: '3px solid #16425b' },
  profilePhotoPlaceholder: { width: '65px', height: '65px', borderRadius: '50%', backgroundColor: '#16425b', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '26px', fontWeight: 'bold' },
  profileInfo: { flex: 1 },
  profileName: { fontSize: '16px', fontWeight: 'bold', color: '#1a1a2e', margin: '0 0 5px 0' },
  profileRoleBadge: { display: 'inline-flex', alignItems: 'center', backgroundColor: '#e8f0fe', color: '#16425b', padding: '2px 10px', borderRadius: '20px', fontSize: '11px', fontWeight: 'bold' },
  profileDetails: { marginTop: '8px' },
  profileDetail: { display: 'flex', alignItems: 'center', fontSize: '12px', color: '#555', margin: '3px 0' },
  editProfileBtn: { padding: '7px 14px', backgroundColor: '#16425b', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontSize: '12px', fontWeight: 'bold', whiteSpace: 'nowrap' },

  // Stats
  sectionTitle: { fontSize: "18px", color: "#16425b", marginTop: "30px", marginBottom: "15px" },
  statsGrid: { display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "16px", marginBottom: "30px" },
  statCard: { backgroundColor: "white", padding: "20px", borderRadius: "10px", boxShadow: "0 2px 8px rgba(0,0,0,0.06)", display: "flex", alignItems: "center", gap: "15px", cursor: 'pointer', position: 'relative', transition: 'transform 0.2s' },
  statIcon: { fontSize: "28px" },
  statValue: { fontSize: "24px", fontWeight: "bold", color: "#1a1a2e", margin: 0 },
  statLabel: { fontSize: "12px", color: "#888", margin: 0 },
  clickHint: { position: 'absolute', bottom: '8px', right: '12px', fontSize: '11px', color: '#aaa' },

  // Table
  tableBox: { backgroundColor: "white", borderRadius: "10px", boxShadow: "0 2px 8px rgba(0,0,0,0.06)", overflow: "hidden" },
  table: { width: "100%", borderCollapse: "collapse" },
  tableHead: { backgroundColor: "#16425b" },
  th: { padding: "13px 16px", textAlign: "left", color: "white", fontSize: "13px", fontWeight: "bold" },
  tableRow: { borderBottom: "1px solid #f0f2f5" },
  td: { padding: "12px 16px", fontSize: "13px", color: "#333" },
  noData: { textAlign: "center", padding: "30px", color: "#888" },
  badgePending:  { backgroundColor: "#fff8e1", color: "#f39c12", padding: "3px 10px", borderRadius: "20px", fontSize: "11px", fontWeight: "bold" },
  badgeApproved: { backgroundColor: "#e8f5e9", color: "#27ae60", padding: "3px 10px", borderRadius: "20px", fontSize: "11px", fontWeight: "bold" },
  badgeRejected: { backgroundColor: "#fdecea", color: "#e74c3c", padding: "3px 10px", borderRadius: "20px", fontSize: "11px", fontWeight: "bold" },
};

export default Home;