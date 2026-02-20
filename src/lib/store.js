const { readFileSync } = require("node:fs");
const path = require("node:path");

// const or read
const products = JSON.parse(
  readFileSync(
    path.join(__dirname, "..", "..", "data", "product.json"),
    "utf8",
  ),
);
const categories = JSON.parse(
  readFileSync(
    path.join(__dirname, "..", "..", "data", "categories.json"),
    "utf8",
  ),
);

function listProducts({ search, limit, offset } = {}) {
  let result = [...products];
  if (search) {
    const term = search.toLowerCase();
    result = result.filter((p) => p.name.toLowerCase().includes(term));
  }
  const start = Number(offset) || 0;
  const end = limit ? start + Number(limit) : undefined;
  return result.slice(start, end);
}

function findProductById(id) {
  return products.find((p) => p.id === id) || null;
}

function createProduct(data) {
  const ids = products.map((p) => parseInt(p.id.replace("p", "")));

  const maxId = ids.length > 0 ? Math.max(...ids) : 0;
  const newId = `p${maxId + 1}`;

  const product = { id: newId, ...data };
  products.push(product);
  return product;
}

function updateProduct(id, data) {
  const index = products.findIndex((p) => p.id === id);
  if (index === -1) return null;
  const updated = { ...products[index], ...data, id };
  products[index] = updated;
  return updated;
}

function deleteProduct(id) {
  const index = products.findIndex((p) => p.id === id);
  if (index === -1) return false;
  products.splice(index, 1);
  return true;
}

// function
function getProductsByCategory(catId) {
  return products.filter((p) => p.categoryId === catId);
}
//

//
function findCategoryById(id) {
  return categories.find((c) => c.id === id) || null;
}

function createCategory(data) {
  const id = `c${Date.now()}`;
  const category = { id, ...data };
  categories.push(category);
  return category;
}

function updateCategory(id, data) {
  const index = categories.findIndex((c) => c.id === id);
  if (index === -1) return null;
  const updated = { ...categories[index], ...data, id };
  categories[index] = updated;
  return updated;
}

function deleteCategory(id) {
  const index = categories.findIndex((c) => c.id === id);
  if (index === -1) return false;
  categories.splice(index, 1);
  return true;
}

module.exports = {
  listProducts,
  findProductById,
  createProduct,
  updateProduct,
  deleteProduct,
  listCategories: () => categories,
  getProductsByCategory,
  findCategoryById, //
  createCategory, //
  updateCategory, //
  deleteCategory, //
};
