import { useEffect, useState } from "react";
import API from "../services/api";

function Dashboard() {

  const [records, setRecords] = useState([]);

  useEffect(() => {
    fetchRecords();
  }, []);

  const fetchRecords = async () => {
    try {
      const res = await API.get("waste-records/");
      setRecords(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  // TOTAL WASTE
  const totalWaste = records.reduce(
    (sum, r) => sum + parseFloat(r.volume),
    0
  );

  // MOST COMMON TYPE
  const wasteCounts = {};

  records.forEach((r) => {
    wasteCounts[r.waste_type] =
      (wasteCounts[r.waste_type] || 0) + 1;
  });

  const topWasteType =
    Object.keys(wasteCounts).reduce(
      (a, b) =>
        wasteCounts[a] > wasteCounts[b] ? a : b,
      "-"
    );

  return (
    <div>
      <h1>Dashboard Analytics</h1>

      <div style={{
        display: "flex",
        gap: "20px",
        marginTop: "20px"
      }}>

        <div style={{
          border: "1px solid gray",
          padding: "20px",
          width: "200px"
        }}>
          <h3>Total Waste</h3>
          <p>{totalWaste} kg</p>
        </div>

        <div style={{
          border: "1px solid gray",
          padding: "20px",
          width: "200px"
        }}>
          <h3>Total Records</h3>
          <p>{records.length}</p>
        </div>

        <div style={{
          border: "1px solid gray",
          padding: "20px",
          width: "200px"
        }}>
          <h3>Top Waste Type</h3>
          <p>{topWasteType}</p>
        </div>

      </div>
    </div>
  );
}

export default Dashboard;