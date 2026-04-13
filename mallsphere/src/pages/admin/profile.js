import React, { useState, useEffect } from "react";
import API from "../../api/axios";

const Profile = ({ setActive }) => {
  const [admin, setAdmin] = useState(null);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [editMode, setEditMode] = useState(false);
  const [adminName, setAdminName] = useState("");
  const [adminPhone, setAdminPhone] = useState("");
  const [photoFile, setPhotoFile] = useState(null);
  const [photoPreview, setPhotoPreview] = useState(null);
  const [uploading, setUploading] = useState(false);

  // ─── FETCH PROFILE ────────────────────────────────────────
  const fetchProfile = async () => {
    try {
      const res = await API.get("/auth/admin/profile");
      setAdmin(res.data);
      setAdminName(res.data.admin_name);
      setAdminPhone(res.data.admin_phone);
    } catch (err) {
      setError("Failed to load profile");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  // ─── PHOTO PREVIEW ────────────────────────────────────────
  const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setPhotoFile(file);
      setPhotoPreview(URL.createObjectURL(file));
    }
  };

  // ─── UPLOAD PHOTO ─────────────────────────────────────────
  const handleUploadPhoto = async () => {
    if (!photoFile) return;
    setUploading(true);
    try {
      const formData = new FormData();
      formData.append("photo", photoFile);
      await API.post("/auth/admin/upload-photo", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      setMessage("Profile photo updated successfully!");
      setPhotoFile(null);
      fetchProfile();
    } catch (err) {
      setError("Failed to upload photo");
    } finally {
      setUploading(false);
    }
  };

  // ─── UPDATE PROFILE ───────────────────────────────────────
  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      await API.put("/auth/admin/profile", {
        admin_name: adminName,
        admin_phone: adminPhone,
      });
      setMessage("Profile updated successfully!");
      setEditMode(false);
      fetchProfile();
    } catch (err) {
      setError("Failed to update profile");
    }
  };

  if (loading) return <p style={styles.loading}>Loading profile...</p>;

  return (
    <div>
      {/* Header */}
      <div style={styles.pageHeader}>
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <button style={styles.backBtn} onClick={() => setActive('home')}>
  ← Back
</button>
          <div>
            <h1 style={styles.pageTitle}>My Profile</h1>
            <p style={styles.pageSubtitle}>
              View and update your admin profile
            </p>
          </div>
        </div>
      </div>

      {/* Messages */}
      {message && (
        <div style={styles.successMsg}>
          {message}
          <button style={styles.closeMsg} onClick={() => setMessage("")}>
            x
          </button>
        </div>
      )}
      {error && (
        <div style={styles.errorMsg}>
          {error}
          <button style={styles.closeMsg} onClick={() => setError("")}>
            x
          </button>
        </div>
      )}

      <div style={styles.profileGrid}>
        {/* ── LEFT: Photo Card ── */}
        <div style={styles.photoCard}>
          {/* Photo */}
          <div style={styles.photoWrapper}>
            {photoPreview ? (
              <img src={photoPreview} alt="preview" style={styles.photoImg} />
            ) : admin?.profile_photo ? (
              <img
                src={"http://localhost:5000/uploads/" + admin.profile_photo}
                alt="profile"
                style={styles.photoImg}
              />
            ) : (
              <div style={styles.photoPlaceholder}>
                {admin?.admin_name?.charAt(0).toUpperCase() || "A"}
              </div>
            )}
          </div>

          {/* Name + Role */}
          <h2 style={styles.adminName}>{admin?.admin_name}</h2>
          <span style={styles.adminRole}>Administrator</span>

          {/* Upload Photo */}
          <div style={styles.uploadSection}>
            <label style={styles.uploadLabel}>
              Choose Photo
              <input
                type="file"
                accept="image/*"
                onChange={handlePhotoChange}
                style={{ display: "none" }}
              />
            </label>
            {photoFile && (
              <button
                style={styles.uploadBtn}
                onClick={handleUploadPhoto}
                disabled={uploading}
              >
                {uploading ? "Uploading..." : "Save Photo"}
              </button>
            )}
          </div>
        </div>

        {/* ── RIGHT: Details Card ── */}
        <div style={styles.detailsCard}>
          <div style={styles.detailsHeader}>
            <h3 style={styles.detailsTitle}>Profile Details</h3>
            <button
              style={styles.editBtn}
              onClick={() => setEditMode(!editMode)}
            >
              {editMode ? "Cancel" : "Edit Profile"}
            </button>
          </div>

          {editMode ? (
            // ── EDIT FORM ──
            <form onSubmit={handleUpdate}>
              <div style={styles.formGroup}>
                <label style={styles.label}>Full Name</label>
                <input
                  style={styles.input}
                  value={adminName}
                  onChange={(e) => setAdminName(e.target.value)}
                  required
                />
              </div>
              <div style={styles.formGroup}>
                <label style={styles.label}>Phone</label>
                <input
                  style={styles.input}
                  value={adminPhone}
                  onChange={(e) => setAdminPhone(e.target.value)}
                />
              </div>
              <div style={styles.formGroup}>
                <label style={styles.label}>Email (cannot be changed)</label>
                <input
                  style={{
                    ...styles.input,
                    backgroundColor: "#f0f2f5",
                    color: "#888",
                  }}
                  value={admin?.admin_email}
                  disabled
                />
              </div>
              <button style={styles.saveBtn} type="submit">
                Save Changes
              </button>
            </form>
          ) : (
            // ── VIEW MODE ──
            <div>
              <div style={styles.detailRow}>
                <span style={styles.detailKey}>Full Name</span>
                <span style={styles.detailValue}>{admin?.admin_name}</span>
              </div>
              <div style={styles.detailRow}>
                <span style={styles.detailKey}>Email</span>
                <span style={styles.detailValue}>{admin?.admin_email}</span>
              </div>
              <div style={styles.detailRow}>
                <span style={styles.detailKey}>Phone</span>
                <span style={styles.detailValue}>
                  {admin?.admin_phone || "Not set"}
                </span>
              </div>
              <div style={styles.detailRow}>
                <span style={styles.detailKey}>Role</span>
                <span style={styles.detailValue}>
                  <span style={styles.roleBadge}>Administrator</span>
                </span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const styles = {
  loading: { textAlign: "center", color: "#888", marginTop: "50px" },
  backBtn: {
    padding: "8px 16px",
    backgroundColor: "#f0f2f5",
    color: "#16425b",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "13px",
    fontWeight: "bold",
  },
  pageHeader: { marginBottom: "25px" },
  pageTitle: {
    fontSize: "24px",
    color: "#16425b",
    marginBottom: "5px",
    fontWeight: "bold",
  },
  pageSubtitle: { color: "#888", fontSize: "14px", margin: 0 },
  successMsg: {
    backgroundColor: "#e8f5e9",
    color: "#27ae60",
    padding: "12px 16px",
    borderRadius: "8px",
    marginBottom: "20px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  errorMsg: {
    backgroundColor: "#fdecea",
    color: "#e74c3c",
    padding: "12px 16px",
    borderRadius: "8px",
    marginBottom: "20px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  closeMsg: {
    background: "none",
    border: "none",
    cursor: "pointer",
    fontSize: "18px",
    color: "inherit",
  },
  profileGrid: {
    display: "grid",
    gridTemplateColumns: "280px 1fr",
    gap: "25px",
  },

  // Photo Card
  photoCard: {
    backgroundColor: "white",
    borderRadius: "12px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
    padding: "30px 20px",
    textAlign: "center",
  },
  photoWrapper: { marginBottom: "15px" },
  photoImg: {
    width: "120px",
    height: "120px",
    borderRadius: "50%",
    objectFit: "cover",
    border: "4px solid #16425b",
  },
  photoPlaceholder: {
    width: "120px",
    height: "120px",
    borderRadius: "50%",
    backgroundColor: "#16425b",
    color: "white",
    fontSize: "48px",
    fontWeight: "bold",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    margin: "0 auto",
  },
  adminName: {
    fontSize: "18px",
    color: "#333",
    fontWeight: "bold",
    margin: "0 0 8px 0",
  },
  adminRole: {
    fontSize: "12px",
    backgroundColor: "#e8f0fe",
    color: "#16425b",
    padding: "3px 12px",
    borderRadius: "20px",
    fontWeight: "bold",
  },
  uploadSection: {
    marginTop: "20px",
    display: "flex",
    flexDirection: "column",
    gap: "10px",
    alignItems: "center",
  },
  uploadLabel: {
    padding: "9px 20px",
    backgroundColor: "#f0f2f5",
    color: "#16425b",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "13px",
    fontWeight: "bold",
    border: "1px solid #ddd",
  },
  uploadBtn: {
    padding: "9px 20px",
    backgroundColor: "#16425b",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "13px",
    fontWeight: "bold",
    width: "100%",
  },

  // Details Card
  detailsCard: {
    backgroundColor: "white",
    borderRadius: "12px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
    padding: "30px",
  },
  detailsHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "25px",
  },
  detailsTitle: {
    fontSize: "16px",
    color: "#16425b",
    fontWeight: "bold",
    margin: 0,
  },
  editBtn: {
    padding: "8px 20px",
    backgroundColor: "#16425b",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "13px",
    fontWeight: "bold",
  },
  detailRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "15px 0",
    borderBottom: "1px solid #f0f2f5",
  },
  detailKey: { fontSize: "13px", color: "#888", fontWeight: "bold" },
  detailValue: { fontSize: "14px", color: "#333" },
  roleBadge: {
    backgroundColor: "#e8f0fe",
    color: "#16425b",
    padding: "3px 12px",
    borderRadius: "20px",
    fontSize: "12px",
    fontWeight: "bold",
  },

  // Form
  formGroup: { marginBottom: "18px" },
  label: {
    display: "block",
    fontSize: "12px",
    fontWeight: "bold",
    color: "#555",
    marginBottom: "6px",
  },
  input: {
    width: "100%",
    padding: "10px 14px",
    borderRadius: "8px",
    border: "1px solid #ddd",
    fontSize: "14px",
    boxSizing: "border-box",
    outline: "none",
  },
  saveBtn: {
    padding: "11px 30px",
    backgroundColor: "#16425b",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "14px",
    fontWeight: "bold",
  },
};

export default Profile;
