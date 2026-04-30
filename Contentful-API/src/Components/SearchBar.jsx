function SearchBar({ search, setSearch }) {
  return (
    <div style={{ margin: "20px 0" }}>
      <input
        type="text"
        placeholder="Søg efter bilmærke"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          padding: "10px 20px",
          fontSize: "16px",
          width: "300px",
          borderRadius: "8px",
          border: "1px solid #ccc",
        }}
      />
    </div>
  );
}

export default SearchBar;