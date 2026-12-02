import { useState, useEffect } from "react";

function Habits() {
  const [habit, setHabit] = useState("");

  const [habits, setHabits] = useState(() => {
    return JSON.parse(localStorage.getItem("habits")) || [
      { id: 1, name: "Drink enough water", completed: false },
      { id: 2, name: "Read for 20 minutes", completed: false },
      { id: 3, name: "Exercise", completed: false }
    ];
  });

  useEffect(() => {
    localStorage.setItem("habits", JSON.stringify(habits));
    window.dispatchEvent(new Event("localStorageUpdated"));
  }, [habits]);

  function addHabit() {
    if (habit.trim() === "") return;

    setHabits([
      ...habits,
      {
        id: Date.now(),
        name: habit,
        completed: false
      }
    ]);

    setHabit("");
  }

  function toggleHabit(id) {
    setHabits(
      habits.map((item) =>
        item.id === id
          ? { ...item, completed: !item.completed }
          : item
      )
    );
  }

  function deleteHabit(id) {
    setHabits(habits.filter((item) => item.id !== id));
  }

  const completedHabits = habits.filter(
    (item) => item.completed
  ).length;

  const progress = habits.length === 0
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

      <div className="habit-list">
        {habits.length === 0 ? (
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
                  onChange={() => toggleHabit(item.id)}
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

        <p>{completedHabits} out of {habits.length} habits completed</p>
      </div>
    </div>
  );
}

export default Habits;