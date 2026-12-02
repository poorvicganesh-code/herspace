import { useState, useEffect } from "react";

function getGreeting() {
  const hour = new Date().getHours();

  if (hour < 12) return "Good morning!";
  if (hour < 17) return "Good afternoon!";
  return "Good evening!";
}

function Dashboard() {
  const today = new Date().toDateString();

  const [tasks, setTasks] = useState([]);
  const [habits, setHabits] = useState([]);

  useEffect(() => {
    function updateDashboard() {
      setTasks(JSON.parse(localStorage.getItem("tasks")) || []);
      setHabits(JSON.parse(localStorage.getItem("habits")) || []);
    }

    updateDashboard();

    window.addEventListener("storage", updateDashboard);
    window.addEventListener("localStorageUpdated", updateDashboard);

    return () => {
      window.removeEventListener("storage", updateDashboard);
      window.removeEventListener("localStorageUpdated", updateDashboard);
    };
  }, []);

  const completedTasks = tasks.filter(
    (task) => task.completed
  ).length;

  return (
    <div className="dashboard" id="dashboard">
      <div className="dashboard-header">
        <div>
          <h1>{getGreeting()}</h1>
          <p>Here's your personal overview.</p>
        </div>

        <span>{today}</span>
      </div>

      <div className="dashboard-cards">
        <div className="card">
          <h3>My Tasks</h3>
          <h2>{tasks.length}</h2>
          <p>Total tasks</p>
        </div>

        <div className="card">
          <h3>Completed</h3>
          <h2>{completedTasks}</h2>
          <p>Tasks completed</p>
        </div>

        <div className="card">
          <h3>My Habits</h3>
          <h2>{habits.length}</h2>
          <p>Habits tracked</p>
        </div>
      </div>

      <div className="overview">
  <h3>Today's Focus</h3>
  <p>Make today count. One step at a time.</p>

  <div className="focus-message">
    <h4>A gentle reminder</h4>
    <p>
      You don't have to do everything today.
      Just focus on what matters most.
    </p>
  </div>

  <div className="daily-thought">
    <h4>A Thought for Today</h4>
    <p>
      "A peaceful mind creates a beautiful life."
    </p>
  </div>
</div>
    </div>
  );
}

export default Dashboard;