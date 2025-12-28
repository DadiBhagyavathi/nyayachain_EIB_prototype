const express = require("express");
const fs = require("fs");
const app = express();

app.use(express.json());

app.post("/simulate-outage", (req, res) => {
  fs.writeFileSync("outages.json", JSON.stringify(req.body, null, 2));
  res.json({ status: "Outage simulated" });
});

app.get("/outage", (req, res) => {
  const data = fs.readFileSync("outages.json");
  res.json(JSON.parse(data));
});

app.listen(5000, () => {
  console.log("Backend running at http://localhost:5000");
});
