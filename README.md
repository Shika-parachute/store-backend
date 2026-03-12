# 🛒 Store Inventory Management API

A RESTful Backend API built with **Node.js + Express + MongoDB** for managing store products and inventory.

---

## 📁 Project Structure

```
store-api/
├── src/
│   ├── config/
│   │   └── db.js                  # MongoDB connection
│   ├── controllers/
│   │   └── productController.js   # Route logic
│   ├── middleware/
│   │   └── errorMiddleware.js     # Error handling
│   ├── models/
│   │   └── Product.js             # Mongoose schema
│   ├── routes/
│   │   └── productRoutes.js       # API routes
│   ├── app.js                     # Express app setup
│   └── server.js                  # Entry point
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

---

## ⚙️ Step-by-Step Setup (Local Machine)

### Step 1: Install Node.js
Download and install Node.js (v18+) from https://nodejs.org

### Step 2: Navigate to the project folder
```bash
cd store-api
```

### Step 3: Install dependencies
```bash
npm install
```

### Step 4: Set up MongoDB Atlas (Free)
1. Go to https://www.mongodb.com/cloud/atlas → Sign up
2. Create a **Free Cluster**
3. Under **Database Access** → Add a new DB user with username & password
4. Under **Network Access** → Add IP `0.0.0.0/0` (allow all)
5. Click **Connect** → **Connect your application** → Copy the connection string

### Step 5: Create your `.env` file
```bash
cp .env.example .env
```

Open `.env` and update:
```
PORT=5000
MONGO_URI=mongodb+srv://yourUsername:yourPassword@cluster0.xxxxx.mongodb.net/storeDB?retryWrites=true&w=majority
```

### Step 6: Run the server
```bash
# Development (auto-restart)
npm run dev

# Production
npm start
```

You should see:
```
MongoDB Connected: cluster0.xxxxx.mongodb.net
Server running on port 5000
```

---

## 🌐 API Endpoints

Base URL (local): `http://localhost:5000`

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/` | Health check |
| POST | `/products` | Add a new product |
| GET | `/products` | Get all products |
| GET | `/products/:id` | Get product by ID |
| PUT | `/products/:id` | Update product details |
| DELETE | `/products/:id` | Delete a product |
| GET | `/products/search?name=xyz` | Search by product name |
| GET | `/products/category?cat=xyz` | Filter by category |

---

## 📋 Sample Request Body (POST /products)

```json
{
  "productName": "Samsung TV 55 inch",
  "productCode": "ELEC-001",
  "category": "Electronics",
  "supplierName": "Samsung India Pvt Ltd",
  "quantityInStock": 50,
  "reorderLevel": 10,
  "unitPrice": 45999.99,
  "manufactureDate": "2024-01-15",
  "productType": "Non-Perishable",
  "status": "Available"
}
```

---

## 📋 Sample Search Requests

```
GET http://localhost:5000/products/search?name=samsung
GET http://localhost:5000/products/category?cat=Electronics
GET http://localhost:5000/products/category?cat=Food
```

---

## 🚀 Deploy on GitHub

### Step 1: Create a GitHub repository
1. Go to https://github.com → New Repository → Name it `store-api`

### Step 2: Push code
```bash
git init
git add .
git commit -m "Initial commit: Store Inventory API"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/store-api.git
git push -u origin main
```

---

## ☁️ Deploy on Render (Free)

### Step 1: Go to https://render.com → Sign up

### Step 2: New Web Service
1. Click **New** → **Web Service**
2. Connect GitHub → Select `store-api` repo

### Step 3: Configure
| Field | Value |
|-------|-------|
| Environment | Node |
| Build Command | `npm install` |
| Start Command | `npm start` |

### Step 4: Add Environment Variables
In Render dashboard → **Environment** tab:
- `MONGO_URI` → your Atlas connection string

### Step 5: Deploy
Click **Create Web Service**. Live URL: `https://store-api-xxxx.onrender.com`

---

## 🧪 Testing with Postman

1. Download Postman from https://www.postman.com
2. Create a Collection: `Store Inventory API`
3. Add all 8 endpoints listed above
4. Test locally first → then swap base URL to Render link

---

## 📌 HTTP Status Codes

| Code | Meaning |
|------|---------|
| 200 | Success |
| 201 | Created |
| 400 | Bad Request / Validation Error |
| 404 | Not Found |
| 500 | Server Error |
