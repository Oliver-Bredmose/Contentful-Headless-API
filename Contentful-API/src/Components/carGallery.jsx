function CarGrid({ cars, onCarClick }) {
  if (cars.length === 0) {
    return <p>Ingen biler fundet...</p>;
  }

  return (
    <div style={{
      display: "grid",
      gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
      gap: "20px",
      padding: "20px",
    }}>
      {cars.map((car) => (
        <div
          key={car.sys.id}
          onClick={() => onCarClick(car)}
          style={{
            cursor: "pointer",
            borderRadius: "10px",
            overflow: "hidden",
            boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
            transition: "transform 0.2s",
          }}
          onMouseEnter={(e) => e.currentTarget.style.transform = "scale(1.03)"}
          onMouseLeave={(e) => e.currentTarget.style.transform = "scale(1)"}
        >
                {car.fields.img && car.fields.img.fields && (
        <img
            src={car.fields.img.fields.file.url}
            alt={car.fields.header}
            style={{ width: "100%", height: "180px", objectFit: "cover" }}
        />
        )}
          <div style={{ padding: "10px" }}>
            <h3 style={{ margin: 0 }}>{car.fields.header}</h3>
            <p style={{ margin: "4px 0", color: "#888" }}>{car.fields.brand}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

export default CarGrid;