import { Card, CardContent, Typography } from "@mui/material";

const RateCards = ({ data }) => {
  if (!data || data.length === 0) return null;

  // ✅ Use backend field names
  const minPrices = data.map((d) => d.minPrice);
  const maxPrices = data.map((d) => d.maxPrice);
  const modalPrices = data.map((d) => d.modalPrice);

  return (
    <div style={{ display: "flex", gap: "20px" }}>
      <RateCard
        title="Min Rate"
        value={Math.min(...minPrices)}
        color="#ef4444"
      />
      <RateCard
        title="Max Rate"
        value={Math.max(...maxPrices)}
        color="#22c55e"
      />
      <RateCard
        title="Average Rate"
        value={(
          modalPrices.reduce((a, b) => a + b, 0) / modalPrices.length
        ).toFixed(0)}
        color="#2563eb"
      />
    </div>
  );
};

const RateCard = ({ title, value, color }) => (
  <Card style={{ width: "200px" }}>
    <CardContent>
      <Typography variant="subtitle1">{title}</Typography>
      <Typography variant="h6" style={{ color }}>
        ₹{value}
      </Typography>
    </CardContent>
  </Card>
);

export default RateCards;
