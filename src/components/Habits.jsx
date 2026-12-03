import { useState, useEffect } from "react";
import { apiRequest } from "../services/api";

function Habits() {
  const [habit, setHabit] = useState("");
  const [habits, setHabits] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const defaultHabits = [
    "Drink enough water",
    "Read for 20 minutes",
    "Exercise",
  ];

  useEffect(() => {
    async function fetchHabits() {
      try {
        let data = await apiRequest("/data/habits");

        if (data.length === 0) {
          const createdHabits = [];

          for (const name of defaultHabits) {
            const newHabit = await apiRequest("/data/habits", {
              method: "POST",
              body: JSON.stringify({ name }),
            });

            createdHabits.push(newHabit);
          }

          data = createdHabits;
        }

        setHabits(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchHabits();
  }, []);

  async function addHabit() {
    if (habit.trim() === "") return;

    try {
      const newHabit = await apiRequest("/data/habits", {
        method: "POST",
        body: JSON.stringify({ name: habit }),
      });

      setHabits((prev) => [...prev, newHabit]);
      setHabit("");
      setError("");
    } catch (err) {
      setError(err.message);
    }
  }

  async function toggleHabit(id, completed) {
    try {
      const updatedHabit = await apiRequest(`/data/habits/${id}`, {
        method: "PUT",
        body: JSON.stringify({ completed: !completed }),
      });

      setHabits((prev) =>
        prev.map((item) => (item.id === id ? updatedHabit : item))
      );
    } catch (err) {
      setError(err.message);
    }
  }

  async function deleteHabit(id) {
    try {
      await apiRequest(`/data/habits/${id}`, {
        method: "DELETE",
      });

      setHabits((prev) => prev.filter((item) => item.id !== id));
    } catch (err) {
      setError(err.message);
    }
  }

  const completedHabits = habits.filter(
    (item) => item.completed
  ).length;

  const progress =
    habits.length === 0
      ? 0
      : Math.round((completedHabits / habits.length) * 100);

  return (
    <div className="habits-section" id="habits">
      <h2>My Habits</h2>
      <p>Small steps make a big difference.</p>

      <div className="habit-input">
        <input
          type="text"
          placeholder="Add a new habit..."
          value={habit}
          onChange={(e) => setHabit(e.target.value)}
        />

        <button onClick={addHabit}>Add Habit</button>
      </div>

      {error && <p className="auth-message">{error}</p>}

      <div className="habit-list">
        {loading ? (
          <p>Loading habits...</p>
        ) : habits.length === 0 ? (
          <p className="empty-message">
            No habits added yet. Start building a good habit!
          </p>
        ) : (
          habits.map((item) => (
            <div className="habit-item" key={item.id}>
              <label>
                <input
                  type="checkbox"
                  checked={item.completed}
                  onChange={() =>
                    toggleHabit(item.id, item.completed)
                  }
                />

                <span className={item.completed ? "completed" : ""}>
                  {item.name}
                </span>
              </label>

              <button onClick={() => deleteHabit(item.id)}>
                Delete
              </button>
            </div>
          ))
        )}
      </div>

      <div className="habit-progress">
        <p>Today's Progress: {progress}%</p>

        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{ width: `${progress}%` }}
          ></div>
        </div>

        <p>
          {completedHabits} out of {habits.length} habits completed
        </p>
      </div>
    </div>
  );
}

export default Habits;