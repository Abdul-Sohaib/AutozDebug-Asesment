import {BrowserRouter as Router, Routes, Route, Navigate} from 'react-router-dom'
import { useContext } from 'react';
import AuthContext from './Context/AuthContext.jsx';
import Navbar from './components/Navbar';
import Login from './Pages/Login';
import Signup from './Pages/Signup';
import Dashboard from './Pages/Dashboard';
import ProtectedRoute from './components/ProtectedRoute';
import { AuthProvider } from './Context/AuthContext';
import Subscription from './Pages/Subscriptionpage';
import './App.css'
function Home(){
  const  {user}=useContext(AuthContext);
  return user ? <Navigate to="/dashboard" replace /> : <Navigate to="/login" replace />;
}
function App() {
  return (
    <>
    <AuthProvider>
      <Router>
        <div className="min-h-screen bg-gray-50">
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route
  path="/subscribe"
  element={
    <ProtectedRoute>
      <Subscription />
    </ProtectedRoute>
  }
/>
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  <Dashboard />
                </ProtectedRoute>
              }
            />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
 
    </>
  )
}

export default App
