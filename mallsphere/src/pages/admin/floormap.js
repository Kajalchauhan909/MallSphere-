import React, { useState, useEffect } from "react";
import API from "../../api/axios";

const FloorMap = () => {
  const [slots, setSlots] = useState([]);
  const [shops, setShops] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedFloor, setSelectedFloor] = useState(null);

  // ─── FETCH ────────────────────────────────────────────────
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [slotsRes, shopsRes] = await Promise.all([
          API.get("/slots"),
          API.get("/shops"),
        ]);
        setSlots(slotsRes.data);
        setShops(shopsRes.data);

        // Auto select first floor
        const floors = [
          ...new Set(slotsRes.data.map((s) => s.floor_no)),
        ].sort();
        if (floors.length > 0) setSelectedFloor(floors[0]);
      } catch (err) {
        console.log("Fetch error:", err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  // ─── GET UNIQUE FLOORS ────────────────────────────────────
  const floors = [...new Set(slots.map((s) => s.floor_no))].sort();

  // ─── GET SLOTS FOR SELECTED FLOOR ────────────────────────
  const floorSlots = slots.filter((s) => s.floor_no === selectedFloor);

  // ─── GET SHOP NAME FOR SLOT ───────────────────────────────
  const getShopForSlot = (slotId) => {
    return shops.find((s) => s.slot_id === slotId);
  };

  if (loading) return <p style={styles.loading}>Loading floor map...</p>;

  return (
    <div>
      {/* Header */}
      <div style={styles.pageHeader}>
        <div>
          <h1 style={styles.pageTitle}>Floor Map</h1>
          <p style={styles.pageSubtitle}>Visual map of all floors and slots</p>
        </div>
      </div>

      {/* Summary */}
      <div style={styles.summaryCards}>
        <div style={{ ...styles.summaryCard, borderTop: "4px solid #16425b" }}>
          <p style={styles.summaryValue}>{floors.length}</p>
          <p style={styles.summaryLabel}>Total Floors</p>
        </div>
        <div style={{ ...styles.summaryCard, borderTop: "4px solid #27ae60" }}>
          <p style={styles.summaryValue}>
            {slots.filter((s) => s.status === "available").length}
          </p>
          <p style={styles.summaryLabel}>Available</p>
        </div>
        <div style={{ ...styles.summaryCard, borderTop: "4px solid #e94560" }}>
          <p style={styles.summaryValue}>
            {slots.filter((s) => s.status === "occupied").length}
          </p>
          <p style={styles.summaryLabel}>Occupied</p>
        </div>
        <div style={{ ...styles.summaryCard, borderTop: "4px solid #f39c12" }}>
          <p style={styles.summaryValue}>
            {slots.filter((s) => s.status === "reserved").length}
          </p>
          <p style={styles.summaryLabel}>Reserved</p>
        </div>
      </div>

      {floors.length === 0 ? (
        <div style={styles.emptyBox}>
          <p style={styles.noData}>
            No floors found. Add slots first from the Slots section.
          </p>
        </div>
      ) : (
        <>
          {/* Floor Selector */}
          <div style={styles.floorSelector}>
            <span style={styles.floorLabel}>Select Floor:</span>
            {floors.map((floor) => (
              <button
                key={floor}
                style={
                  selectedFloor === floor
                    ? styles.floorBtnActive
                    : styles.floorBtn
                }
                onClick={() => setSelectedFloor(floor)}
              >
                Floor {floor}
              </button>
            ))}
          </div>

          {/* Floor Title */}
          <div style={styles.floorTitle}>
            <h2 style={styles.floorHeading}>Floor {selectedFloor}</h2>
            <p style={styles.floorSubtitle}>
              {floorSlots.length} slots on this floor
            </p>
          </div>

          {/* Slots Grid */}
          {floorSlots.length === 0 ? (
            <div style={styles.emptyBox}>
              <p style={styles.noData}>No slots on this floor.</p>
            </div>
          ) : (
            <div style={styles.slotsGrid}>
              {floorSlots.map((slot) => {
                const shop = getShopForSlot(slot.slot_id);
                return (
                  <div
                    key={slot.slot_id}
                    style={{
                      ...styles.slotBox,
                      backgroundColor:
                        slot.status === "available"
                          ? "#e8f5e9"
                          : slot.status === "occupied"
                            ? "#fdecea"
                            : "#fff8e1",
                      borderColor:
                        slot.status === "available"
                          ? "#27ae60"
                          : slot.status === "occupied"
                            ? "#e94560"
                            : "#f39c12",
                    }}
                  >
                    {/* Slot Number */}
                    <p style={styles.slotNumber}>{slot.slot_no}</p>

                    {/* Shop Name if occupied */}
                    {shop ? (
                      <p style={styles.shopName}>{shop.shop_name}</p>
                    ) : (
                      <p style={styles.noShop}>Empty</p>
                    )}

                    {/* Size */}
                    <p style={styles.slotSize}>{slot.size}</p>

                    {/* Rent */}
                    <p style={styles.slotRent}>Rs.{slot.rent_amount}/mo</p>

                    {/* Status */}
                    <span
                      style={{
                        ...styles.slotStatus,
                        color:
                          slot.status === "available"
                            ? "#27ae60"
                            : slot.status === "occupied"
                              ? "#e94560"
                              : "#f39c12",
                      }}
                    >
                      {slot.status.toUpperCase()}
                    </span>
                  </div>
                );
              })}
            </div>
          )}

          {/* Legend */}
          <div style={styles.legend}>
            <p style={styles.legendTitle}>Legend:</p>
            <div style={styles.legendItems}>
              <div style={styles.legendItem}>
                <div
                  style={{
                    ...styles.legendColor,
                    backgroundColor: "#e8f5e9",
                    border: "2px solid #27ae60",
                  }}
                ></div>
                <span>Available</span>
              </div>
              <div style={styles.legendItem}>
                <div
                  style={{
                    ...styles.legendColor,
                    backgroundColor: "#fdecea",
                    border: "2px solid #e94560",
                  }}
                ></div>
                <span>Occupied</span>
              </div>
              <div style={styles.legendItem}>
                <div
                  style={{
                    ...styles.legendColor,
                    backgroundColor: "#fff8e1",
                    border: "2px solid #f39c12",
                  }}
                ></div>
                <span>Reserved</span>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

const styles = {
  loading: { textAlign: "center", color: "#888", marginTop: "50px" },
  pageHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "20px",
  },
  pageTitle: {
    fontSize: "24px",
    color: "#16425b",
    marginBottom: "5px",
    fontWeight: "bold",
  },
  pageSubtitle: { color: "#888", fontSize: "14px", margin: 0 },
  summaryCards: {
    display: "grid",
    gridTemplateColumns: "repeat(4, 1fr)",
    gap: "16px",
    marginBottom: "25px",
  },
  summaryCard: {
    backgroundColor: "white",
    padding: "20px",
    borderRadius: "10px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
    textAlign: "center",
  },
  summaryValue: {
    fontSize: "28px",
    fontWeight: "bold",
    color: "#16425b",
    margin: 0,
  },
  summaryLabel: { fontSize: "13px", color: "#888", margin: "5px 0 0 0" },
  emptyBox: {
    backgroundColor: "white",
    borderRadius: "10px",
    padding: "40px",
    textAlign: "center",
  },
  noData: { color: "#888", fontSize: "14px" },
  floorSelector: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    marginBottom: "20px",
    flexWrap: "wrap",
  },
  floorLabel: { fontSize: "14px", color: "#555", fontWeight: "bold" },
  floorBtn: {
    padding: "10px 20px",
    backgroundColor: "white",
    color: "#16425b",
    border: "2px solid #16425b",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "bold",
    fontSize: "14px",
  },
  floorBtnActive: {
    padding: "10px 20px",
    backgroundColor: "#16425b",
    color: "white",
    border: "2px solid #16425b",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "bold",
    fontSize: "14px",
  },
  floorTitle: { marginBottom: "20px" },
  floorHeading: {
    fontSize: "20px",
    color: "#16425b",
    margin: "0 0 5px 0",
    fontWeight: "bold",
  },
  floorSubtitle: { fontSize: "13px", color: "#888", margin: 0 },
  slotsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(5, 1fr)",
    gap: "15px",
    marginBottom: "25px",
  },
  slotBox: {
    padding: "15px",
    borderRadius: "10px",
    border: "2px solid",
    textAlign: "center",
    cursor: "default",
  },
  slotNumber: {
    fontWeight: "bold",
    fontSize: "18px",
    color: "#1a1a2e",
    margin: "0 0 5px 0",
  },
  shopName: {
    fontSize: "12px",
    color: "#16425b",
    fontWeight: "bold",
    margin: "0 0 4px 0",
  },
  noShop: { fontSize: "12px", color: "#aaa", margin: "0 0 4px 0" },
  slotSize: { fontSize: "11px", color: "#888", margin: "0 0 3px 0" },
  slotRent: {
    fontSize: "12px",
    fontWeight: "bold",
    color: "#333",
    margin: "0 0 8px 0",
  },
  slotStatus: { fontSize: "10px", fontWeight: "bold", letterSpacing: "1px" },
  legend: {
    backgroundColor: "white",
    padding: "15px 20px",
    borderRadius: "10px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
  },
  legendTitle: {
    fontSize: "13px",
    fontWeight: "bold",
    color: "#555",
    margin: "0 0 10px 0",
  },
  legendItems: { display: "flex", gap: "25px" },
  legendItem: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    fontSize: "13px",
    color: "#555",
  },
  legendColor: { width: "20px", height: "20px", borderRadius: "4px" },
};

export default FloorMap;
