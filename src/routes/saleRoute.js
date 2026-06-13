const express = require("express");
const saleController = require("../controllers/saleController");
const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

const router = express.Router();

router.use(authMiddleware);

router.post("/", roleMiddleware("admin", "cashier"), saleController.createSale);
router.get("/", roleMiddleware("admin"), saleController.getSales);
router.get("/:id", roleMiddleware("admin", "cashier"), saleController.getSale);

module.exports = router;
