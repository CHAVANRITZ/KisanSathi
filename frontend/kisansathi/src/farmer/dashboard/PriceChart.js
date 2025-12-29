import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { Card, CardContent, Typography } from "@mui/material";

const PriceChart = ({ data, vegetable, city, market }) => {
  if (!data || data.length === 0) {
    return (
      <Card style={{ marginTop: "30px" }}>
        <CardContent>
          <Typography variant="h6">
            No price data available
          </Typography>
        </CardContent>
      </Card>
    );
  }

  // ✅ STEP 1: group by arrivalDate
  const groupedByDate = {};

  data.forEach((d) => {
    const date = d.arrivalDate;

    // pick the latest/highest modalPrice for the day
    if (!groupedByDate[date] || d.modalPrice > groupedByDate[date].modalPrice) {
      groupedByDate[date] = d;
    }
  });

  // ✅ STEP 2: convert to array & sort ASC by date
  const normalizedData = Object.values(groupedByDate).sort(
    (a, b) => new Date(a.arrivalDate) - new Date(b.arrivalDate)
  );

  return (
    <Card style={{ marginTop: "30px" }}>
      <CardContent>
        <Typography variant="h6" gutterBottom>
          Daily Market Rates of {vegetable} ({city}, {market})
        </Typography>

        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={normalizedData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="arrivalDate" />
            <YAxis />
            <Tooltip />
            <Line
              type="monotone"
              dataKey="modalPrice"
              stroke="#0f766e"
              strokeWidth={3}
              dot={{ r: 4 }}
              activeDot={{ r: 6 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
};

export default PriceChart;
