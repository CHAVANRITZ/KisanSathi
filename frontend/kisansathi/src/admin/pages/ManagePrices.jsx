import { useState } from "react";
import adminApi from "../services/adminApi";

const ManagePrices = () => {
  const [market, setMarket] = useState("");
  const [crop, setCrop] = useState("");
  const [price, setPrice] = useState("");

  const submit = async () => {
    await adminApi.post("/prices", {
      market,
      crop,
      price,
    });
    alert("Price updated");
  };

  return (
    <div>
      <h2>Manage Prices</h2>
      <input placeholder="Market" onChange={e => setMarket(e.target.value)} />
      <input placeholder="Crop" onChange={e => setCrop(e.target.value)} />
      <input placeholder="Price" onChange={e => setPrice(e.target.value)} />
      <button onClick={submit}>Submit</button>
    </div>
  );
};

export default ManagePrices;
