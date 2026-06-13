const productService = require("../services/productService");

exports.createProduct = async (req, res, next) => {
  try {
    const productData = { ...req.body };

    const uploadedFile =
      (req.files && req.files.image && req.files.image[0]) ||
      (req.files && req.files.file && req.files.file[0]) ||
      (req.files && Array.isArray(req.files) && req.files[0]);

    if (uploadedFile) {
      const host = req.get("host");
      const protocol = req.protocol;
      productData.image = `${protocol}://${host}/uploads/${uploadedFile.filename}`;
    }

    if (!productData.image) {
      return res.status(400).json({
        message: "Please provide an image URL in the image field or upload a valid image file",
      });
    }

    const product = await productService.createProduct(productData);
    res.status(201).json(product);
  } catch (error) {
    // ចាប់យក Error ប្រសិនបើវាធ្លាក់មកពី Multer fileFilter
    if (error.message.includes("format allowed")) {
      return res.status(400).json({ message: error.message });
    }
    next(error);
  }
};
exports.updateProduct = async (req, res, next) => {
  try {
    const productData = { ...req.body };

    const uploadedFile =
      req.file ||
      (req.files && req.files[0]) ||
      ((req.files && Array.isArray(req.files) && req.files.length > 0) ? req.files[0] : null);

    if (uploadedFile) {
      const host = req.get("host");
      const protocol = req.protocol;
      productData.image = `${protocol}://${host}/uploads/${uploadedFile.filename}`;
    }

    const product = await productService.updateProduct(req.params.id, productData);

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.json(product);
  } catch (error) {
    next(error);
  }
};

exports.getProducts = async (req, res, next) => {
  try {
    const products = await productService.getAllProducts();
    res.json(products);
  } catch (error) {
    next(error);
  }
};

exports.getProduct = async (req, res, next) => {
  try {
    const product = await productService.getProductById(req.params.id);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }
    res.json(product);
  } catch (error) {
    next(error);
  }
};

exports.deleteProduct = async (req, res, next) => {
  try {
    const product = await productService.deleteProduct(req.params.id);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }
    res.status(204).end();
  } catch (error) {
    next(error);
  }
};