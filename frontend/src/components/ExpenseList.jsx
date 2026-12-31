function ExpenseList({ expenses, onEdit, onDelete, deletingId }) {
  return (
    <section className="panel">
      <h2>Expense History</h2>

      {expenses.length === 0 ? (
        <p className="empty-message">No expenses found.</p>
      ) : (
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Title</th>
                <th>Category</th>
                <th>Date</th>
                <th>Amount</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {expenses.map((expense) => (
                <tr key={expense._id}>
                  <td>{expense.title}</td>
                  <td>{expense.category}</td>
                  <td>{new Date(expense.date).toLocaleDateString("en-IN")}</td>
                  <td>₹{Number(expense.amount).toFixed(2)}</td>
                  <td>
                    <div className="action-buttons">
                      <button
                        className="edit-button"
                        onClick={() => onEdit(expense)}
                      >
                        Edit
                      </button>

                      <button
                        className="delete-button"
                        disabled={deletingId === expense._id}
                        onClick={() => onDelete(expense._id)}
                      >
                        {deletingId === expense._id
                          ? "Deleting..."
                          : "Delete"}
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

export default ExpenseList;