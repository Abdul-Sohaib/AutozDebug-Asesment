import {useContext} from "react";
import {Navigate} from "react-router-dom";
import AuthContext from "../Context/AuthContext.jsx";


const ProtectedRoute = ({ children }) => {
    const {user, loading} = useContext(AuthContext);
    if (loading) return <div className="text-center mt-20 text-xl">Loading...</div>;
    if (!user) {
        return <Navigate to="/login" replace />;
    }
    return children;
}

export default ProtectedRoute