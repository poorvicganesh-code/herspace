import { useState } from "react";

import Sidebar from "./components/Sidebar";
import Dashboard from "./components/Dashboard";
import Tasks from "./components/Tasks";
import Habits from "./components/Habits";
import Expenses from "./components/Expenses";
import Journal from "./components/Journal";
import Inspirations from "./components/Inspirations";
import Auth from "./auth/Auth";

import "./App.css";

function App() {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("user");
    return savedUser ? JSON.parse(savedUser) : null;
  });

  if (!user) {
    return <Auth onLogin={setUser} />;
  }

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