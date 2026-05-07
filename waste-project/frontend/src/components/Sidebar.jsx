import { Link } from "react-router-dom";
import { logout } from "../services/auth";

function Sidebar() {
  const role = localStorage.getItem("role");

  return (
    <div style={{
      width: "220px",
      maxWidth: "80vw",
      height: "100vh",
      backgroundColor: "#1f2937",
      color: "white",
      padding: "20px",
      position: "fixed",
      overflowY: "auto"
    }}>
      <h2 style={{ marginBottom: "20px" }}>Waste Wise</h2>

      <nav style={{ display: "flex", flexDirection: "column", gap: "12px" }}>

        {/* ADMIN MENU */}
        {role === "admin" && (
          <>
            <Link to="/" style={linkStyle}>Dashboard</Link>
            <Link to="/areas" style={linkStyle}>Areas</Link>
            <Link to="/waste" style={linkStyle}>Waste Records</Link>
            <Link to="/collections" style={linkStyle}>Collection</Link>
            <Link to="/analytics" style={linkStyle}>Analytics</Link>
            <Link to="/reports" style={linkStyle}>Reports</Link>
          </>
        )}

        {/* ENCODER MENU */}
        {role === "encoder" && (
          <>
            <Link to="/encoder-home" style={linkStyle}>Home</Link>
            <Link to="/encoder-waste-entry" style={linkStyle}>Waste Entry</Link>
            <Link to="/collections" style={linkStyle}>Collection Entry</Link>
          </>
        )}

        <button
          onClick={logout}
          style={{
            marginTop: "20px",
            backgroundColor: "transparent",
            border: "1px solid #4b5563",
            color: "white",
            cursor: "pointer",
            padding: "8px"
          }}
        >
          Logout
        </button>
      </nav>
    </div>
  );
}

const linkStyle = {
  color: "white",
  textDecoration: "none"
};

export default Sidebar;