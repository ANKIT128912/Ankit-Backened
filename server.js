const express = require("express");
const cors = require("cors");

const explainRoutes = require("./routes/explainRoutes");

const app = express();

// middleware
app.use(cors());
app.use(express.json());

// routes
app.use("/api", explainRoutes);

// server start
app.listen(5000, () => {
  console.log("Server running on port 5000");
});