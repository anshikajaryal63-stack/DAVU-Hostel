import React from "react";
const MenuPage = () => {
  return (
    <div style={styles.container}>
      <h2 style={styles.title}>DAV UNIVERSITY MESS MENU</h2>
      <p style={styles.subtitle}>1 Week Menu (Hostel Mess)</p>

      <div style={styles.tableWrapper}>
        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>Day</th>
              <th style={styles.th}>Breakfast</th>
              <th style={styles.th}>Lunch</th>
              <th style={styles.th}>Evening Snacks</th>
              <th style={styles.th}>Dinner</th>
            </tr>
          </thead>

          <tbody>

            {/* Monday */}
            <tr>
              <td style={styles.day}>Monday</td>
              <td style={styles.td}>
                Plain Paratha <br /> Aloo Bhaji <br /> Poha <br /> Tea/Milk
              </td>
              <td style={styles.td}>
                Plain Rice <br /> Mix Dal <br /> Soybean Aloo <br /> Chapati <br /> Mix Salad <br /> Mix Raita
              </td>
              <td style={styles.td}>
                Samosa <br /> Tea <br /> Green Chutney <br /> Tomato Ketchup
              </td>
              <td style={styles.td}>
                Pulao Rice <br /> Dal Makhani <br /> Veg Kofta <br /> Chapati <br /> Mix Salad <br /> Rice Kheer
              </td>
            </tr>

            {/* Tuesday */}
            <tr>
              <td style={styles.day}>Tuesday</td>
              <td style={styles.td}>
                Aloo Paratha <br /> Curd <br /> Upma <br /> Tea/Milk
              </td>
              <td style={styles.td}>
                Pulao Rice <br /> Punjabi Chole <br /> Bhindi Do Pyaza <br /> Chapati <br /> Onion Salad <br /> Mix Raita
              </td>
              <td style={styles.td}>
                Bread Roll <br /> Tea <br /> Green Chutney <br /> Tomato Ketchup
              </td>
              <td style={styles.td}>
                Jeera Rice <br /> Yellow Dal Tadka <br /> Aloo Matar <br /> Chapati <br /> Mix Salad
              </td>
            </tr>

            {/* Wednesday */}
            <tr>
              <td style={styles.day}>Wednesday</td>
              <td style={styles.td}>
                Onion Paratha <br /> Curd <br /> Veg Daliya <br /> Tea/Milk
              </td>
              <td style={styles.td}>
                Jeera Rice <br /> Kadi Pakoda <br /> Jeera Aloo <br /> Chapati <br /> Mix Salad <br /> Papad
              </td>
              <td style={styles.td}>
                Bread Pakode <br /> Tea <br /> Green Chutney <br /> Tomato Ketchup
              </td>
              <td style={styles.td}>
                Plain Rice <br /> Mix Dal <br /> Paneer Matar <br /> Chapati <br /> Mix Salad
              </td>
            </tr>

            {/* Thursday */}
            <tr>
              <td style={styles.day}>Thursday</td>
              <td style={styles.td}>
                Puri <br /> Aloo Tamatar Sabji <br /> Poha <br /> Tea/Milk
              </td>
              <td style={styles.td}>
                Plain Rice <br /> Rajma Masala <br /> Aloo Gobhi <br /> Chapati <br /> Onion Salad <br /> Papad
              </td>
              <td style={styles.td}>
                Vada Pav <br /> Tea <br /> Green Chutney <br /> Tomato Ketchup
              </td>
              <td style={styles.td}>
                Jeera Rice <br /> Black Dal <br /> Bhindi Do Pyaza <br /> Chapati <br /> Mix Salad <br /> Gulab Jamun
              </td>
            </tr>

            {/* Friday */}
            <tr>
              <td style={styles.day}>Friday</td>
              <td style={styles.td}>
                Mix Veg Paratha <br /> Curd <br /> Sweet Daliya <br /> Tea/Milk
              </td>
              <td style={styles.td}>
                Jeera Rice <br /> Yellow Dal Tadka <br /> Paneer Matar <br /> Chapati <br /> Onion Salad
              </td>
              <td style={styles.td}>
                Veg Pattice <br /> Tea <br /> Green Chutney <br /> Tomato Ketchup
              </td>
              <td style={styles.td}>
                Plain Rice <br /> Mix Dal <br /> Mix Veg <br /> Chapati <br /> Onion Salad
              </td>
            </tr>

            {/* Saturday */}
            <tr>
              <td style={styles.day}>Saturday</td>
              <td style={styles.td}>
                Plain Paratha <br /> Aloo Bhaji <br /> Semiya Upma <br /> Tea/Milk
              </td>
              <td style={styles.td}>
                Pulao Rice <br /> Black Masoor Dal <br /> Kofta <br /> Chapati <br /> Mix Salad <br /> Raita
              </td>
              <td style={styles.td}>
                Aloo Chana Chat <br /> Tea <br /> Green Chutney <br /> Tomato Ketchup
              </td>
              <td style={styles.td}>
                Pulao Rice <br /> Yellow Dal Tadka <br /> Cabbage Matar <br /> Chapati <br /> Green Salad
              </td>
            </tr>

            {/* Sunday */}
            <tr>
              <td style={styles.day}>Sunday</td>
              <td style={styles.td}>
                Puri <br /> Bhaji <br /> Veg Poha <br /> Tea/Milk
              </td>
              <td style={styles.td}>
                Veg Biryani <br /> Chole Masala <br /> Bhatura <br /> Onion Salad <br /> Mix Veg Raita
              </td>
              <td style={styles.td}>
                Chowmein <br /> Tea <br /> Green Chutney <br /> Tomato Ketchup
              </td>
              <td style={styles.td}>
                Pulao Rice <br /> Lobia Dal <br /> Cabbage Matar <br /> Chapati <br /> Green Salad
              </td>
            </tr>

          </tbody>
        </table>
      </div>
    </div>
  );
};

/* -------- INTERNAL CSS -------- */
const styles = {
  container: {
    padding: "20px",
    fontFamily: "Arial, sans-serif",
    background: "#f9f9f9",
  },
  title: {
    textAlign: "center",
    fontSize: "28px",
    fontWeight: "bold",
  },
  subtitle: {
    textAlign: "center",
    marginBottom: "20px",
    fontSize: "16px",
    color: "#555",
  },
  tableWrapper: {
    overflowX: "auto",
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
    background: "#fff",
    boxShadow: "0px 0px 10px rgba(0,0,0,0.1)",
  },
  th: {
    padding: "12px",
    background: "#ffcc00",
    textAlign: "left",
    fontSize: "15px",
    border: "1px solid #ddd",
    fontWeight: "700",
  },
  td: {
    padding: "10px",
    border: "1px solid #ddd",
    fontSize: "14px",
    background: "#fff",
  },
  day: {
    fontWeight: "bold",
    background: "#ffeeaa",
    padding: "10px",
    border: "1px solid #ddd",
    minWidth: "100px",
  },
};

export default MenuPage;