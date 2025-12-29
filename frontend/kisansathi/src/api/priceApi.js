import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8081/api",
});

const priceApi = {
  getCities: () => api.get("/cities"),

  getMarkets: (city, vegetable) =>
    api.get("/markets", { params: { city, vegetable } }),

  getCommodities: (city) =>
    api.get("/commodities", { params: { city } }),

  getPriceHistory: (commodity, market, city) =>
    api.get("/prices/history", {
      params: {
        commodity,
        market,
        district: city,
      },
    }),

  getNearestMarkets: (commodity, lat, lon) =>
    api.get("/markets/nearest", {
      params: { commodity, lat, lon },
    }),
};

export default priceApi;
