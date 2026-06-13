const Product = require("../models/productModel");
const Sale = require("../models/saleModel");
const SaleItem = require("../models/saleItemModel");

class SaleService {
  async createSale({ cashierId, items, discount = 0, tax = 0, paymentMethod = "cash", paidAmount }) {
    if (typeof items === "string") {
      try {
        items = JSON.parse(items);
      } catch (err) {
        items = null;
      }
    }

    if (!Array.isArray(items) || items.length === 0) {
      const error = new Error("Sale items are required");
      error.statusCode = 400;
      throw error;
    }

    const productIds = items.map((item) => item.product);
    const products = await Product.find({
      _id: { $in: productIds },
      isActive: true,
    });

    const productMap = new Map(
      products.map((product) => [product._id.toString(), product])
    );

    const saleItems = [];
    let subtotal = 0;

    for (const item of items) {
      const product = productMap.get(item.product);
      const quantity = Number(item.quantity);

      if (!product) {
        const error = new Error(`Product not found: ${item.product}`);
        error.statusCode = 404;
        throw error;
      }

      if (!Number.isInteger(quantity) || quantity < 1) {
        const error = new Error("Quantity must be a positive integer");
        error.statusCode = 400;
        throw error;
      }

      if (product.stock < quantity) {
        const error = new Error(`Not enough stock for ${product.name}`);
        error.statusCode = 400;
        throw error;
      }

      const lineTotal = product.price * quantity;
      subtotal += lineTotal;

      saleItems.push({
        product,
        quantity,
        lineTotal,
      });
    }

    const normalizedDiscount = Number(discount) || 0;
    const normalizedTax = Number(tax) || 0;
    const total = Math.max(subtotal + normalizedTax - normalizedDiscount, 0);
    const normalizedPaidAmount =
      paidAmount === undefined ? total : Number(paidAmount);

    if (normalizedPaidAmount < total) {
      const error = new Error("Paid amount is less than total");
      error.statusCode = 400;
      throw error;
    }

    for (const item of saleItems) {
      item.product.stock -= item.quantity;
      await item.product.save();
    }

    const sale = await Sale.create({
      cashier: cashierId,
      subtotal,
      tax: normalizedTax,
      discount: normalizedDiscount,
      total,
      paymentMethod,
      paidAmount: normalizedPaidAmount,
      change: normalizedPaidAmount - total,
    });

    await SaleItem.create(
      saleItems.map((item) => ({
        sale: sale._id,
        product: item.product._id,
        name: item.product.name,
        sku: item.product.sku,
        quantity: item.quantity,
        price: item.product.price,
        lineTotal: item.lineTotal,
      }))
    );

    return this.getSaleById(sale._id);
  }

  async getSales() {
    return Sale.find()
      .populate("cashier", "name email role")
      .sort({ createdAt: -1 });
  }

  async getSaleById(id) {
    const sale = await Sale.findById(id).populate("cashier", "name email role");
    const items = await SaleItem.find({ sale: id }).populate("product");

    if (!sale) {
      return null;
    }

    return {
      ...sale.toObject(),
      items,
    };
  }
}

module.exports = new SaleService();
