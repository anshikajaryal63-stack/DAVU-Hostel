import React, { useState } from "react";

const ViewRooms = () => {
  const [rooms] = useState([
    { id: 1, number: "A-101", capacity: 3, filled: 2, type: "Girls" },
    { id: 2, number: "B-102", capacity: 2, filled: 1, type: "Girls" },
    { id: 3, number: "B-201", capacity: 3, filled: 3, type: "Girls" },
    { id: 4, number: "A-207", capacity: 3, filled: 2, type: "Girls" },
    { id: 5, number: "A-102", capacity: 2, filled: 2, type: "Girls" },
    { id: 6, number: "B-230", capacity: 3, filled: 1, type: "Girls" },
    { id: 7, number: "A-320", capacity: 3, filled: 2, type: "Girls" },
    { id: 8, number: "A-402", capacity: 2, filled: 1, type: "Girls" },
    { id: 9, number: "B-501", capacity: 3, filled: 3, type: "Girls" },
    { id: 10, number: "A-807", capacity: 3, filled: 1, type: "Girls" },
 ]);

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>🏘 View Rooms</h2>

      <div style={styles.tableWrapper}>
        <table style={styles.table}>
          <thead>
            <tr style={styles.headerRow}>
              <th style={styles.th}>Room No.</th>
              <th style={styles.th}>Type</th>
              <th style={styles.th}>Capacity</th>
              <th style={styles.th}>Occupied</th>
              <th style={styles.th}>Available</th>
              <th style={styles.th}>Status</th>
            </tr>
          </thead>
          <tbody>
            {rooms.map((room) => {
              const available = room.capacity - room.filled;
              const isFull = available === 0;

              return (
                <tr key={room.id} style={styles.row}>
                  <td style={styles.td}>{room.number}</td>
                  <td style={styles.td}>{room.type}</td>
                  <td style={styles.td}>{room.capacity}</td>
                  <td style={styles.td}>{room.filled}</td>
                  <td style={styles.td}>{available}</td>
                  <td style={styles.td}>
                    <span
                      style={{
                        ...styles.badge,
                        backgroundColor: isFull ? "#ff4d4d" : "#4caf50",
                      }}
                    >
                      {isFull ? "Full" : "Available"}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

/* ✅ Inline Styles */
const styles = {
  container: {
    padding: "30px",
    background: "#f9fafc",
    minHeight: "100vh",
  },
  heading: {
    fontSize: "26px",
    fontWeight: "bold",
    marginBottom: "20px",
    color: "#333",
  },
  tableWrapper: {
    overflowX: "auto",
    borderRadius: "10px",
    border: "1px solid #ddd",
    background: "#fff",
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
  },
  headerRow: {
    background: " #343a40",
    color: "#fff",
  },
  th: {
    textAlign: "left",
    padding: "12px",
  },
  row: {
    borderBottom: "1px solid #eee",
  },
  td: {
    padding: "12px",
  },
  badge: {
    padding: "5px 10px",
    borderRadius: "20px",
    color: "#fff",
    fontSize: "12px",
  },
};

export default ViewRooms;
