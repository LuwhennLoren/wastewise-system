import { useState } from "react";
import API from "../services/api";

function Encoder_WasteEntry() {

    const [form, setForm] = useState({
        area: "",
        waste_type: "",
        volume: "",
        collection_date: ""
    });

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

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

 const addRecord = async () => {
    try {

    const payload = {
    area: Number(form.area),
    waste_type: form.waste_type,
    volume: Number(form.volume),
    collection_date: form.collection_date
    };

    console.log("FINAL PAYLOAD:", payload);

    const token = localStorage.getItem("token");
    console.log("TOKEN CHECK:", token);

    await API.post("waste-records/", payload);

    alert("Success!");

    setForm({
    area: "",
    waste_type: "",
    volume: "",
    collection_date: ""
    });

    } catch (err) {
      console.log("STATUS:", err.response?.status);
      console.log("DATA:", err.response?.data);
      console.log("HEADERS:", err.response?.headers);
      console.log("FULL ERR:", err);
      alert("Submission failed");
    }
  };

  return (
    <div style={{ padding: "20px" }}>

      <h1>Waste Entry</h1>

      <div style={{
        background: "#f9fafb",
        padding: "20px",
        borderRadius: "10px",
        maxWidth: "500px"
      }}>

        <label>Area</label>
        <br />

        <select
          name="area"
          value={form.area}
          onChange={handleChange}
          style={{ width: "100%", padding: "10px" }}
        >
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
          style={{ width: "100%", padding: "10px" }}
        >
          <option value="">Select Waste Type</option>
          <option value="Biodegradable">Biodegradable</option>
          <option value="Non-Biodegradable">Non-Biodegradable</option>
          <option value="Recyclable">Recyclable</option>
          <option value="Special Waste">Special Waste</option>
          <option value="Hazardous Waste">Hazardous Waste</option>
        </select>

        <br /><br />

        <label>Volume (kg)</label>
        <br />

        <input
          type="number"
          name="volume"
          placeholder="Example: 25"
          value={form.volume}
          onChange={handleChange}
          style={{ width: "100%", padding: "10px" }}
        />

        <br /><br />

        <label>Collection Date</label>
        <br />

        <input
          type="date"
          name="collection_date"
          value={form.collection_date}
          onChange={handleChange}
          style={{ width: "100%", padding: "10px" }}
        />

        <br /><br />

        <button
          onClick={addRecord}
          style={{
            width: "100%",
            padding: "12px",
            background: "#2563eb",
            color: "white",
            border: "none",
            borderRadius: "8px"
          }}
        >
          Submit Waste Record
        </button>

      </div>

    </div>
  );
}

export default Encoder_WasteEntry;