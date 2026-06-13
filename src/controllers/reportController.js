const reportService = require("../services/reportService");

exports.getSalesSummary = async (req, res, next) => {
  try {
    const summary = await reportService.getSalesSummary(req.query);
    res.json(summary);
  } catch (error) {
    next(error);
  }
};

exports.getTopProducts = async (req, res, next) => {
  try {
    const products = await reportService.getTopProducts(req.query);
    res.json(products);
  } catch (error) {
    next(error);
  }
};

exports.getLowStock = async (req, res, next) => {
  try {
    const products = await reportService.getLowStock(req.query);
    res.json(products);
  } catch (error) {
    next(error);
  }
};
