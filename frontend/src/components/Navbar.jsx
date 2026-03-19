import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const { auth, logout } = useAuth();

  return (
    <nav className="bg-blue-700 text-white p-4 flex justify-between">
      <h1 className="font-bold">Dentist Booking</h1>

      <div className="flex gap-4 items-center">
        {auth.role === "user" && <Link to="/">Home</Link>}
        {auth.role === "admin" && <Link to="/admin">Dashboard</Link>}
        {!auth.token && <Link to="/login">Login</Link>}
        {!auth.token && <Link to="/register">Register</Link>}
        {auth.token && (
          <button onClick={logout} className="bg-red-500 px-3 py-1 rounded">
            Logout
          </button>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
