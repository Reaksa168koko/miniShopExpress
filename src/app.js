const express = require("express");
const path = require("path");
const cors = require("cors");
const errorHandler = require("./middleware/errorHandler");

const authRoutes = require("./routes/authRoute");
const userRoutes = require("./routes/userRoute");
const productRoutes = require("./routes/productRoute");
const saleRoutes = require("./routes/saleRoute");
const reportRoutes = require("./routes/reportRoute");
const categoryRoutes = require("./routes/categoryRoute");

const app = express();

app.use(cors());
app.use(express.json());
app.use("/uploads", express.static(path.join(__dirname, "../uploads")));

app.get("/", (req, res) => {
  res.json({
    message: "POS API is running",
    routes: {
      auth: "/api/auth",
      users: "/api/users",
      products: "/api/products",
      sales: "/api/sales",
      reports: "/api/reports",
    },
  });
});

app.use("/api/auth", authRoutes);
app.use("/api", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/products", productRoutes);
app.use("/api/categories", categoryRoutes);
app.use("/api/sales", saleRoutes);
app.use("/api/reports", reportRoutes);
app.use(errorHandler);

module.exports = app;
