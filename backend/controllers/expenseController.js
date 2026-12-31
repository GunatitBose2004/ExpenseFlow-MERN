const Expense = require("../models/Expense");

// GET all expenses
exports.getExpenses = async (req, res) => {
    const expenses = await Expense.find().sort({ date: -1 });
    res.status(200).json(expenses);
};

// POST new expense
exports.addExpense = async (req, res) => {
    const { title, amount, category, date } = req.body;

    const expense = await Expense.create({
        title,
        amount,
        category,
        date
    });

    res.status(201).json(expense);
};

// PUT update expense
exports.updateExpense = async (req, res) => {
    const expense = await Expense.findByIdAndUpdate(
        req.params.id,
        req.body,
        {
            new: true,
            runValidators: true
        }
    );

    if (!expense) {
        return res.status(404).json({
            message: "Expense not found"
        });
    }

    res.status(200).json(expense);
};

// DELETE expense
exports.deleteExpense = async (req, res) => {
    const expense = await Expense.findByIdAndDelete(req.params.id);

    if (!expense) {
        return res.status(404).json({
            message: "Expense not found"
        });
    }

    res.status(200).json({
        message: "Expense deleted successfully"
    });
};
