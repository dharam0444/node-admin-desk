import Product from "../models/productModel.js";

// ✅ Create Product
export const createProduct = async (req, res) => {
  try {
    const {
      name,
      description,
      price,
      image,
      category,
      stock,
      brand,
      status,
    } = req.body;

    // Simple validation
    if (!name || !price || !category) {
      return res.status(400).json({ message: "Required fields missing" });
    }

    const createdAt = Date.now();
    const updatedAt = Date.now();

    const product = new Product({
      name,
      description,
      price,
      image,
      category,
      stock,
      brand,
      status,
      createdAt,
      updatedAt,
    });

    const createdProduct = await product.save();
    res.status(201).json({
      settings: {
        status: 1,
        message: "Product created successfully",
      },
      data: createdProduct,
    });
  } catch (error) {
    console.error("Error creating product:", error);
    res.status(500).json({
      settings: {
        status: 0,
        message: error.message,
      },
    });
  }
};

// ✅ Get All Products
export const getAllProducts = async (req, res) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 });
    res.status(200).json({
      settings: {
        status: 1,
        message: "Products fetched successfully",
      },
      data: products,
    });
  } catch (error) {
    res.status(500).json({
      settings: {
        status: 0,
        message: error.message,
      },
    });
  }
};

// ✅ Get Single Product
export const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product)
      return res.status(404).json({
        settings: {
          status: 0,
          message: "Product not found",
        },
      });

    res.status(200).json({
      settings: {
        status: 1,
        message: "Product fetched successfully",
      },
      data: product,
    });
  } catch (error) {
    res.status(500).json({
      settings: {
        status: 0,
        message: error.message,
      },
    });
  }
};

// ✅ Update Product
export const updateProduct = async (req, res) => {
  try {
    const updatedProduct = await Product.findByIdAndUpdate(
      req.params.id,
      { ...req.body, updatedAt: Date.now() },
      { new: true }
    );

    if (!updatedProduct)
      return res.status(404).json({
        settings: {
          status: 0,
          message: "Product not found",
        },
      });

    res.status(200).json({
      settings: {
        status: 1,
        message: "Product updated successfully",
      },
      data: updatedProduct,
    });
  } catch (error) {
    res.status(500).json({
      settings: {
        status: 0,
        message: error.message,
      },
    });
  }
};

// ✅ Delete Product
export const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product)
      return res.status(404).json({ success: false, message: "Product not found" });

    await Product.deleteOne({ _id: req.params.id });
    res.status(200).json({
      settings: {
        status: 1,
        message: "Product deleted successfully",
      },
    });
  } catch (error) {
    res.status(500).json({
      settings: {
        status: 0,
        message: error.message,
      },
    });
  }
};
