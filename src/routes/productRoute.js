const express = require("express");
const multer = require("multer");
const path = require("path");
const productController = require("../controllers/productController");
const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, "../../uploads"));
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    cb(null, `${Date.now()}-${file.fieldname}${ext}`);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    const allowed = ["image/jpeg", "image/png", "image/webp"];
    if (!allowed.includes(file.mimetype)) {
      return cb(new Error("Only JPG, PNG, and WEBP images are allowed"));
    }
    cb(null, true);
  },
});

const router = express.Router();

router.use(authMiddleware);

router.get("/", productController.getProducts);
router.get("/:id", productController.getProduct);
const uploadAny = upload.any();

router.post(
  "/",
  roleMiddleware("admin"),
  uploadAny,
  productController.createProduct
);
router.put(
  "/:id",
  roleMiddleware("admin"),
  uploadAny,
  productController.updateProduct
);
router.delete("/:id", roleMiddleware("admin"), productController.deleteProduct);

module.exports = router;
