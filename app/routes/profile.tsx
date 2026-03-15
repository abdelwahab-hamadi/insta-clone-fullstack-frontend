export default function Profile() {
  return (
    <div style={{ padding: "40px", maxWidth: "800px", margin: "auto" }}>
      <h1>abdullah</h1>

      <div style={{ display: "flex", gap: "20px", marginTop: "10px" }}>
        <div>10 posts</div>
        <div>250 followers</div>
        <div>180 following</div>
      </div>

      <p style={{ marginTop: "10px" }}>
        Software engineer | React developer
      </p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "10px",
          marginTop: "40px",
        }}
      >
        <div style={{ background: "#ddd", height: "150px" }}></div>
        <div style={{ background: "#ddd", height: "150px" }}></div>
        <div style={{ background: "#ddd", height: "150px" }}></div>
        <div style={{ background: "#ddd", height: "150px" }}></div>
        <div style={{ background: "#ddd", height: "150px" }}></div>
        <div style={{ background: "#ddd", height: "150px" }}></div>
      </div>
    </div>
  );
}