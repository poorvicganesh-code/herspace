import { useState, useEffect } from "react";

function Expenses() {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Food");
  const [editingId, setEditingId] = useState(null);
  const [expenses, setExpenses] = useState(() => {
    return JSON.parse(localStorage.getItem("expenses")) || [];
  });

  useEffect(() => {
    localStorage.setItem("expenses", JSON.stringify(expenses));
  }, [expenses]);

  function addExpense() {
    if (!title.trim() || !amount || Number(amount) <= 0) return;

    const newExpense = {
      id: Date.now(),
      title,
      amount: Number(amount),
      category
    };

    setExpenses([...expenses, newExpense]);

    setTitle("");
    setAmount("");
    setCategory("Food");
  }

  function deleteExpense(id) {
    setExpenses(expenses.filter((item) => item.id !== id));
    function editExpense(item) {
        setTitle(item.title);
        setAmount(item.amount.toString());
        setCategory(item.category);
        setEditingId(item.id);
      }
      
      function updateExpense() {
        if (!title.trim() || !amount || Number(amount) <= 0) return;
      
        setExpenses(
          expenses.map((item) =>
            item.id === editingId
              ? {
                  ...item,
                  title,
                  amount: Number(amount),
                  category
                }
              : item
          )
        );
      
        setTitle("");
        setAmount("");
        setCategory("Food");
        setEditingId(null);
      }
  }

  const total = expenses.reduce(
    (sum, item) => sum + item.amount,
    0
  );

  const categoryTotals = expenses.reduce((summary, item) => {
    summary[item.category] = (summary[item.category] || 0) + item.amount;
    return summary;
  }, {});

  return (
    <div className="expenses-section" id="expenses">
      <h2>My Expenses</h2>
      <p>Keep track of your spending.</p>

      <div className="expense-input">
        <input
          type="text"
          placeholder="Expense name"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          type="number"
          placeholder="Amount (₹)"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option>Food</option>
          <option>Travel</option>
          <option>Shopping</option>
          <option>Education</option>
          <option>Others</option>
        </select>

        <button onClick={editingId ? updateExpense : addExpense}>
  {editingId ? "Update Expense" : "Add"}
</button>
      </div>

      <div className="expense-total">
        <h3>Total Spending</h3>
        <h2>₹{total.toFixed(2)}</h2>
      </div>

      <div className="category-summary">
        <h3>Category-wise Spending</h3>

        {Object.keys(categoryTotals).length === 0 ? (
          <p className="empty-message">
            Your category summary will appear here.
          </p>
        ) : (
          Object.entries(categoryTotals).map(([name, value]) => (
            <div className="category-item" key={name}>
              <span>{name}</span>
              <strong>₹{value.toFixed(2)}</strong>
            </div>
          ))
        )}
      </div>

      <div className="expense-list">
        {expenses.length === 0 ? (
          <p className="empty-message">
            No expenses recorded yet. Start tracking your spending!
          </p>
        ) : (
          expenses.map((item) => (
            <div className="expense-item" key={item.id}>
              <div>
                <strong>{item.title}</strong>
                <p>{item.category}</p>
              </div>

              <span>₹{item.amount.toFixed(2)}</span>

              <div className="expense-actions">
  <button onClick={() => editExpense(item)}>
    Edit
  </button>

  <button onClick={() => deleteExpense(item.id)}>
    Delete
  </button>
</div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Expenses;