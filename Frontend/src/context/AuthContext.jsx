import { createContext , useState , useEffect } from "react"
import axios from "axios"
import API from '../Utils/axiosConfig';
const AuthContext = createContext();
export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    useEffect(()=>{
        const checkAuth = async () => {
        const token=localStorage.getItem("token");
        if(token){
            axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
            try{
            const res=await API.get("/auth/profile");
            const userData = {
            _id: res.data._id,
        name: res.data.name,
        email: res.data.email,
        isSubscribed:res.data.isSubscribed || false,
        subscriptionStartDate:res.data.subscriptionStartDate,
        subscriptionExpiryDate:res.data.subscriptionExpiryDate
    };
    setUser(userData);
    localStorage.setItem("user", JSON.stringify(userData));
            }catch{
            localStorage.removeItem("token");
            localStorage.removeItem("user");
            delete axios.defaults.headers.common['Authorization'];
            setUser(null);
            }
        }
        setLoading(false);
    };
    checkAuth();
    }, []);
    const login=async(email, password)=>{
        const res=await API.post("/auth/login", {email, password});
        localStorage.setItem("token", res.data.token);
        axios.defaults.headers.common['Authorization'] = `Bearer ${res.data.token}`;
         const userData = {
      _id: res.data._id,
      name: res.data.name,
      email: res.data.email,
    isSubscribed:res.data.isSubscribed || false,
    subscriptionStartDate:res.data.subscriptionStartDate,
    subscriptionExpiryDate:res.data.subscriptionExpiryDate
    };
    localStorage.setItem("token", res.data.token);
    localStorage.setItem("user", JSON.stringify(userData));
    setUser(userData);
    return res.data;
    };
    const signup=async(name, email, password)=>{
        const res=await API.post("/auth/signup", {name, email, password});
        localStorage.setItem("token", res.data.token);
        axios.defaults.headers.common['Authorization'] = `Bearer ${res.data.token}`;
         const userData = {
      _id: res.data._id,
      name: res.data.name,
      email: res.data.email,
      isSubscribed:res.data.isSubscribed || false,
    subscriptionStartDate:res.data.subscriptionStartDate,
    subscriptionExpiryDate:res.data.subscriptionExpiryDate
    };
    localStorage.setItem("token", res.data.token);
    localStorage.setItem("user", JSON.stringify(userData));
    setUser(userData);
    return res.data;
    };
    const logout=()=>{
        localStorage.removeItem("token");
        delete axios.defaults.headers.common['Authorization'];
        setUser(null);
    };
  return (
    <AuthContext.Provider value={{user, login, signup, logout, loading}}>
        {children}
    </AuthContext.Provider>
  )
}

export default AuthContext