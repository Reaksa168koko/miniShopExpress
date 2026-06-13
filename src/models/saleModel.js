const mongoose = require("mongoose");

const saleSchema = new mongoose.Schema(
  {
    cashier: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    subtotal: {
      type: Number,
      required: true,
      min: 0,
    },
    tax: {
      type: Number,
      required: true,
      min: 0,
      default: 0,
    },
    discount: {
      type: Number,
      required: true,
      min: 0,
      default: 0,
    },
    total: {
      type: Number,
      required: true,
      min: 0,
    },
    paymentMethod: {
      type: String,
      enum: ["cash", "card", "qr", "other"],
      default: "cash",
    },
    paidAmount: {
      type: Number,
      required: true,
      min: 0,
    },
    change: {
      type: Number,
      required: true,
      min: 0,
      default: 0,
    },
    status: {
      type: String,
      enum: ["completed", "void"],
      default: "completed",
    },
  },
  {
    timestamps: true,
  }
);

saleSchema.pre("validate", function () {
  this.total = this.subtotal + this.tax - this.discount;
  this.change = this.paidAmount - this.total;

  if (this.change < 0) {
    this.change = 0;
  }
});

module.exports = mongoose.model("Sale", saleSchema);