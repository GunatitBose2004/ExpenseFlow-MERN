function Dashboard({ expenses }) {
  const total = expenses.reduce(
    (sum, expense) => sum + Number(expense.amount),
    0
  );

  const categories = ["Food", "Travel", "Shopping", "Bills", "Other"];

  return (
    <section className="dashboard">
      <div className="stat-card">
        <h3>Total Spending</h3>
        <h2>₹{total.toFixed(2)}</h2>
      </div>

      <div className="stat-card">
        <h3>Total Expenses</h3>
        <h2>{expenses.length}</h2>
      </div>

      <div className="category-summary">
        <h3>Spending by Category</h3>

        {categories.map((category) => {
          const amount = expenses
            .filter((expense) => expense.category === category)
            .reduce((sum, expense) => sum + Number(expense.amount), 0);

          return (
            <div className="category-row" key={category}>
              <span>{category}</span>
              <strong>₹{amount.toFixed(2)}</strong>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default Dashboard;