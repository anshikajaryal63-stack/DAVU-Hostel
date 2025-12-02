import React, { useState } from "react";

const RoomCategory = () => {
  const [categories, setCategories] = useState([
    { id: 1, name: "Single Sharing AC", price: 138000 },
    { id: 2, name: "Single Sharing Non-AC", price: 103000},
    { id: 3, name: "Double Sharing AC", price: 118000 },
     { id: 4, name: "Double Sharing Non-AC", price: 93000 },
    { id: 5, name: "Triple Sharing AC", price: 104000},
    { id: 6, name: "Triple Sharing Non-AC", price: 82000 },
  ]);

  const [formData, setFormData] = useState({ name: "", price: "" });

  const submitHandler = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.price) return alert("Enter all fields");

    const newCategory = {
      id: categories.length + 1,
      name: formData.name,
      price: formData.price,
    };

    setCategories([...categories, newCategory]);
    setFormData({ name: "", price: "" });
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>🏘 Room Category</h2>

      {/* ✅ Add Category Form */}
      <form style={styles.form} onSubmit={submitHandler}>
        <input
          type="text"
          placeholder="Enter Category Name"
          style={styles.input}
          value={formData.name}
          onChange={(e) =>
            setFormData({ ...formData, name: e.target.value })
          }
        />
        <input
          type="number"
          placeholder="Enter Price"
          style={styles.input}
          value={formData.price}
          onChange={(e) =>
            setFormData({ ...formData, price: e.target.value })
          }
        />
        <button type="submit" style={styles.button}>
          Add Category
        </button>
      </form>

      {/* ✅ Category Table */}
      <div style={styles.tableWrapper}>
        <table style={styles.table}>
          <thead>
            <tr style={styles.headerRow}>
              <th style={styles.th}>ID</th>
              <th style={styles.th}>Category</th>
              <th style={styles.th}>Price (₹)</th>
            </tr>
          </thead>

          <tbody>
            {categories.map((cat) => (
              <tr key={cat.id} style={styles.row}>
                <td style={styles.td}>{cat.id}</td>
                <td style={styles.td}>{cat.name}</td>
                <td style={styles.td}>{cat.price}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};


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
  form: {
    display: "flex",
    gap: "10px",
    marginBottom: "20px",
  },
  input: {
    padding: "10px",
    flex: 1,
    borderRadius: "5px",
    border: "1px solid #ccc",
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
};

export default RoomCategory;
