import { useEffect, useState } from "react";
import API from "../services/api";

function WasteRecords() {

  const AREAS = [
    { id: 1, name: "Barangay 1" },
    { id: 2, name: "Barangay 2" },
    { id: 3, name: "Barangay 3" },
    { id: 4, name: "Barangay 4" },
    { id: 5, name: "Barangay 5" },
    { id: 6, name: "Barangay 6" },
    { id: 7, name: "Barangay 7" },
    { id: 8, name: "Barangay 8" },
    { id: 9, name: "Barangay 9" },
    { id: 10, name: "Barangay 10" },
    { id: 11, name: "Barangay 11" },
    { id: 12, name: "Barra" },
    { id: 13, name: "Bocohan" },
    { id: 14, name: "Cotta" },
    { id: 15, name: "Dalahican" },
    { id: 16, name: "Domoit" },
    { id: 17, name: "Gulang-Gulang" },
    { id: 18, name: "Ibabang Dupay" },
    { id: 19, name: "Ibabang Iyam" },
    { id: 20, name: "Ibabang Talim" },
    { id: 21, name: "Ilayang Dupay" },
    { id: 22, name: "Ilayang Iyam" },
    { id: 23, name: "Ilayang Talim" },
    { id: 24, name: "Isabang" },
    { id: 25, name: "Market View" },
    { id: 26, name: "Mayao Castillo" },
    { id: 27, name: "Mayao Crossing" },
    { id: 28, name: "Mayao Kanluran" },
    { id: 29, name: "Mayao Parada" },
    { id: 30, name: "Mayao Silangan" },
    { id: 31, name: "Ransohan" },
    { id: 32, name: "Salinas" },
    { id: 33, name: "Talao-Talao" }
  ];

  const [form, setForm] = useState({
    area: "",
    waste_type: "",
    volume: "",
    collection_date: ""
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const addRecord = async () => {
    try {
      await API.post("waste-records/", form);

      alert("Record added!");

      // refresh table
      fetchWasteRecords();

      // clear form
      setForm({
        area: "",
        waste_type: "",
        volume: "",
        collection_date: ""
      });

    } catch (err) {
      console.log("FULL ERROR:", err.response.data);
      alert("Failed to add record");
    }
  };

  const [records, setRecords] = useState([]);

  console.log("RECORDS:", records);

  // FETCH DATA FROM DJANGO
  useEffect(() => {
    fetchWasteRecords();
  }, []);

  const fetchWasteRecords = async () => {
    try {
      const token = localStorage.getItem("token");

      if (!token) {
        console.log("No token found. Skipping fetch. / No token yet");
        return;
      }

      const res = await API.get("waste-records/", {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      setRecords(res.data);
    } catch (err) {
      console.log("Error fetching:", err.response?.data);
      setRecords([]);
    }
  };

  return (
    <div>
      <select name="area" onChange={handleChange} value={form.area}>
        <option value="">Select Area</option>

        {AREAS.map((a) => (
          <option key={a.id} value={a.id}>
            {a.name}
          </option>
        ))}
      </select>
      <h1>Waste Records</h1>

      <table border="1" cellPadding="10" style={{ width: "100%", marginTop: "20px" }}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Area</th>
            <th>Waste Type</th>
            <th>Volume</th>
            <th>Collection Date</th>
          </tr>
        </thead>

        <tbody>
          {!Array.isArray(records) ? (
            <tr><td colSpan="5">Loading...</td></tr>
          ) : records.length === 0 ? (
            <tr><td colSpan="5">No data available</td></tr>
          ) : (
            records.map((r) => (
              <tr key={r.id}>
                <td>{r.id}</td>
                <td>
                  {typeof r.area === "object"
                    ? r.area.name
                    : r.area}
                </td>
                <td>{r.waste_type}</td>
                <td>{r.volume}</td>
                <td>{r.collection_date}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>

      <div style={{ marginTop: "30px" }}>
        <h3>Add Waste Record</h3>

        <label>Area</label>
        <br />

        <select name="area" onChange={handleChange}>
          <option value="">Select Area</option>

          {AREAS.map((a) => (
            <option key={a.id} value={a.id}>
              {a.name}
            </option>
          ))}
        </select>
        <br /><br />

        <label>Waste Type</label>
        <br />
        <select
          name="waste_type"
          value={form.waste_type}
          onChange={handleChange}
        >
          <option value="">Select Waste Type</option>
          <option value="Biodegradable">Biodegradable</option>
          <option value="Non-Biodegradable">Non-Biodegradable</option>
          <option value="Recyclable">Recyclable</option>
          <option value="Special Waste">Special Waste</option>
          <option value="Hazardous Waste">Hazardous Waste</option>
        </select>
        <br /><br />

        <label>Volume (kg or liters)</label>
        <br />
        <input
          name="volume"
          placeholder="e.g. 25 kg or 10 liters"
          value={form.volume}
          onChange={handleChange}
        />
        <br /><br />

        <label>Collection Date</label>
        <br />
        <input
          type="date"
          name="collection_date"
          value={form.collection_date}
          onChange={handleChange}
        />
        <br /><br />

        <button onClick={addRecord}>
          Add Record
        </button>
      </div>
    </div>
  );
}

export default WasteRecords;