const express = require("express");
const app = express();
const {
  listProducts,
  findProductById,
  createProduct,
  updateProduct,
  deleteProduct,
  listCategories,
  getProductsByCategory,
  findCategoryById, //
  createCategory, //
  updateCategory, //
  deleteCategory, //
} = require("./lib/store");
const { validateProduct } = require("./lib/validate");

app.use(express.json());

app.get("/health", (req, res) => res.json({ status: "ok" }));

app.get("/products", (req, res) => {
  const { search, limit, offset } = req.query;
  res.json(listProducts({ search, limit, offset }));
});

app.get("/products/:id", (req, res) => {
  const product = findProductById(req.params.id);
  if (!product) return res.status(404).json({ error: "Product not found." });
  res.json(product);
});

app.post("/products", (req, res) => {
  const errors = validateProduct(req.body);
  if (errors.length) return res.status(400).json({ errors });
  const product = createProduct(req.body);
  res.status(201).json(product);
});

//

app.put("/products/:id", (req, res) => {
  const errors = validateProduct(req.body);
  if (errors.length) return res.status(400).json({ errors });
  const updated = updateProduct(req.params.id, req.body);
  if (!updated) return res.status(404).json({ error: "Product not found." });
  res.json(updated);
});

app.delete("/products/:id", (req, res) => {
  const ok = deleteProduct(req.params.id);
  if (!ok) return res.status(404).json({ error: "Product not found." });
  res.status(204).send();
});

app.get("/categories", (req, res) => {
  res.json(listCategories());
});

app.get("/categories/:id/products", (req, res) => {
  const productsInCat = getProductsByCategory(req.params.id);
  res.json(productsInCat);
});

//
app.get("/categories/:id", (req, res) => {
  const category = findCategoryById(req.params.id);
  if (!category) return res.status(404).json({ error: "Category not found." });
  res.json(category);
});

//
app.post("/categories", (req, res) => {
  if (!req.body.name)
    return res.status(400).json({ error: "Name is required." });
  const category = createCategory(req.body);
  res.status(201).json(category);
});

//
app.put("/categories/:id", (req, res) => {
  const updated = updateCategory(req.params.id, req.body);
  if (!updated) return res.status(404).json({ error: "Category not found." });
  res.json(updated);
});

//
app.delete("/categories/:id", (req, res) => {
  const ok = deleteCategory(req.params.id);
  if (!ok) return res.status(404).json({ error: "Category not found." });
  res.status(204).send();
});

app.listen(3000, () => console.log("Server running on http://localhost:3000"));
