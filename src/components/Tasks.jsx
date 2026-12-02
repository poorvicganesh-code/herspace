import { useState, useEffect } from "react";

function Tasks() {
  const [task, setTask] = useState("");

  const [tasks, setTasks] = useState(() => {
    return JSON.parse(localStorage.getItem("tasks")) || [];
  });

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
    window.dispatchEvent(new Event("localStorageUpdated"));
  }, [tasks]);

  function addTask() {
    if (task.trim() === "") return;

    const newTask = {
      id: Date.now(),
      title: task,
      completed: false
    };

    setTasks([...tasks, newTask]);
    setTask("");
  }

  function toggleTask(id) {
    setTasks(
      tasks.map((item) =>
        item.id === id
          ? { ...item, completed: !item.completed }
          : item
      )
    );
  }

  function deleteTask(id) {
    setTasks(tasks.filter((item) => item.id !== id));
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
      <div className="task-list">
  {tasks.length === 0 ? (
    <p className="empty-message">No tasks yet. Add your first task!</p>
  ) : (
    tasks.map((item) => (
      <div className="task-item" key={item.id}>
        <label>
          <input
            type="checkbox"
            checked={item.completed}
            onChange={() => toggleTask(item.id)}
          />

          <span className={item.completed ? "completed" : ""}>
            {item.title}
          </span>
        </label>

        <button onClick={() => deleteTask(item.id)}>
          Delete
        </button>
      </div>
    ))
  )}
</div>
    </div>
  );
}
export default Tasks;