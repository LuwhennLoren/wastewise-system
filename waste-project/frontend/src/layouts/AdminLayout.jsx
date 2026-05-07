import Sidebar from "../components/Sidebar";

function AdminLayout({ children }) {
  return (
    <div>
      <Sidebar />

      <div style={{
        marginLeft: "240px",
        padding: "20px"
      }}>
        {children}
      </div>
    </div>
  );
}

export default AdminLayout;