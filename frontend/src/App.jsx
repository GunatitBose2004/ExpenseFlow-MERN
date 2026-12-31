
import { useCallback, useEffect, useState } from "react";

import Dashboard from "./components/Dashboard";
import ExpenseForm from "./components/ExpenseForm";
import ExpenseList from "./components/ExpenseList";

import {
  getExpenses,
  addExpense,
  updateExpense,
  deleteExpense
} from "./services/expenseService";

import "./App.css";

function App() {
  const [expenses, setExpenses] = useState([]);
  const [editingExpense, setEditingExpense] = useState(null);
  const [filter, setFilter] = useState("All");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  // Refresh expenses after adding, editing, or deleting
  const loadExpenses = useCallback(async () => {
    try {
      const data = await getExpenses();
      setExpenses(data);
      setError("");
      return true;
    } catch {
      setError("Unable to load expenses. Check that the backend is running.");
      return false;
    } finally {
      setLoading(false);
    }
  }, []);

  // Load expenses when the application first opens
  useEffect(() => {
    let cancelled = false;

    getExpenses()
      .then((data) => {
        if (!cancelled) {
          setExpenses(data);
          setError("");
        }
      })
      .catch(() => {
        if (!cancelled) {
          setError(
            "Unable to load expenses. Check that the backend is running."
          );
        }
      })
      .finally(() => {
        if (!cancelled) {
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, []);

  // Add or update an expense
  const handleSave = async (expenseData) => {
    setSaving(true);
    setError("");
    setSuccessMessage("");

    try {
      if (editingExpense) {
        await updateExpense(editingExpense._id, expenseData);
        setSuccessMessage("Expense updated successfully.");
      } else {
        await addExpense(expenseData);
        setSuccessMessage("Expense added successfully.");
      }

      setEditingExpense(null);
      await loadExpenses();
      return true;
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to save expense. Please try again."
      );
      return false;
    } finally {
      setSaving(false);
    }
  };

  // Delete an expense
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this expense?")) {
      return;
    }

    setDeletingId(id);
    setError("");
    setSuccessMessage("");

    try {
      await deleteExpense(id);

      if (editingExpense?._id === id) {
        setEditingExpense(null);
      }

      setSuccessMessage("Expense deleted successfully.");
      await loadExpenses();
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to delete expense."
      );
    } finally {
      setDeletingId(null);
    }
  };

  // Filter expenses by category
  const filteredExpenses =
    filter === "All"
      ? expenses
      : expenses.filter((expense) => expense.category === filter);

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>ExpenseFlow</h1>
        <p>Manage your expenses with ease</p>
      </header>

      <main>
        <Dashboard expenses={expenses} />

        {error && (
          <div className="alert error" role="alert">
            {error}
          </div>
        )}

        {successMessage && (
          <div className="alert success" role="status">
            {successMessage}
          </div>
        )}

        <ExpenseForm
          editingExpense={editingExpense}
          onSave={handleSave}
          onCancel={() => setEditingExpense(null)}
          saving={saving}
        />

        <div className="filter-bar">
          <label htmlFor="category-filter">Filter by Category</label>

          <select
            id="category-filter"
            value={filter}
            onChange={(event) => setFilter(event.target.value)}
          >
            {["All", "Food", "Travel", "Shopping", "Bills", "Other"].map(
              (category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              )
            )}
          </select>
        </div>

        {loading ? (
          <p>Loading expenses...</p>
        ) : (
          <ExpenseList
            expenses={filteredExpenses}
            onEdit={setEditingExpense}
            onDelete={handleDelete}
            deletingId={deletingId}
          />
        )}
      </main>

      <footer>ExpenseFlow | MERN Stack Project</footer>
    </div>
  );
}

export default App;