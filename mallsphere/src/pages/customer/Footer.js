import React from 'react';
import {
  MdLocationOn, MdPhone, MdEmail,
  MdFacebook, MdStore,
} from 'react-icons/md';
import { FaTwitter, FaInstagram, FaYoutube } from 'react-icons/fa';

const Footer = ({ setActive }) => {
  return (
    <footer style={styles.footer}>

      {/* Top Section */}
      <div style={styles.topSection}>

        {/* Logo + Tagline */}
        <div style={styles.logoSection}>
          <div style={styles.logoRow}>
            <MdStore size={32} color="#e84118" />
            <span style={styles.logoText}>MallSphere</span>
          </div>
          <p style={styles.tagline}>
            Your ultimate shopping destination. Explore hundreds of shops,
            exclusive offers, and amazing experiences all under one roof.
          </p>
          {/* Social Icons */}
          <div style={styles.socialRow}>
            <button style={styles.socialBtn}>
              <MdFacebook size={20} />
            </button>
            <button style={styles.socialBtn}>
              <FaTwitter size={18} />
            </button>
            <button style={styles.socialBtn}>
              <FaInstagram size={18} />
            </button>
            <button style={styles.socialBtn}>
              <FaYoutube size={18} />
            </button>
          </div>
        </div>

        {/* Quick Links */}
        <div style={styles.linksSection}>
          <h3 style={styles.sectionTitle}>Quick Links</h3>
          <ul style={styles.linkList}>
            <li style={styles.linkItem} onClick={() => setActive('home')}>Home</li>
            <li style={styles.linkItem} onClick={() => setActive('shops')}>Shops</li>
            <li style={styles.linkItem} onClick={() => setActive('offers')}>Offers</li>
            <li style={styles.linkItem} onClick={() => setActive('feedback')}>Feedback</li>
            <li style={styles.linkItem} onClick={() => setActive('profile')}>My Profile</li>
          </ul>
        </div>

        {/* Contact Info */}
        <div style={styles.contactSection}>
          <h3 style={styles.sectionTitle}>Contact Us</h3>
          <div style={styles.contactItem}>
            <MdLocationOn size={18} color="#e84118" style={{ flexShrink: 0 }} />
            <span>MallSphere Complex, Main Road, Indore, MP 452001</span>
          </div>
          <div style={styles.contactItem}>
            <MdPhone size={18} color="#e84118" style={{ flexShrink: 0 }} />
            <span>+91 9999999999</span>
          </div>
          <div style={styles.contactItem}>
            <MdEmail size={18} color="#e84118" style={{ flexShrink: 0 }} />
            <span>info@mallsphere.com</span>
          </div>
        </div>

        {/* Opening Hours */}
        <div style={styles.hoursSection}>
          <h3 style={styles.sectionTitle}>Mall Hours</h3>
          <div style={styles.hoursRow}>
            <span style={styles.hoursDay}>Mon - Fri</span>
            <span style={styles.hoursTime}>10:00 AM - 10:00 PM</span>
          </div>
          <div style={styles.hoursRow}>
            <span style={styles.hoursDay}>Saturday</span>
            <span style={styles.hoursTime}>9:00 AM - 11:00 PM</span>
          </div>
          <div style={styles.hoursRow}>
            <span style={styles.hoursDay}>Sunday</span>
            <span style={styles.hoursTime}>10:00 AM - 9:00 PM</span>
          </div>
          <div style={styles.openBadge}>
            Open Today
          </div>
        </div>

      </div>

      {/* Divider */}
      <div style={styles.divider}></div>

      {/* Bottom Section */}
      <div style={styles.bottomSection}>
        <p style={styles.copyright}>
          © {new Date().getFullYear()} MallSphere. All rights reserved.
        </p>
        <div style={styles.bottomLinks}>
          <span style={styles.bottomLink}>Privacy Policy</span>
          <span style={styles.dot}>•</span>
          <span style={styles.bottomLink}>Terms of Service</span>
          <span style={styles.dot}>•</span>
          <span style={styles.bottomLink}>Cookie Policy</span>
        </div>
      </div>

    </footer>
  );
};

const styles = {
  footer: { backgroundColor: '#1a1a2e', color: 'white', marginTop: '40px' },
  topSection: { display: 'grid', gridTemplateColumns: '2fr 1fr 1.5fr 1.5fr', gap: '40px', padding: '50px 40px', maxWidth: '1200px', margin: '0 auto' },

  // Logo
  logoSection: {},
  logoRow: { display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '15px' },
  logoText: { fontSize: '20px', fontWeight: 'bold', color: 'white' },
  tagline: { fontSize: '13px', color: 'rgba(255,255,255,0.6)', lineHeight: '1.7', margin: '0 0 20px 0' },
  socialRow: { display: 'flex', gap: '10px' },
  socialBtn: { width: '36px', height: '36px', borderRadius: '50%', backgroundColor: 'rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', textDecoration: 'none', transition: 'background 0.2s' },

  // Links
  linksSection: {},
  sectionTitle: { fontSize: '15px', fontWeight: 'bold', color: 'white', margin: '0 0 20px 0', borderBottom: '2px solid #e84118', paddingBottom: '8px', display: 'inline-block' },
  linkList: { listStyle: 'none', padding: 0, margin: 0 },
  linkItem: { fontSize: '13px', color: 'rgba(255,255,255,0.6)', padding: '6px 0', cursor: 'pointer', transition: 'color 0.2s' },

  // Contact
  contactSection: {},
  contactItem: { display: 'flex', alignItems: 'flex-start', gap: '10px', marginBottom: '15px', fontSize: '13px', color: 'rgba(255,255,255,0.6)', lineHeight: '1.5' },

  // Hours
  hoursSection: {},
  hoursRow: { display: 'flex', justifyContent: 'space-between', marginBottom: '10px' },
  hoursDay: { fontSize: '13px', color: 'rgba(255,255,255,0.6)' },
  hoursTime: { fontSize: '13px', color: 'white', fontWeight: 'bold' },
  openBadge: { display: 'inline-block', backgroundColor: '#27ae60', color: 'white', padding: '4px 14px', borderRadius: '20px', fontSize: '12px', fontWeight: 'bold', marginTop: '10px' },

  // Bottom
  divider: { height: '1px', backgroundColor: 'rgba(255,255,255,0.1)', margin: '0 40px' },
  bottomSection: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '20px 40px', maxWidth: '1200px', margin: '0 auto' },
  copyright: { fontSize: '13px', color: 'rgba(255,255,255,0.4)', margin: 0 },
  bottomLinks: { display: 'flex', alignItems: 'center', gap: '10px' },
  bottomLink: { fontSize: '12px', color: 'rgba(255,255,255,0.4)', cursor: 'pointer' },
  dot: { color: 'rgba(255,255,255,0.2)', fontSize: '12px' },
};

export default Footer;