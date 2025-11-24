import { URL } from "url";
import * as http from "node:http";
import * as dotenv from "dotenv";

dotenv.config();

const PORT = process.env.PORT || 3001;
const API_KEY = process.env.API_KEY;
const API_BASE_URL = "https://api.currencybeacon.com/v1";

const server = http.createServer(async (req, res) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-control-Allow-Methods", "GET,OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    res.writeHead(204);
    res.end();

    return;
  }

  const url = new URL(req.url || "", `http://localhost:${PORT}`);
  const pathname = url.pathname;

  // currencies API endpoint
  if (pathname === "/api/currencies") {
    try {
      const apiUrl = `${API_BASE_URL}/currencies?type=fiat&api_key=${API_KEY}`;
      const response = await fetch(apiUrl);

      if (!response.ok) {
        throw new Error("Failed to fetch currencies");
      }

      type CurrenciesType = { short_code: string };

      const data = await response.json();
      const resData = Object.values(data) as CurrenciesType[];
      const list = resData.map(el => el.short_code).filter(Boolean);
      const usd = list.find(el => el === "USD");
      const eur = list.find(el => el === "EUR");
      const rest = list.filter(el => el !== "USD" && el !== "EUR");
      const resArr = [usd, eur, ...rest];

      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ currencies: resArr }));

      return;
    } catch (error) {
      res.writeHead(500, { "Content-Type": "application/json" });
      res.end(
        JSON.stringify({
          error: "Internal server error",
          message: (error as Error).message,
        }),
      );

      return;
    }
  }

  // Convert API endpoint
  if (pathname === "/api/convert" && req.method === "GET") {
    const from = url.searchParams.get("from");
    const to = url.searchParams.get("to");
    const amount = url.searchParams.get("amount");

    if (!from || !to || !amount) {
      res.writeHead(400, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ error: "Missing required parameters" }));

      return;
    }

    try {
      const apiUrl = `${API_BASE_URL}/convert?from=${from}&to=${to}&amount=${amount}&api_key=${API_KEY}`;
      const response = await fetch(apiUrl);

      if (!response.ok) {
        throw new Error("Failed to fetch convert");
      }

      const data = await response.json();

      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ response: data.response }));

      return;
    } catch (error) {
      res.writeHead(500, { "Content-Type": "application/json" });
      res.end(
        JSON.stringify({
          error: "Internal server error",
          message: (error as Error).message,
        }),
      );

      return;
    }
  }

  res.writeHead(400, { "Content-Type": "application/json" });
  res.end(JSON.stringify({ error: "Invalid request" }));
});

server.listen(PORT, () => console.log(`Server running on port ${PORT}`));
