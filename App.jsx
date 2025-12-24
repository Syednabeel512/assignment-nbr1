import React, { useState } from "react";
import "./App.css";

function App() {
  const [regNo, setRegNo] = useState("");
  const [type, setType] = useState("Car");
  const [vehicles, setVehicles] = useState([]);
  const [search, setSearch] = useState("");
  const [total, setTotal] = useState(0);

  // Park In
  const parkIn = () => {
    if (!regNo.trim()) return;

    const exists = vehicles.find(
      (v) => v.regNo.toLowerCase() === regNo.toLowerCase()
    );
    if (exists) {
      alert("Vehicle already parked in");
      return;
    }

    const newVehicle = { regNo, type };
    setVehicles([...vehicles, newVehicle]);

    setTotal(total + (type === "Car" ? 100 : 50));
    setRegNo("");
  };

  // Park Out
  const parkOut = (reg) => {
    const vehicle = vehicles.find((v) => v.regNo === reg);
    setVehicles(vehicles.filter((v) => v.regNo !== reg));

    setTotal(
      total - (vehicle.type === "Car" ? 100 : 50)
    );
  };

  // Search Filter
  const filteredVehicles = vehicles.filter((v) =>
    v.regNo.toLowerCase().startsWith(search.toLowerCase())
  );

  return (
    <div className="container">
      <h2>Total Earnings: Rs {total}</h2>

      <div className="card">
        <input
          type="text"
          placeholder="Enter Registration Number"
          value={regNo}
          onChange={(e) => setRegNo(e.target.value)}
        />

        <div>
          <label>
            <input
              type="radio"
              value="Car"
              checked={type === "Car"}
              onChange={() => setType("Car")}
            />
            Car
          </label>

          <label>
            <input
              type="radio"
              value="Bike"
              checked={type === "Bike"}
              onChange={() => setType("Bike")}
            />
            Bike
          </label>
        </div>

        <button onClick={parkIn}>Park In</button>
      </div>

      <input
        type="text"
        placeholder="Search vehicle"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {filteredVehicles.length === 0 ? (
        <p>No vehicles parked</p>
      ) : (
        <ul>
          {filteredVehicles.map((v, index) => (
            <li key={index}>
              {v.type === "Car" ? "🚗" : "🏍"} {v.regNo}
              <button onClick={() => parkOut(v.regNo)}>
                Park Out
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default App;