import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-cyan-700 text-white px-6 py-4 flex justify-between items-center shadow-md">
     
      <Link
        to="/"
        className="font-bold text-2xl tracking-wide hover:text-cyan-500 transition-colors"
      >
        Task App
      </Link>

    
      <div className="flex items-center gap-6">
        <Link
          to="/tasks"
          className="font-semibold text-lg px-4 py-2 rounded hover:bg-cyan-600 transition-colors"
        >
          All Tasks
        </Link>
      </div>
    </nav>
  );
}
