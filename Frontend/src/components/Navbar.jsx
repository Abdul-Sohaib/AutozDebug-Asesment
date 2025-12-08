import { useContext, useEffect,useState } from "react";
import AuthContext from "../Context/AuthContext.jsx";
import { Link, useNavigate } from "react-router-dom";
const Navbar = () => {
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();
    const[isopen, setisopen]=useState(false);

    const handleLogout = () => {
        logout();
        navigate('/login');
    };
    useEffect(() => {
      
    }, []);
  return (
    <nav className="bg-blue-600 text-white p-4 shadow-lg  flex w-full items-center justify-between">
      <div className="w-full mx-auto flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold">Home</Link>
        <div className=" hidden md:flex space-x-6 md:items-center">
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
        <button
          onClick={()=>setisopen(!isopen)}
          className="md:hidden text-3xl focus:outline-none"
        >
          ☰
        </button>
       
      </div>
       {isopen && (
        <>
        <div className="md:hidden flex flex-col">
        <div className="md:hidden bg-blue-700 mt-3 p-4 space-y-4 text-center rounded-lg flex-col absolute right-4 top-16">
          {!user?(
            <>
              <Link to="/login"className="block hover:underline"onClick={()=>setisopen(false)}>Login</Link>
              <Link to="/signup" className="block hover:underline"onClick={()=>setisopen(false)}>Sign Up</Link>
            </>
          ):(
            <>
              <Link to="/dashboard" className="block hover:underline"onClick={()=>setisopen(false)}>Dashboard</Link>
              <Link to="/subscribe" className="block hover:underline" onClick={()=>setisopen(false)}>Subscribe</Link>
              <p>Hello, {user.name}</p>
              <button
                onClick={handleLogout}
                className="bg-red-500 w-full px-4 py-2 rounded hover:bg-red-600"
              >
                Logout
              </button>
            </>
          )}
        </div>
        </div>
        </>
      )}
    </nav>
  )
}

export default Navbar