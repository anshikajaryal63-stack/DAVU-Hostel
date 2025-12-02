import React, { useState } from "react";

const AllotRoom = () => {
  // Demo data — replace with API data later
  const [students] = useState([
    { id: 1, name: "Riya Sharma" },
    { id: 2, name: "Anu Gupta" },
    { id: 3, name: "Harshita Singh" },
    { id: 4, name: "Pihu Sharma" },
    { id: 5, name: "Sonam Rana" },
    { id: 6, name: "Arshita Singh" },
  ]);

  const [rooms] = useState([
    { id: 1, roomNo: "A-101" },
    { id: 2, roomNo: "A-205" },
    { id: 3, roomNo: "B-302" },
    {id: 4, roomNo: "A-301" },
    { id: 5, roomNo: "A-605" },
    { id: 6, roomNo: "B-502" },
  ]);

  const [record, setRecord] = useState([]);
  const [data, setData] = useState({
    studentId: "",
    roomId: "",
    date: "",
  });

  const submitHandler = (e) => {
    e.preventDefault();

    if (!data.studentId || !data.roomId || !data.date) {
      alert("Please fill all fields!");
      return;
    }

    const newEntry = {
      id: record.length + 1,
      studentName: students.find((s) => s.id === parseInt(data.studentId)).name,
      roomNo: rooms.find((r) => r.id === parseInt(data.roomId)).roomNo,
      date: data.date,
    };

    setRecord([...record, newEntry]);
    setData({ studentId: "", roomId: "", date: "" });
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>🛏 Allot Room</h2>

      {/* ✅ FORM */}
      <form style={styles.form} onSubmit={submitHandler}>
        <select
          style={styles.input}
          value={data.studentId}
          onChange={(e) => setData({ ...data, studentId: e.target.value })}
        >
          <option value="">Select Student</option>
          {students.map((s) => (
            <option key={s.id} value={s.id}>
              {s.name}
            </option>
          ))}
        </select>

        <select
          style={styles.input}
          value={data.roomId}
          onChange={(e) => setData({ ...data, roomId: e.target.value })}
        >
          <option value="">Select Room</option>
          {rooms.map((r) => (
            <option key={r.id} value={r.id}>
              {r.roomNo}
            </option>
          ))}
        </select>

        <input
          type="date"
          style={styles.input}
          value={data.date}
          onChange={(e) => setData({ ...data, date: e.target.value })}
        />

        <button style={styles.button} type="submit">
          ✅ Allot
        </button>
      </form>

      {/* ✅ RECORD TABLE */}
      <div style={styles.tableWrapper}>
        <table style={styles.table}>
          <thead>
            <tr style={styles.headerRow}>
              <th style={styles.th}>ID</th>
              <th style={styles.th}>Student Name</th>
              <th style={styles.th}>Room No</th>
              <th style={styles.th}>Allotment Date</th>
            </tr>
          </thead>

          <tbody>
            {record.map((row) => (
              <tr key={row.id} style={styles.row}>
                <td style={styles.td}>{row.id}</td>
                <td style={styles.td}>{row.studentName}</td>
                <td style={styles.td}>{row.roomNo}</td>
                <td style={styles.td}>{row.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

/* ✅ CSS Styles */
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
  },
  form: {
    display: "flex",
    gap: "10px",
    marginBottom: "25px",
  },
  input: {
    padding: "10px",
    borderRadius: "5px",
    border: "1px solid #ccc",
    flex: "1",
  },
  button: {
    padding: "10px 15px",
    background: " #343a40",
    color: "#fff",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },
  tableWrapper: {
    border: "1px solid #ddd",
    borderRadius: "8px",
    overflowX: "auto",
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
    padding: "12px",
    textAlign: "left",
  },
  td: {
    padding: "12px",
  },
  row: {
    borderBottom: "1px solid #eee",
  },
};

export default AllotRoom;
