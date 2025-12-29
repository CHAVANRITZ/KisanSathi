import { Select, MenuItem, FormControl, InputLabel } from "@mui/material";
import { useEffect, useState } from "react";
import priceApi from "../../api/priceApi"; // ✅ default import

const Filters = ({
  city,
  setCity,
  vegetable,
  setVegetable,
  market,
  setMarket,
}) => {
  const [cities, setCities] = useState([]);
  const [vegetables, setVegetables] = useState([]);
  const [markets, setMarkets] = useState([]);
  const [sortBy, setSortBy] = useState("");

  // 1️⃣ Load cities
  useEffect(() => {
    priceApi.getCities().then((res) => setCities(res.data));
  }, []);

  // 2️⃣ Load vegetables when city changes
  useEffect(() => {
    if (!city) return;

    setVegetable("");
    setMarket("");
    setMarkets([]);
    setSortBy("");

    priceApi.getCommodities(city).then((res) =>
      setVegetables(res.data)
    );
  }, [city, setVegetable, setMarket]);

  // 3️⃣ Load markets when vegetable changes
  useEffect(() => {
    if (!city || !vegetable) return;

    setMarket("");
    setSortBy("");

    priceApi.getMarkets(city, vegetable).then((res) =>
      setMarkets(res.data.sort())
    );
  }, [city, vegetable, setMarket]);

  // 4️⃣ Sort by nearest APMC (location-based)
  const handleSortBy = (value) => {
    setSortBy(value);

    if (value !== "nearest" || !vegetable || markets.length === 0) return;

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;

        priceApi
          .getNearestMarkets(vegetable, latitude, longitude)
          .then((res) => {
            const ordered = res.data.filter((m) =>
              markets.includes(m)
            );

            if (ordered.length > 0) {
              setMarkets(ordered);
              setMarket(ordered[0]); // auto-select nearest
            }
          })
          .catch((err) => {
            console.error("Nearest market API error", err);
          });
      },
      (err) => {
        console.error("Geolocation error:", err);

        if (err.code === 1) {
          alert("Location permission denied.");
        } else if (err.code === 2) {
          alert(
            "Location temporarily unavailable.\n" +
              "This commonly happens on desktops without GPS."
          );
        } else {
          alert("Unable to access location.");
        }
      },
      {
        enableHighAccuracy: false,
        timeout: 20000,
        maximumAge: 60000,
      }
    );
  };

  return (
    <div style={{ display: "flex", gap: "20px", marginBottom: "20px" }}>
      {/* City */}
      <FormControl style={{ minWidth: 200 }}>
        <InputLabel>City</InputLabel>
        <Select value={city} onChange={(e) => setCity(e.target.value)}>
          {cities.map((c) => (
            <MenuItem key={c} value={c}>
              {c}
            </MenuItem>
          ))}
        </Select>
      </FormControl>

      {/* Vegetable */}
      <FormControl style={{ minWidth: 200 }} disabled={!city}>
        <InputLabel>Vegetable</InputLabel>
        <Select
          value={vegetable}
          onChange={(e) => setVegetable(e.target.value)}
        >
          {vegetables.map((v) => (
            <MenuItem key={v} value={v}>
              {v}
            </MenuItem>
          ))}
        </Select>
      </FormControl>

      {/* Market */}
      <FormControl style={{ minWidth: 220 }} disabled={!vegetable}>
        <InputLabel>Market</InputLabel>
        <Select value={market} onChange={(e) => setMarket(e.target.value)}>
          {markets.map((m) => (
            <MenuItem key={m} value={m}>
              {m}
            </MenuItem>
          ))}
        </Select>
      </FormControl>

      {/* Sort By */}
      <FormControl style={{ minWidth: 200 }} disabled={!market}>
        <InputLabel>Sort By</InputLabel>
        <Select
          value={sortBy}
          onChange={(e) => handleSortBy(e.target.value)}
        >
          <MenuItem value="nearest">Nearest APMC</MenuItem>
        </Select>
      </FormControl>
    </div>
  );
};

export default Filters;
