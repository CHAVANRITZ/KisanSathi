import { useEffect, useState } from "react";
import Filters from "./Filters";
import RateCards from "./RateCards";
import PriceChart from "./PriceChart";
import priceApi from "../../api/priceApi"; // ✅ default import

const Dashboard = () => {
  const [city, setCity] = useState("");
  const [market, setMarket] = useState("");
  const [vegetable, setVegetable] = useState("");

  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!city || !market || !vegetable) {
      setData([]);
      return;
    }

    setLoading(true);

    priceApi
      .getPriceHistory(vegetable, market, city) // ✅ fixed
      .then((res) => {
        setData(res.data);
      })
      .catch((err) => {
        console.error("Price fetch error", err);
        setData([]);
      })
      .finally(() => setLoading(false));
  }, [city, market, vegetable]);

  return (
    <div style={{ padding: "30px", flex: 1 }}>
      <h2>Farmer Dashboard</h2>

      <Filters
        city={city}
        setCity={setCity}
        market={market}
        setMarket={setMarket}
        vegetable={vegetable}
        setVegetable={setVegetable}
      />

      {loading ? (
        <p>Loading price data...</p>
      ) : data.length === 0 ? (
        <p>No price data available</p>
      ) : (
        <>
          <RateCards data={data} />
          <PriceChart
            data={data}
            vegetable={vegetable}
            city={city}
            market={market}
          />
        </>
      )}
    </div>
  );
};

export default Dashboard;
