const Product = require("../models/productModel");
const Sale = require("../models/saleModel");
const SaleItem = require("../models/saleItemModel");

class ReportService {
  async getSalesSummary({ startDate, endDate }) {
    const match = {
      status: "completed",
    };

    if (startDate || endDate) {
      match.createdAt = {};
      if (startDate) match.createdAt.$gte = new Date(startDate);
      if (endDate) match.createdAt.$lte = new Date(endDate);
    }

    const [summary] = await Sale.aggregate([
      { $match: match },
      {
        $group: {
          _id: null,
          totalSales: { $sum: "$total" },
          totalTransactions: { $sum: 1 },
          averageSale: { $avg: "$total" },
        },
      },
    ]);

    return (
      summary || {
        totalSales: 0,
        totalTransactions: 0,
        averageSale: 0,
      }
    );
  }

  async getTopProducts({ limit = 5 }) {
    return SaleItem.aggregate([
      {
        $group: {
          _id: "$product",
          name: { $first: "$name" },
          sku: { $first: "$sku" },
          quantitySold: { $sum: "$quantity" },
          revenue: { $sum: "$lineTotal" },
        },
      },
      { $sort: { quantitySold: -1 } },
      { $limit: Number(limit) },
    ]);
  }

  async getLowStock({ threshold = 5 }) {
    return Product.find({
      stock: { $lte: Number(threshold) },
      isActive: true,
    }).sort({ stock: 1 });
  }
}

module.exports = new ReportService();
