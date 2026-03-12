const express = require('express');
const cors = require('cors');
const productRoutes = require('./routes/productRoutes');
const { notFound, errorHandler } = require('./middleware/errorMiddleware');

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Health check
app.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Store Inventory Management API is running',
  });
});

// API Routes
app.use('/products', productRoutes);

// Error Handling Middlewares (must be last)
app.use(notFound);
app.use(errorHandler);

module.exports = app;
