import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";
import {
  MdStore,
   MdLocationOn,
  MdAccessTime,
  MdLogin,
  MdFlashOn,
  MdStar,
  MdRestaurant,
  MdCheckroom,
  MdDevices,
  MdSpa,
  MdSportsSoccer,
  MdMenuBook,
  MdToys,
  MdDiamond,
} from "react-icons/md";

const categories = [
  {
    label: "Food & Beverage",
    icon: <MdRestaurant size={28} color="#e84118" />,
  },
  { label: "Fashion", icon: <MdCheckroom size={28} color="#e84118" /> },
  { label: "Electronics", icon: <MdDevices size={28} color="#e84118" /> },
  { label: "Beauty", icon: <MdSpa size={28} color="#e84118" /> },
  { label: "Sports", icon: <MdSportsSoccer size={28} color="#e84118" /> },
  { label: "Books", icon: <MdMenuBook size={28} color="#e84118" /> },
  { label: "Toys", icon: <MdToys size={28} color="#e84118" /> },
  { label: "Jewelry", icon: <MdDiamond size={28} color="#e84118" /> },
];

const banners = [
  {
    title: "Mega Sale is Live!",
    subtitle: "Up to 50% off on selected shops",
    bg: "linear-gradient(135deg, #e84118, #f39c12)",
    icon: <MdFlashOn size={70} color="rgba(255,255,255,0.3)" />,
  },
  {
    title: "New Shops Arrived!",
    subtitle: "Explore latest additions to our mall",
    bg: "linear-gradient(135deg, #e84118, #c0392b)",
    icon: <MdStore size={70} color="rgba(255,255,255,0.3)" />,
  },
  {
    title: "Weekend Offers!",
    subtitle: "Special deals every weekend just for you",
    bg: "linear-gradient(135deg, #f39c12, #e84118)",
    icon: <MdStar size={70} color="rgba(255,255,255,0.3)" />,
  },
];

