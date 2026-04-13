import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";
import { useAuth } from "../context/AuthContext";
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";
import { MdAdminPanelSettings, MdHome } from "react-icons/md";
import { FaStore, FaUser } from "react-icons/fa";
import logo from "../assets/logo.webp";
import background from "../assets/background.png";

const Login = () => {
  const [activeTab, setActiveTab] = useState("login");
  const [role, setRole] = useState("admin");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [forgotEmail, setForgotEmail] = useState("");

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(""); setMessage("");
    try {
      let response;
      if (role === "admin") {
        response = await API.post("/auth/admin/login", {
          admin_email: loginEmail,
          admin_password: loginPassword,
        });
      } else if (role === "shopowner") {
        response = await API.post("/auth/shopowner/login", {
          owner_email: loginEmail,
          owner_password: loginPassword,
        });
      } else if (role === "customer") {
        response = await API.post("/auth/customer/login", {
          customer_email: loginEmail,
        });
      }
      const { token, name } = response.data;
      login(token, role, name);
      if (role === "admin") navigate("/admin/dashboard");
      else if (role === "shopowner") navigate("/shopowner/dashboard");
      else navigate("/customer/home");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleForgotPassword = (e) => {
    e.preventDefault();
    setMessage(""); setError("");
    if (!forgotEmail) { setError("Please enter your email."); return; }
    setMessage("Password reset link sent to " + forgotEmail);
    setForgotEmail("");
  };

  const handleRoleChange = (newRole) => {
    setRole(newRole);
    setActiveTab("login");
    setError(""); setMessage("");
    setLoginEmail(""); setLoginPassword("");
  };

  return (
    <div style={styles.container}>
      <div style={styles.overlay}></div>
      <div style={styles.card}>

        {/* Back to Home */}
        <button style={styles.homeBtn} onClick={() => navigate('/')}>
          <MdHome size={15} style={{ marginRight: 5 }} />
          Back to Home
        </button>

        {/* Logo */}
        <div style={styles.logoArea}>
          <img src={logo} alt="MallSphere Logo" style={styles.logo} />
          <p style={styles.logoSubtext}>Mall Management System</p>
        </div>

        {/* Role Selector */}
        <div style={styles.roleSelector}>
          <button
            style={role === "admin" ? styles.roleActive : styles.roleBtn}
            onClick={() => handleRoleChange("admin")}
          >
            <MdAdminPanelSettings size={16} style={{ marginRight: 5 }} />
            Admin
          </button>
          <button
            style={role === "shopowner" ? styles.roleActive : styles.roleBtn}
            onClick={() => handleRoleChange("shopowner")}
          >
            <FaStore size={14} style={{ marginRight: 5 }} />
            Shop Owner
          </button>
          <button
            style={role === "customer" ? styles.roleActive : styles.roleBtn}
            onClick={() => handleRoleChange("customer")}
          >
            <FaUser size={13} style={{ marginRight: 5 }} />
            Customer
          </button>
        </div>

        {/* Tabs */}
        <div style={styles.tabs}>
          <button
            style={activeTab === "login" ? styles.tabActive : styles.tab}
            onClick={() => { setActiveTab("login"); setError(""); setMessage(""); }}
          >
            Login
          </button>
          {/* Forgot Password - only admin and shopowner */}
          {role !== "customer" && (
            <button
              style={activeTab === "forgot" ? styles.tabActive : styles.tab}
              onClick={() => { setActiveTab("forgot"); setError(""); setMessage(""); }}
            >
              Forgot Password
            </button>
          )}
        </div>

        {/* Messages */}
        {error && <p style={styles.error}>{error}</p>}
        {message && <p style={styles.success}>{message}</p>}

        {/* ─── LOGIN FORM ─── */}
        {activeTab === "login" && (
          <form onSubmit={handleLogin}>
            <div style={styles.group}>
              <label style={styles.label}>Email</label>
              <input
                style={styles.input}
                type="email"
                placeholder="Enter your email"
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                required
              />
            </div>

            {role !== "customer" && (
              <div style={styles.group}>
                <label style={styles.label}>Password</label>
                <div style={styles.passwordWrapper}>
                  <input
                    style={styles.passwordInput}
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    required
                  />
                  <button
                    type="button"
                    style={styles.eyeBtn}
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword
                      ? <AiOutlineEyeInvisible size={20} color="#16425b" />
                      : <AiOutlineEye size={20} color="#16425b" />
                    }
                  </button>
                </div>
              </div>
            )}

            {role === "customer" && (
              <p style={styles.hint}>
                Enter your registered email to login. No password required.
              </p>
            )}

            <button
              style={loading ? styles.buttonDisabled : styles.button}
              type="submit"
              disabled={loading}
            >
              {loading ? "Logging in..." : "Login"}
            </button>

            {/* Register link for shopowner and customer */}
            {role !== "admin" && (
              <p style={styles.registerLink}>
                Don't have an account?{' '}
                <span
                  style={styles.registerLinkBtn}
                  onClick={() => navigate('/register')}
                >
                  Register here
                </span>
              </p>
            )}
          </form>
        )}

        {/* ─── FORGOT PASSWORD (Admin + ShopOwner only) ─── */}
        {activeTab === "forgot" && role !== "customer" && (
          <form onSubmit={handleForgotPassword}>
            <p style={styles.forgotText}>
              Enter your email and we will send you a password reset link.
            </p>
            <div style={styles.group}>
              <label style={styles.label}>Email</label>
              <input
                style={styles.input}
                type="email"
                placeholder="Enter your email"
                value={forgotEmail}
                onChange={(e) => setForgotEmail(e.target.value)}
                required
              />
            </div>
            <button
              style={loading ? styles.buttonDisabled : styles.button}
              type="submit"
              disabled={loading}
            >
              Send Reset Link
            </button>
          </form>
        )}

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
  homeBtn: {
    display: 'flex', alignItems: 'center', padding: '6px 14px',
    backgroundColor: '#ddd', color: '#16425b', border: 'none',
    borderRadius: '20px', cursor: 'pointer', fontSize: '12px', fontWeight: 'bold',
    marginBottom: '15px',
  },
  logoArea: { textAlign: "center", marginBottom: "20px" },
  logo: { width: '100px', height: '100px', objectFit: 'cover', backgroundColor: 'white' },
  logoSubtext: { fontSize: "13px", color: "#888", margin: "4px 0 0 0", letterSpacing: "1px" },
  roleSelector: { display: "flex", gap: "8px", marginBottom: "20px" },
  roleBtn: {
    flex: 1, padding: "9px 5px", backgroundColor: "#f0f2f5", color: "#555",
    border: "2px solid transparent", borderRadius: "8px", cursor: "pointer",
    fontSize: "12px", fontWeight: "bold", display: "flex", alignItems: "center", justifyContent: "center",
  },
  roleActive: {
   
    flex: 1, padding: '9px 5px', backgroundColor: '#e8f4f8', color: '#16425b',
    border: "2px solid #16425b", borderRadius: "8px", cursor: "pointer",
    fontSize: "12px", fontWeight: "bold", display: "flex", alignItems: "center", justifyContent: "center",
  },
  tabs: {
    display: "flex", borderBottom: "2px solid #f0f2f5",
    marginBottom: "20px", gap: "5px",
  },
  tab: {
    flex: 1, padding: "10px", backgroundColor: "transparent", color: "#888",
    border: "none", borderBottom: "2px solid transparent", cursor: "pointer",
    fontSize: "13px", fontWeight: "bold", marginBottom: "-2px",
  },
  tabActive: {
    flex: 1, padding: "10px", backgroundColor: "transparent", color: "#16425b",
    border: "none", borderBottom: "2px solid #16425b", cursor: "pointer",
    fontSize: "13px", fontWeight: "bold", marginBottom: "-2px",
  },
  group: { marginBottom: "15px" },
  label: { display: "block", marginBottom: "6px", fontWeight: "bold", color: "#333", fontSize: "13px" },
  input: {
    width: "100%", padding: "11px 14px", borderRadius: "8px",
    border: "1px solid #ddd", fontSize: "14px", boxSizing: "border-box", outline: "none",
  },
  passwordWrapper: {
    display: "flex", alignItems: "center",
    border: "1px solid #ddd", borderRadius: "8px", overflow: "hidden",
  },
  passwordInput: {
    flex: 1, padding: "11px 14px", border: "none",
    fontSize: "14px", outline: "none", boxSizing: "border-box",
  },
  eyeBtn: {
    padding: "11px 12px", backgroundColor: "transparent",
    border: "none", cursor: "pointer", display: "flex", alignItems: "center",
  },
  button: {
    width: "100%", padding: "13px", backgroundColor: "#16425b",
    color: "white", border: "none", borderRadius: "8px",
    fontSize: "15px", fontWeight: "bold", cursor: "pointer", marginTop: "5px",
  },
  buttonDisabled: {
    width: "100%", padding: "13px", backgroundColor: "#aaa",
    color: "white", border: "none", borderRadius: "8px",
    fontSize: "15px", fontWeight: "bold", cursor: "not-allowed", marginTop: "5px",
  },
  error: {
    color: "#e74c3c", backgroundColor: "#fdecea", padding: "10px",
    borderRadius: "8px", fontSize: "13px", marginBottom: "15px", textAlign: "center",
  },
  success: {
    color: "#27ae60", backgroundColor: "#e8f5e9", padding: "10px",
    borderRadius: "8px", fontSize: "13px", marginBottom: "15px", textAlign: "center",
  },
  forgotText: { color: "#888", fontSize: "13px", marginBottom: "15px", textAlign: "center" },
  hint: { color: "#888", fontSize: "12px", marginBottom: "15px", textAlign: "center", fontStyle: "italic" },
  registerLink: { textAlign: "center", fontSize: "13px", color: "#888", marginTop: "15px" },
  registerLinkBtn: { color: "#16425b", cursor: "pointer", fontWeight: "bold" },
};

export default Login;