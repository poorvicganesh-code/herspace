import Sidebar from "./components/Sidebar";
import Dashboard from "./components/Dashboard";
import Tasks from "./components/Tasks";
import Habits from "./components/Habits";
import Expenses from "./components/Expenses";
import Journal from "./components/Journal";
import Inspirations from "./components/Inspirations";
import "./App.css";

function App() {
  return (
    <div className="app">
      <Sidebar />

      <main className="main-content">
        <Dashboard />
        <Tasks />
        <Habits />
        <Expenses />
        <Journal />
        <Inspirations />
      </main>
    </div>
  );
}

export default App;