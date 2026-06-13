const Product = require("../models/productModel");

class ProductService {
  async getAllProducts() {
    return Product.find().sort({ name: 1 });
  }

  async getProductById(id) {
    return Product.findById(id);
  }

  async createProduct(productData) {
    return Product.create(productData);
  }

  async updateProduct(id, productData) {
    return Product.findByIdAndUpdate(id, productData, {
      new: true,
      runValidators: true,
    });
  }

  async deleteProduct(id) {
    return Product.findByIdAndDelete(id);
  }
}

module.exports = new ProductService();
