import { useEffect, useState } from "react";
import "./App.css";
import { createClient } from "contentful";
import SearchBar from "./components/SearchBar";
import CarGrid from "./Components/carGallery";
import CarCard from "./Components/popup";

const client = createClient({
  accessToken: import.meta.env.VITE_PUBLIC_CONTENTFUL_ACCESS,
  space: import.meta.env.VITE_PUBLIC_CONTENTFUL_SPACE,
});

function App() {
  const [cars, setCars] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedCar, setSelectedCar] = useState(null);

  useEffect(() => {
    client
      .getEntries({ content_type: "gallery", include: 2 })
      .then((res) => setCars(res.items))
      .catch(console.error);
  }, []);

  const filteredCars = cars.filter((car) =
    car.fields.brand.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ padding: "20px", maxWidth: "1200px", margin: "0 auto" }}>
      <h1>Bil Galleri </h1>
      <SearchBar search={search} setSearch={setSearch} />
      <CarGrid cars={filteredCars} onCarClick={setSelectedCar} />
      {selectedCar && (
        <CarCard car={selectedCar} onClose={() => setSelectedCar(null)} />
      )}
    </div>
  );
}

export default App;