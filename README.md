# 🛒 Catalog API Project

A robust and lightweight RESTful API for managing a product catalog and categories, built with **Node.js** and **Express.js**.

## Features

- **Full CRUD**: Create, Read, Update, and Delete products and categories.
- **Data Persistence**: Uses local JSON files to store data permanently.
- **Input Validation**: Ensures data integrity with a custom validation layer.
- **Search & Pagination**: Built-in filtering and limit/offset support for product listings.
- **Automated Testing**: Integrated test suite using Node.js native test runner.

---

##  Installation & Setup

### 1. Clone or Download

project root directory (`/w3`).

### 2. Install Dependencies

Run the following command to install Express and other required packages:

```bash
pnpm install
 Run the Server
        Start the development server:
pnpm start
  Testing the API
  pnpm test
web browser
we can see products by catagories and product
http://localhost:3000/products=====all products
http://localhost:3000/categories/c1/products===== by categories
Server start 
PNPM install
PNPM start
web browser 
http://localhost:3000/products=====all products 
http://localhost:3000/categories/c1/products===== by categories 

PRODUCT commands 
(Post)
$body = @{
    name = "ّIphone"
    price = 1500
    categoryId = "c1"
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://localhost:3000/products" -Method Post -Body $body -ContentType "application/json"

(GET)
 Invoke-RestMethod -Uri "http://localhost:3000/products?limit=5" -Method Get
(PUT)
$updateData = @{
    name = "SAMSUNG S21"
    price = 22000000
    categoryId = "c1" # ا
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://localhost:3000/products/p6" -Method Put -Body $updateData -ContentType "application/json"

(Delete)
Invoke-RestMethod -Uri "http://localhost:3000/products/p123" -Method Delete

catgories commads
(post) 
Invoke-RestMethod -Method Post -Uri "http://localhost:3000/categories" `
-ContentType "application/json" `
-Body '{"name": "Gaming"}'
(Get )
Invoke-RestMethod -Method Get -Uri "http://localhost:3000/categories/c1"
(DELETe)
Invoke-RestMethod -Method Delete -Uri "http://localhost:3000/categories/c1"

Invoke-RestMethod -Method Get -Uri "http://localhost:3000/products"
Invoke-RestMethod -Method Post -Uri "http://localhost:3000/products" `
-ContentType "application/json" `
-Body '{"name": "Gaming Laptop", "price": 1500, "categoryId": "c2"}'

 Project Structure
src/index.js: Main entry point and Express route definitions.
src/lib/store.js: Data abstraction layer for JSON file handling.
src/lib/validate.js: Logic for validating incoming request bodies.
data/: JSON files acting as the database.
tests/: Automated test scripts.
```
