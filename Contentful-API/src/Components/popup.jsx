function CarCard({ car, onClose }) {
  const { header, brand, descripsion, img, year, prcie } = car.fields;
console.log("alle felter med værdier:", car.fields);

  return (
    <div
      onClick={onClose}
      style={{
        position: "fixed",
        inset: 0,
        backgroundColor: "rgba(0,0,0,0.6)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          backgroundColor: "white",
          borderRadius: "16px",
          maxWidth: "600px",
          width: "90%",
          maxHeight: "90vh", 
          overflowY: "auto",   
          boxShadow: "0 10px 40px rgba(0,0,0,0.3)",
        }}
      >
        {img && img.fields && img.fields.file && (
          <img
            src={img.fields.file.url}
            alt={header}
            style={{ width: "100%", height: "300px", objectFit: "cover" }}
          />
        )}
        <div style={{ padding: "24px" }}>
          <h2 style={{ margin: "0 0 4px" }}>{header}</h2>
          <p style={{ color: "#888", margin: "0 0 16px" }}>{brand} · {year}</p>
          <p style={{ lineHeight: "1.6", color: "black", fontSize: "16px", margin: "16px 0" }}>
            {descripsion}
          </p>
          {prcie && <p style={{ fontWeight: "bold", fontSize: "20px" }}>{prcie} kr.</p>}
          <button
            onClick={onClose}
            style={{
              marginTop: "16px",
              padding: "10px 24px",
              backgroundColor: "#222",
              color: "white",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
              fontSize: "16px",
            }}
          >
            Luk
          </button>
        </div>
      </div>
    </div>
  );
}

export default CarCard;