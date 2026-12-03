import { useState, useEffect } from "react";
import { apiRequest } from "../services/api";

function Tasks() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchTasks() {
      try {
        const data = await apiRequest("/data/tasks");
        setTasks(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchTasks();
  }, []);

  async function addTask() {
    if (task.trim() === "") return;

    try {
      const newTask = await apiRequest("/data/tasks", {
        method: "POST",
        body: JSON.stringify({ title: task }),
      });

      setTasks((prev) => [...prev, newTask]);
      setTask("");
      setError("");
    } catch (err) {
      setError(err.message);
    }
  }

  async function toggleTask(id, completed) {
    try {
      const updatedTask = await apiRequest(`/data/tasks/${id}`, {
        method: "PUT",
        body: JSON.stringify({ completed: !completed }),
      });

      setTasks((prev) =>
        prev.map((item) => (item.id === id ? updatedTask : item))
      );
    } catch (err) {
      setError(err.message);
    }
  }

  async function deleteTask(id) {
    try {
      await apiRequest(`/data/tasks/${id}`, {
        method: "DELETE",
      });

      setTasks((prev) => prev.filter((item) => item.id !== id));
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="tasks-section" id="tasks">
      <h2>My Tasks</h2>
      <p>Keep track of what needs to be done.</p>

      <div className="task-input">
        <input
          type="text"
          placeholder="Enter a new task..."
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />

        <button onClick={addTask}>Add Task</button>
      </div>

      {error && <p className="auth-message">{error}</p>}

      <div className="task-list">
        {loading ? (
          <p>Loading tasks...</p>
        ) : tasks.length === 0 ? (
          <p className="empty-message">
            No tasks yet. Add your first task!
          </p>
        ) : (
          tasks.map((item) => (
            <div className="task-item" key={item.id}>
              <label>
                <input
                  type="checkbox"
                  checked={item.completed}
                  onChange={() => toggleTask(item.id, item.completed)}
                />

                <span className={item.completed ? "completed" : ""}>
                  {item.title}
                </span>
              </label>

              <button onClick={() => deleteTask(item.id)}>Delete</button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Tasks;