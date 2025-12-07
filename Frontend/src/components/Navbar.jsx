import { useContext } from "react";
import AuthContext from "../Context/AuthContext.jsx";
import { Link, useNavigate } from "react-router-dom";
const Navbar = () => {
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };
  return (
    <nav className="bg-blue-600 text-white p-4 shadow-lg">
      <div className="max-w-6xl mx-auto flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold">Home</Link>
        <div className="space-x-6">
          {!user ? (
            <>
              <Link to="/login" className="hover:underline">Login</Link>
              <Link to="/signup" className="hover:underline">Sign Up</Link>
            </>
          ) : (
            <>
            
              <Link to="/dashboard" className="hover:underline">Dashboard</Link>
              <Link to="/subscribe" className="hover:underline">Subscribe</Link>
              <span>Hello, {user.name}</span>
              <button onClick={handleLogout} className="bg-red-500 px-4 py-2 rounded hover:bg-red-600">
                Logout
              </button>
            </>
          )}
        </div>
      </div>
    </nav>
  )
}

export default Navbar