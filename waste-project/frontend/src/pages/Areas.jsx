function Areas() {
  const areas = [
    { id: 1, name: "Ibabang Dupay" },
    { id: 2, name: "Ilayang Dupay" },
    { id: 3, name: "Gulang-Gulang" },
    { id: 4, name: "Market View" },
    { id: 5, name: "Mayao Castillo" },
    { id: 6, name: "Mayao Crossing" },
    { id: 7, name: "Cotta" },
    { id: 8, name: "Dalahican" },
    { id: 9, name: "Barra" },
    { id: 10, name: "Isabang" },
  ];

  return (
    <div>
      <h1>Areas (Lucena City)</h1>

      <table border="1" cellPadding="10" style={{ marginTop: "20px" }}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Barangay Name</th>
          </tr>
        </thead>

        <tbody>
          {areas.map((area) => (
            <tr key={area.id}>
              <td>{area.id}</td>
              <td>{area.name}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Areas;