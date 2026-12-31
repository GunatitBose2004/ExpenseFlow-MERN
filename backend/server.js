require("dotenv").config();

const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

const app = express();
const PORT = process.env.PORT || 5000;

// Global middleware
app.use(cors({
  origin: "http://localhost:5173"
}));
app.use(express.json());

// Test route
app.get("/", (req, res) => {
  res.json({ message: "ExpenseFlow API is running" });
});

// Expense API routes
const expenseRoutes = require("./routes/expenseRoutes");
app.use("/api/expenses", expenseRoutes);

// Unknown routes
app.use((req, res) => {
  res.status(404).json({ message: `Not found: ${req.method} ${req.originalUrl}` });
});

const errorHandler = require("./middleware/errorHandler");
app.use(errorHandler);

// Connect to MongoDB, then start the server
connectDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Server listening on http://localhost:${PORT}`);
    });
  })
  .catch((error) => {
    console.error(`Failed to start server: ${error.message}`);
    process.exit(1);
  });