const PublicHome = () => {
  const navigate = useNavigate();
  const [shops, setShops] = useState([]);
  const [offers, setOffers] = useState([]);
  const [currentBanner, setCurrentBanner] = useState(0);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [shopsRes, offersRes] = await Promise.all([
          API.get("/shops/public"),
          API.get("/offers"),
        ]);
        setShops(shopsRes.data);
        setOffers(offersRes.data);
      } catch (err) {
        console.log("Fetch error:", err.message);
      }
    };
    fetchData();

    const interval = setInterval(() => {
      setCurrentBanner((prev) => (prev + 1) % 3);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div style={styles.root}>
      {/* ── TOP NAVBAR ── */}
      <div style={styles.topNav}>
        <div style={styles.navLeft}>
          <img
            src={require("../assets/logo.webp")}
            alt="logo"
            style={styles.logoImg}
          />
          <span style={styles.logoText}>MallSphere</span>
        </div>
        <div style={styles.navRight}>
          <button style={styles.loginBtn} onClick={() => navigate("/login")}>
            <MdLogin size={18} style={{ marginRight: 6 }} />
            Login
          </button>
          <button
            style={styles.registerBtn}
            onClick={() => navigate("/register")}
          >
            Register
          </button>
        </div>
      </div>

      {/* ── HERO BANNER ── */}
      <div
        style={{ ...styles.heroBanner, background: banners[currentBanner].bg }}
      >
        <div style={styles.bannerContent}>
          <span>{banners[currentBanner].icon}</span>
          <div>
            <h1 style={styles.bannerTitle}>{banners[currentBanner].title}</h1>
            <p style={styles.bannerSubtitle}>
              {banners[currentBanner].subtitle}
            </p>
            <button style={styles.bannerBtn} onClick={() => navigate("/login")}>
              Shop Now
            </button>
          </div>
        </div>
        <div style={styles.bannerDots}>
          {banners.map((_, i) => (
            <div
              key={i}
              style={{
                ...styles.dot,
                backgroundColor:
                  i === currentBanner ? "white" : "rgba(255,255,255,0.4)",
                width: i === currentBanner ? "24px" : "8px",
              }}
              onClick={() => setCurrentBanner(i)}
            />
          ))}
        </div>
      </div>

      <div style={styles.mainContent}>
        {/* ── CATEGORIES ── */}
        <div style={styles.section}>
          <h2 style={styles.sectionTitle}>Shop by Category</h2>
          <div style={styles.categoriesGrid}>
            {categories.map((cat, i) => (
              <div
                key={i}
                style={styles.categoryCard}
                onClick={() => navigate("/login")}
              >
                <div style={styles.categoryIcon}>{cat.icon}</div>
                <p style={styles.categoryLabel}>{cat.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* ── ACTIVE OFFERS ── */}
        {offers.length > 0 && (
          <div style={styles.section}>
            <div style={styles.sectionHeader}>
              <h2 style={styles.sectionTitle}>Hot Offers</h2>
              <button
                style={styles.viewAllBtn}
                onClick={() => navigate("/login")}
              >
                View All
              </button>
            </div>
            <div style={styles.offersGrid}>
              {offers.slice(0, 3).map((offer) => (
                <div key={offer.offer_id} style={styles.offerCard}>
                  <div style={styles.offerDiscount}>
                    {offer.discount_percent}% OFF
                  </div>
                  <h3 style={styles.offerTitle}>{offer.title}</h3>
                  <p style={styles.offerShop}>{offer.shop_name}</p>
                  <p style={styles.offerDate}>
                    Until {offer.end_date?.split("T")[0]}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ── FEATURED SHOPS ── */}
        {shops.length > 0 && (
          <div style={styles.section}>
            <div style={styles.sectionHeader}>
              <h2 style={styles.sectionTitle}>Featured Shops</h2>
              <button
                style={styles.viewAllBtn}
                onClick={() => navigate("/login")}
              >
                View All
              </button>
            </div>
            <div style={styles.shopsGrid}>
              {shops.slice(0, 6).map((shop) => (
                <div key={shop.shop_id} style={styles.shopCard}>
                  <div style={styles.shopLogoBox}>
                    {shop.logo ? (
                      <img
                        src={"http://localhost:5000/uploads/" + shop.logo}
                        alt="logo"
                        style={styles.shopLogo}
                      />
                    ) : (
                      <div style={styles.shopLogoPlaceholder}>
                        {shop.shop_name?.charAt(0).toUpperCase()}
                      </div>
                    )}
                  </div>
                  <h3 style={styles.shopName}>{shop.shop_name}</h3>
                  <p style={styles.shopCategory}>{shop.category}</p>
                  <div style={styles.shopMeta}>
                    <span style={styles.metaItem}>
                      <MdLocationOn size={12} color="#e84118" /> Floor{" "}
                      {shop.floor_no}
                    </span>
                    <span style={styles.metaItem}>{shop.slot_no}</span>
                  </div>
                  {shop.opening_time && (
                    <p style={styles.shopTiming}>
                      <MdAccessTime size={12} color="#e84118" />{" "}
                      {shop.opening_time} - {shop.closing_time}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ── CTA ── */}
        <div style={styles.ctaBox}>
          <h2 style={styles.ctaTitle}>Join MallSphere Today!</h2>
          <p style={styles.ctaSubtitle}>
            Register as a customer or shop owner to get started.
          </p>
          <div style={styles.ctaBtns}>
            <button
              style={styles.ctaBtnPrimary}
              onClick={() => navigate("/register")}
            >
              Register Now
            </button>
            <button
              style={styles.ctaBtnSecondary}
              onClick={() => navigate("/login")}
            >
              Login
            </button>
          </div>
        </div>

        {/* ── FOOTER ── */}
        <div style={styles.footer}>
          <p style={styles.footerText}>
            © {new Date().getFullYear()} MallSphere. All rights reserved.
          </p>
        </div>
      </div>
    </div>
  );
};

const styles = {
  root: {
    minHeight: "100vh",
    backgroundColor: "#f8f8f8",
    fontFamily: "Segoe UI, sans-serif",
  },
  topNav: {
    backgroundColor: "white",
    padding: "0 30px",
    height: "65px",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
    position: "sticky",
    top: 0,
    zIndex: 100,
  },
  navLeft: { display: "flex", alignItems: "center", gap: "10px" },
  logoImg: {
    width: "38px",
    height: "38px",
    borderRadius: "50%",
    objectFit: "cover",
    border: "2px solid #e84118",
  },
  logoText: { fontSize: "18px", fontWeight: "bold", color: "#e84118" },
  navRight: { display: "flex", alignItems: "center", gap: "10px" },
  loginBtn: {
    display: "flex",
    alignItems: "center",
    padding: "9px 20px",
    backgroundColor: "#e84118",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "14px",
    fontWeight: "bold",
  },
  registerBtn: {
    padding: "9px 20px",
    backgroundColor: "white",
    color: "#e84118",
    border: "2px solid #e84118",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "14px",
    fontWeight: "bold",
  },
  heroBanner: {
    padding: "60px 40px",
    position: "relative",
    minHeight: "200px",
    display: "flex",
    alignItems: "center",
  },
  bannerContent: {
    display: "flex",
    alignItems: "center",
    gap: "25px",
    maxWidth: "1200px",
    margin: "0 auto",
    width: "100%",
  },
  bannerTitle: {
    fontSize: "36px",
    fontWeight: "bold",
    color: "white",
    margin: "0 0 8px 0",
  },
  bannerSubtitle: {
    fontSize: "16px",
    color: "rgba(255,255,255,0.85)",
    margin: "0 0 20px 0",
  },
  bannerBtn: {
    padding: "12px 28px",
    backgroundColor: "white",
    color: "#e84118",
    border: "none",
    borderRadius: "30px",
    cursor: "pointer",
    fontSize: "14px",
    fontWeight: "bold",
  },
  bannerDots: {
    position: "absolute",
    bottom: "15px",
    left: "50%",
    transform: "translateX(-50%)",
    display: "flex",
    gap: "6px",
    alignItems: "center",
  },
  dot: {
    height: "8px",
    borderRadius: "4px",
    cursor: "pointer",
    transition: "all 0.3s",
  },
  mainContent: { padding: "30px 40px", maxWidth: "1200px", margin: "0 auto" },
  section: { marginBottom: "40px" },
  sectionHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "20px",
  },
  sectionTitle: {
    fontSize: "22px",
    fontWeight: "bold",
    color: "#1a1a2e",
    margin: "0 0 20px 0",
  },
  viewAllBtn: {
    padding: "8px 18px",
    backgroundColor: "#fff3f0",
    color: "#e84118",
    border: "none",
    borderRadius: "20px",
    cursor: "pointer",
    fontSize: "13px",
    fontWeight: "bold",
  },
  categoriesGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(8, 1fr)",
    gap: "15px",
  },
  categoryCard: {
    backgroundColor: "white",
    borderRadius: "12px",
    padding: "20px 10px",
    textAlign: "center",
    cursor: "pointer",
    boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
  },
  categoryIcon: {
    display: "flex",
    justifyContent: "center",
    marginBottom: "8px",
  },
  categoryLabel: {
    fontSize: "11px",
    color: "#555",
    fontWeight: "bold",
    margin: 0,
  },
  offersGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: "15px",
  },
  offerCard: {
    background: "linear-gradient(135deg, #e84118, #f39c12)",
    padding: "20px",
    borderRadius: "12px",
    color: "white",
  },
  offerDiscount: { fontSize: "32px", fontWeight: "bold", marginBottom: "5px" },
  offerTitle: { fontSize: "15px", fontWeight: "bold", margin: "0 0 5px 0" },
  offerShop: { fontSize: "12px", opacity: 0.85, margin: "0 0 5px 0" },
  offerDate: { fontSize: "11px", opacity: 0.75, margin: 0 },
  shopsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: "20px",
  },
  shopCard: {
    backgroundColor: "white",
    borderRadius: "12px",
    padding: "20px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
    textAlign: "center",
  },
  shopLogoBox: { marginBottom: "12px" },
  shopLogo: {
    width: "70px",
    height: "70px",
    borderRadius: "12px",
    objectFit: "cover",
    border: "2px solid #e84118",
  },
  shopLogoPlaceholder: {
    width: "70px",
    height: "70px",
    borderRadius: "12px",
    backgroundColor: "#e84118",
    color: "white",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "28px",
    fontWeight: "bold",
    margin: "0 auto",
  },
  shopName: {
    fontSize: "15px",
    fontWeight: "bold",
    color: "#1a1a2e",
    margin: "0 0 5px 0",
  },
  shopCategory: { fontSize: "12px", color: "#888", margin: "0 0 8px 0" },
  shopMeta: {
    display: "flex",
    gap: "8px",
    justifyContent: "center",
    marginBottom: "5px",
    flexWrap: "wrap",
  },
  metaItem: {
    fontSize: "11px",
    backgroundColor: "#fff3f0",
    color: "#e84118",
    padding: "2px 8px",
    borderRadius: "10px",
    display: "flex",
    alignItems: "center",
    gap: "3px",
  },
  shopTiming: {
    fontSize: "11px",
    color: "#aaa",
    margin: 0,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "4px",
  },
  ctaBox: {
    background: "linear-gradient(135deg, #1a1a2e, #16425b)",
    borderRadius: "16px",
    padding: "50px",
    textAlign: "center",
    marginBottom: "30px",
  },
  ctaTitle: {
    fontSize: "28px",
    fontWeight: "bold",
    color: "white",
    margin: "0 0 10px 0",
  },
  ctaSubtitle: {
    fontSize: "15px",
    color: "rgba(255,255,255,0.7)",
    margin: "0 0 25px 0",
  },
  ctaBtns: { display: "flex", gap: "15px", justifyContent: "center" },
  ctaBtnPrimary: {
    padding: "12px 35px",
    backgroundColor: "#e84118",
    color: "white",
    border: "none",
    borderRadius: "30px",
    cursor: "pointer",
    fontSize: "15px",
    fontWeight: "bold",
  },
  ctaBtnSecondary: {
    padding: "12px 35px",
    backgroundColor: "transparent",
    color: "white",
    border: "2px solid white",
    borderRadius: "30px",
    cursor: "pointer",
    fontSize: "15px",
    fontWeight: "bold",
  },
  footer: { textAlign: "center", padding: "20px 0" },
  footerText: { fontSize: "13px", color: "#aaa" },
};

export default PublicHome;
