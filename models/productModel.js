import mongoose from "mongoose";

const productSchema = mongoose.Schema(
  {
    name: { type: String, required: true },
    description: { type: String, required: true },
    price: { type: Number, required: true },
    image: { type: String, required: false },
    category: { type: String, required: false },
    stock: { type: Number, required: false },
    brand: { type: String, required: false },
    status: { type: String, required: false },
    createdAt: { type: Date, required: true },
    updatedAt: { type: Date, required: false },
  },
  { timestamps: true }
);

const Product = mongoose.model("Product", productSchema);
export default Product;
