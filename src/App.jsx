import { Routes, Route } from "react-router-dom";
import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import AllTasks from "./pages/AllTasks";
import TaskDetails from "./pages/TaskDetails";
import TaskEditPage from "./pages/TaskEditPage"; 
export default function App() {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    const storedTasks = JSON.parse(localStorage.getItem("tasks")) || [];
    setTasks(storedTasks);
  }, []);

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  return (
    <div className="min-h-screen bg-[#fdf3e6]">
      <Navbar />
      <Routes>
        <Route path="/" element={<Home tasks={tasks} setTasks={setTasks} />} />
        <Route
          path="/tasks"
          element={<AllTasks tasks={tasks} setTasks={setTasks} />}
        />
        <Route
          path="/tasks/:id"
          element={<TaskDetails tasks={tasks} setTasks={setTasks} />}
        />
        
        <Route
          path="/tasks/:id/edit"
          element={<TaskEditPage tasks={tasks} setTasks={setTasks} />}
        />
      </Routes>
    </div>
  );
}
