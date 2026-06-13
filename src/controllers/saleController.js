const saleService = require("../services/saleService");

exports.createSale = async (req, res, next) => {
  try {
    const { total, ...saleData } = req.body;

    if (typeof saleData.items === "string") {
      try {
        saleData.items = JSON.parse(saleData.items);
      } catch (err) {
        // keep original value and let service validation handle it
      }
    }

    const sale = await saleService.createSale({
      ...saleData,
      cashierId: req.user._id,
    });

    res.status(201).json(sale);
  } catch (error) {
    next(error);
  }
};

exports.getSales = async (req, res, next) => {
  try {
    const sales = await saleService.getSales();
    res.json(sales);
  } catch (error) {
    next(error);
  }
};

exports.getSale = async (req, res, next) => {
  try {
    const sale = await saleService.getSaleById(req.params.id);

    if (!sale) {
      return res.status(404).json({ message: "Sale not found" });
    }

    res.json(sale);
  } catch (error) {
    next(error);
  }
};
