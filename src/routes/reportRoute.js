const express = require("express");
const reportController = require("../controllers/reportController");
const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

const router = express.Router();

router.use(authMiddleware, roleMiddleware("admin"));

router.get("/sales-summary", reportController.getSalesSummary);
router.get("/top-products", reportController.getTopProducts);
router.get("/low-stock", reportController.getLowStock);

module.exports = router;
