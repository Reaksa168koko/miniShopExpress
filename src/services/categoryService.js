const Category = require("../models/categoryModel");

class CategoryService {
  async getAllCategories() {
    return Category.find().sort({ name: 1 });
  }

  async getCategoryById(id) {
    return Category.findById(id);
  }

  async createCategory(categoryData) {
    return Category.create(categoryData);
  }

  async updateCategory(id, categoryData) {
    return Category.findByIdAndUpdate(id, categoryData, {
      new: true,
      runValidators: true,
    });
  }

  async deleteCategory(id) {
    return Category.findByIdAndDelete(id);
  }
}

module.exports = new CategoryService();
