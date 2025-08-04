import { useEffect, useState } from "react";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from "recharts";

const SHEET_CSV_URL = "https://docs.google.com/spreadsheets/d/e/2PACX-1vSbIhWz6lA9NhcyxlcBInjShaxqYfX8SL_lDzH54bER2OYEmkQnhpUGkOofWTc6LZpQf-6rVrx4gOV9/pub?output=csv";

const COLORS = ["#6366f1", "#10b981", "#f59e0b", "#ef4444", "#3b82f6", "#a855f7", "#ec4899"];

export default function PortfolioPage() {
  const [portfolio, setPortfolio] = useState([]);

  useEffect(() => {
    fetch(SHEET_CSV_URL)
      .then((res) => res.text())
      .then((csvText) => {
        const lines = csvText.trim().split("\n").slice(1); // skip header
        const data = lines.map((line) => {
          const [symbol, shares, price, value] = line.split(",");
          return {
            symbol,
            shares: parseFloat(shares),
            price: parseFloat(price),
            value: parseFloat(value),
          };
        });
        setPortfolio(data);
      });
  }, []);

  const totalValue = portfolio.reduce((sum, stock) => sum + stock.value, 0);

  const chartData = [
    { date: "Jul 1", value: 45000 },
    { date: "Jul 15", value: 47000 },
    { date: "Aug 1", value: 48000 },
  ];

  return (
    <div className="p-6 max-w-4xl mx-auto space-y-6">
      <h1 className="text-3xl font-bold">My Investment Portfolio</h1>
      <p className="text-gray-600">Live-updating stock portfolio from Google Sheets. Built for transparency and insight.</p>

      <div className="border rounded-lg p-4 bg-white shadow">
        <h2 className="text-xl font-semibold mb-2">Current Portfolio</h2>
        <table className="w-full text-left border-t border-gray-200">
          <thead>
            <tr>
              <th className="py-2">Symbol</th>
              <th className="py-2">Shares</th>
              <th className="py-2">Price</th>
              <th className="py-2">Value</th>
            </tr>
          </thead>
          <tbody>
            {portfolio.map((stock) => (
              <tr key={stock.symbol} className="border-t">
                <td className="py-1">{stock.symbol}</td>
                <td>{stock.shares}</td>
                <td>${stock.price}</td>
                <td>${stock.value.toLocaleString()}</td>
              </tr>
            ))}
            <tr className="font-bold border-t">
              <td>Total</td>
              <td></td>
              <td></td>
              <td>${totalValue.toLocaleString()}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="border rounded-lg p-4 bg-white shadow">
        <h2 className="text-xl font-semibold mb-4">Portfolio Value Over Time</h2>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={chartData}>
            <XAxis dataKey="date" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="value" stroke="#6366f1" strokeWidth={2} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="border rounded-lg p-4 bg-white shadow">
        <h2 className="text-xl font-semibold mb-4">Asset Allocation</h2>
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={portfolio}
              dataKey="value"
              nameKey="symbol"
              cx="50%"
              cy="50%"
              outerRadius={100}
              fill="#8884d8"
              label
            >
              {portfolio.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}