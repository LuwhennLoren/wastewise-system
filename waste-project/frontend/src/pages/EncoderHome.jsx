function EncoderHome() {

  const username = localStorage.getItem("username");
  const role = localStorage.getItem("role");

  return (
    <div style={{ padding: "20px" }}>

      <h1>Welcome Encoder</h1>

      <div style={{
        background: "#f3f4f6",
        padding: "20px",
        borderRadius: "10px",
        marginTop: "20px"
      }}>
        <h3>Profile</h3>

        <p><strong>Username:</strong> {username}</p>
        <p><strong>Role:</strong> {role}</p>
      </div>

      <div style={{
        marginTop: "20px",
        background: "#ecfeff",
        padding: "20px",
        borderRadius: "10px"
      }}>
        <h3>Reminder</h3>

        <p>
          Please ensure waste collection data is accurate before submission.
        </p>
      </div>

    </div>
  );
}

export default EncoderHome;