import { useState , useContext } from "react";
import { useNavigate , Link} from "react-router-dom";
import AuthContext from "../Context/AuthContext.jsx";
import InputField from "../components/InputField";


const Login = () => {
    const[formData, setFormData]=useState({email:'', password:''});
    const[error, setError]=useState('');
    const {login}=useContext(AuthContext);
    const navigate=useNavigate();

    const handelchange=(e)=>{
        setFormData({...formData,[e.target.name]:e.target.value});
    }
    const handelSubmit=async(e)=>{
        e.preventDefault();
        setError('');
        try{
            await login(formData.email, formData.password);
            navigate('/dashboard', { replace: true });
        }catch(err){
            setError(err.response.data.message || 'Login failed');
        }
    }
  return (
    <div className="max-w-md mx-auto mt-20 bg-white border-2 border-black p-8 rounded-xl shadow-lg">
      <h2 className="text-3xl font-bold text-center mb-8">Login</h2>
      {error && <p className="text-red-500 text-center mb-4">{error}</p>}
      <form onSubmit={handelSubmit}>
        <InputField label="Email" type="email" name="email" value={formData.email} onChange={handelchange} />
        <InputField label="Password" type="password" name="password" value={formData.password} onChange={handelchange} />
        <button type="submit" className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 font-semibold">
          Login
        </button>
      </form>
      <p className="text-center mt-6">
        Don't have an account? <Link to="/signup" className="text-blue-600 font-bold">Sign Up</Link>
      </p>
    </div>
  )
}

export default Login