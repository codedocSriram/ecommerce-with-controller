// Product Controller

// GET all products
const getAllProducts = (req, res) => {
  res.send("Fetching all products");
};

// GET product by ID
const getProductById = (req, res) => {
  const { id } = req.params;
  res.send(`Fetching product with ID: ${id}`);
};

// POST add new product
const addProduct = (req, res) => {
  res.send("Adding a new product");
};

module.exports = {
  getAllProducts,
  getProductById,
  addProduct
};
