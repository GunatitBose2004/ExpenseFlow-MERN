const mongoose = require("mongoose");

const expenseSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: [true, "Expense title is required"],
            trim: true,
            minlength: [2, "Title must contain at least 2 characters"]
        },

        amount: {
            type: Number,
            required: [true, "Amount is required"],
            min: [0.01, "Amount must be greater than zero"]
        },

        category: {
            type: String,
            required: true,
            enum: ["Food", "Travel", "Shopping", "Bills", "Other"],
            default: "Other"
        },

        date: {
            type: Date,
            default: Date.now
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model("Expense", expenseSchema);