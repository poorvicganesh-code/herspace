import { useState, useEffect } from "react";
import { apiRequest } from "../services/api";

function getToday() {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}
function getWeekStart(date = new Date()) {
    const day = date.getDay();
    const difference = day === 0 ? -6 : 1 - day;
  
    const monday = new Date(date);
    monday.setDate(date.getDate() + difference);
    monday.setHours(0, 0, 0, 0);
  
    return monday;
  }
  
  function isCurrentWeek(expenseDate) {
    const date = new Date(expenseDate);
    const monday = getWeekStart();
    const sunday = new Date(monday);
  
    sunday.setDate(monday.getDate() + 7);
  
    return date >= monday && date < sunday;
  }
  function getWeekKey(expenseDate) {
    const monday = getWeekStart(new Date(expenseDate));
  
    const year = monday.getFullYear();
    const month = String(monday.getMonth() + 1).padStart(2, "0");
    const day = String(monday.getDate()).padStart(2, "0");
  
    return `${year}-${month}-${day}`;
  }

function Expenses() {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Food");
  const [editingId, setEditingId] = useState(null);
  const [editingDate, setEditingDate] = useState("");

  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notification, setNotification] = useState("");

  useEffect(() => {
    async function fetchExpenses() {
      try {
        const data = await apiRequest("/data/expenses");
        setExpenses(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchExpenses();
  }, []);

  function resetForm() {
    setTitle("");
    setAmount("");
    setCategory("Food");
    setEditingId(null);
    setEditingDate("");
  }

  async function addExpense() {
    if (!title.trim() || !amount || Number(amount) <= 0) return;

    try {
      const newExpense = await apiRequest("/data/expenses", {
        method: "POST",
        body: JSON.stringify({
          title: title.trim(),
          amount: Number(amount),
          category,
          date: getToday(),
        }),
      });

      setExpenses((prev) => [...prev, newExpense]);
      resetForm();
      setError("");
    } catch (err) {
      setError(err.message);
    }
  }

  function editExpense(item) {
    setTitle(item.title);
    setAmount(item.amount.toString());
    setCategory(item.category);
    setEditingId(item.id);
    setEditingDate(item.date);
  }

  async function updateExpense() {
    if (!title.trim() || !amount || Number(amount) <= 0) return;

    try {
      const updatedExpense = await apiRequest(
        `/data/expenses/${editingId}`,
        {
          method: "PUT",
          body: JSON.stringify({
            title: title.trim(),
            amount: Number(amount),
            category,
            date: editingDate,
          }),
        }
      );

      setExpenses((prev) =>
        prev.map((item) =>
          item.id === editingId ? updatedExpense : item
        )
      );

      resetForm();
      setError("");
    } catch (err) {
      setError(err.message);
    }
  }

  async function deleteExpense(id) {
    try {
      await apiRequest(`/data/expenses/${id}`, {
        method: "DELETE",
      });

      setExpenses((prev) =>
        prev.filter((item) => item.id !== id)
      );
      setError("");
    } catch (err) {
      setError(err.message);
    }
  }
  const weeklyExpenses = expenses.filter((item) =>
    isCurrentWeek(item.date)
  );
  const currentWeekKey = getWeekKey(new Date());

const previousWeeks = Object.values(
  expenses.reduce((weeks, expense) => {
    const weekKey = getWeekKey(expense.date);

    if (weekKey >= currentWeekKey) return weeks;

    if (!weeks[weekKey]) {
      weeks[weekKey] = {
        weekStart: weekKey,
        total: 0,
        expenses: [],
      };
    }

    weeks[weekKey].total += Number(expense.amount);
    weeks[weekKey].expenses.push(expense);

    return weeks;
  }, {})
).sort((a, b) => b.weekStart.localeCompare(a.weekStart));
  const total = weeklyExpenses.reduce(
    (sum, item) => sum + Number(item.amount),
    0
  );
  const weeklyLimit = 500;
const remaining = weeklyLimit - total;
useEffect(() => {
    if (total > 500) {
      setNotification(
        `⚠️ Weekly limit exceeded by ₹${total - 500}!`
      );
    } else if (total === 500) {
      setNotification("🔴 Your weekly spending limit has been reached!");
    } else if (total >= 400) {
      setNotification("⚠️ You're approaching your weekly limit!");
    } else if (total >= 250) {
      setNotification("😊 You've used 50% of your weekly limit.");
    } else {
      setNotification("");
    }
  }, [total]);

  const categoryTotals = weeklyExpenses.reduce((acc, item) => {
    acc[item.category] = (acc[item.category] || 0) + Number(item.amount);
    return acc;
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

        {editingId && (
          <button onClick={resetForm}>Cancel</button>
        )}
      </div>

      {error && <p className="auth-message">{error}</p>}

      <div className="expense-total">
        <h3>Total Spending</h3>
        <h2>₹{total.toFixed(2)}</h2>
      </div>
      <div className="expense-summary">
  <h3>This Week's Spending</h3>
  <h2>₹{total}</h2>
  <p>Weekly limit: ₹{weeklyLimit}</p>
  <p>
    {remaining >= 0
      ? `₹${remaining} remaining`
      : `₹${Math.abs(remaining)} exceeded`}
  </p>
</div>
{notification && (
  <div className="expense-notification">
    {notification}
  </div>
)}
<div className="expense-progress">
  <div className="progress-bar">
    <div
      className="progress-fill"
      style={{
        width: `${Math.min((total / weeklyLimit) * 100, 100)}%`,
      }}
    ></div>
  </div>
  <p>{Math.round((total / weeklyLimit) * 100)}% of weekly limit used</p>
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
      <div className="weekly-history">
  <h3>Previous Weeks</h3>

  {previousWeeks.length === 0 ? (
    <p>No previous week records yet.</p>
  ) : (
    previousWeeks.map((week) => (
        <div className="history-card" key={week.weekStart}>
        <details>
          <summary>
            <strong>Week starting {week.weekStart}</strong>
            <span> — ₹{week.total.toFixed(2)}</span>
          </summary>
      
          <p>
            {week.total > 500
              ? `Exceeded limit by ₹${week.total - 500}`
              : `₹${500 - week.total} remaining`}
          </p>
      
          {week.expenses.map((item) => (
            <div className="history-expense" key={item.id}>
              <span>{item.title} ({item.category})</span>
              <strong>₹{Number(item.amount).toFixed(2)}</strong>
            </div>
          ))}
        </details>
      </div>
    ))
  )}
</div>

      <div className="expense-list">
        {loading ? (
          <p>Loading expenses...</p>
        ) : weeklyExpenses.length === 0 ? (
          <p className="empty-message">
            No expenses recorded yet. Start tracking your spending!
          </p>
        ) : (
          weeklyExpenses.map((item) => (
            <div className="expense-item" key={item.id}>
              <div>
                <strong>{item.title}</strong>
                <p>{item.category}</p>
              </div>

              <span>₹{Number(item.amount).toFixed(2)}</span>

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