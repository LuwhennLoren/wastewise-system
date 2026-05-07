import { useEffect, useState } from "react";
import API from "../services/api";

function Collections() {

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

  const [collections, setCollections] = useState([]);

  const [form, setForm] = useState({
    area: "",
    collector_name: "",
    collection_schedule: "",
    status: ""
  });

  useEffect(() => {
    fetchCollections();
  }, []);

  const fetchCollections = async () => {
    try {
      const res = await API.get("collection-records/");
      setCollections(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const addCollection = async () => {
    try {
      await API.post("collection-records/", form);

      alert("Collection added!");

      fetchCollections();

      setForm({
        area: "",
        collector_name: "",
        collection_schedule: "",
        status: ""
      });

    } catch (err) {
      console.log(err.response.data);
      alert("Failed");
    }
  };

  return (
    <div>
      <select
        name="area"
        value={form.area}
        onChange={handleChange}
      >
        <option value="">Select Area</option>

        {AREAS.map((a) => (
          <option key={a.id} value={a.id}>
            {a.name}
          </option>
        ))}
      </select>
      <h1>Collection Records</h1>

      <table border="1" cellPadding="10" style={{ width: "100%", marginTop: "20px" }}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Area</th>
            <th>Collector</th>
            <th>Schedule</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {collections.map((c) => (
            <tr key={c.id}>
              <td>{c.id}</td>
              <td>{c.area}</td>
              <td>{c.collector_name}</td>
              <td>{c.collection_schedule}</td>
              <td>{c.status}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div style={{ marginTop: "30px" }}>
        <h3>Add Collection Record</h3>

        <select
          name="area"
          value={form.area}
          onChange={handleChange}
        >
          <option value="">Select Area</option>

          {AREAS.map((a) => (
            <option key={a.id} value={a.id}>
              {a.name}
            </option>
          ))}
        </select>

        <br /><br />

        <input
          type="text"
          name="collector_name"
          placeholder="Collector Name"
          value={form.collector_name}
          onChange={handleChange}
        />

        <br /><br />

        <input
          type="date"
          name="collection_schedule"
          value={form.collection_schedule}
          onChange={handleChange}
        />

        <br /><br />

        <select
          name="status"
          value={form.status}
          onChange={handleChange}
        >
          <option value="">Select Status</option>
          <option value="Pending">Pending</option>
          <option value="Completed">Completed</option>
        </select>

        <br /><br />

        <button onClick={addCollection}>
          Add Collection
        </button>
      </div>
    </div>
  );
}

export default Collections;