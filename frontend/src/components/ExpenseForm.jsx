import { useState } from "react";

const getEmptyForm = () => ({
  title: "",
  amount: "",
  category: "Food",
  date: new Date().toLocaleDateString("en-CA")
});

function ExpenseForm({ editingExpense, onSave, onCancel, saving }) {
  const [form, setForm] = useState(getEmptyForm);
  const [previousEditingExpense, setPreviousEditingExpense] =
    useState(editingExpense);

  // Synchronize the form when the selected expense changes
  if (editingExpense !== previousEditingExpense) {
    setPreviousEditingExpense(editingExpense);

    if (editingExpense) {
      setForm({
        title: editingExpense.title,
        amount: String(editingExpense.amount),
        category: editingExpense.category,
        date: editingExpense.date.slice(0, 10)
      });
    } else {
      setForm(getEmptyForm());
    }
  }

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (
      form.title.trim().length < 2 ||
      !Number.isFinite(Number(form.amount)) ||
      Number(form.amount) <= 0 ||
      !form.date
    ) {
      return;
    }

    const success = await onSave({
      title: form.title.trim(),
      amount: Number(form.amount),
      category: form.category,
      date: form.date
    });

    if (success && !editingExpense) {
      setForm(getEmptyForm());
    }
  };

  return (
    <section className="panel">
      <h2>{editingExpense ? "Edit Expense" : "Add New Expense"}</h2>

      <form onSubmit={handleSubmit} className="expense-form">
        <label>
          Expense Title
          <input
            type="text"
            name="title"
            placeholder="e.g. Groceries"
            value={form.title}
            onChange={handleChange}
            minLength={2}
            required
          />
        </label>

        <label>
          Amount (₹)
          <input
            type="number"
            name="amount"
            min="0.01"
            step="0.01"
            value={form.amount}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          Category
          <select
            name="category"
            value={form.category}
            onChange={handleChange}
          >
            {["Food", "Travel", "Shopping", "Bills", "Other"].map(
              (category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              )
            )}
          </select>
        </label>

        <label>
          Date
          <input
            type="date"
            name="date"
            value={form.date}
            onChange={handleChange}
            required
          />
        </label>

        <div className="form-actions">
          <button type="submit" disabled={saving}>
            {saving
              ? "Saving..."
              : editingExpense
                ? "Update Expense"
                : "Add Expense"}
          </button>

          {editingExpense && (
            <button
              type="button"
              className="secondary"
              onClick={onCancel}
            >
              Cancel
            </button>
          )}
        </div>
      </form>
    </section>
  );
}

export default ExpenseForm;