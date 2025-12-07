import { useContext , useEffect , useState } from "react";
import AuthContext from "../Context/AuthContext.jsx";
import API from "../Utils/axiosConfig.js";

const Dashboard = () => {
    const {user} = useContext(AuthContext);
    const [profile, setProfile] = useState(null);

    useEffect(() => {
        const fetchProfile=async()=>{
          try{
            const res=await API.get('/auth/profile');
            setProfile(res.data);
          }catch(err){
            console.error("Failed to fetch profile:", err);
          }
        };
        fetchProfile();
    }, []);
    if(!profile){
      return <div className="text-center mt-20 text-xl">Loading profile...</div>;
    }
    const formDate=(dateString)=>{
      return new Date(dateString).toLocaleDateString(undefined,{
      day:'2-digit', 
      month:'2-digit', 
      year:'numeric',
    });
  }
  const Daysleftrenew=()=>{
    if(!profile?.isSubscribed || !profile.subscriptionExpiryDate) return "N/A";
    const today=new Date();
    const expiryDate=new Date(profile.subscriptionExpiryDate);
    const timeDiff=expiryDate-today;
    const daysLeft=Math.ceil(timeDiff/(1000*60*60*24));
    return daysLeft>0 ? daysLeft : 0;
  }
  return (
    <>
    <div className="max-w-4xl mx-auto mt-20 p-10 bg-white rounded-xl shadow-xl">
      <h1 className="text-4xl font-bold text-center mb-10 text-blue-700">
        Welcome back, {user?.name}!
      </h1>
      <div className="bg-gray-100 p-8 rounded-lg">
        <h2 className="text-2xl font-semibold mb-4">Your Profile</h2>
        <p><strong>Name:</strong> {profile?.name}</p>
        <p><strong>Email:</strong> {profile?.email}</p>
      </div>
      <div className={`rounded-2xl shadow-xl p-8 text-white ${profile.isSubscribed ? 'bg-blue-500' : 'bg-gray-600'}`}>
        <h2 className="text-3xl font-bold mb-6 flex items-center gap-3">
            {profile.isSubscribed ? (
              <>
                Premium Member
              </>
            ) : (
              "Free Member"
            )}
          </h2>
          {profile.isSubscribed ? (
            <div className="space-y-4 text-lg">
              <p className="text-5xl font-bold">{Daysleftrenew()}</p>
              <p className="text-xl">days remaining</p>
              <div>
                <p><strong>Activated:</strong> {formDate(profile.subscriptionStartDate)}</p>
                <p><strong>Expires:</strong> {formDate(profile.subscriptionExpiryDate)}</p>
                <div className="mt-6 bg-white/20 rounded-lg p-4 text-center font-bold">
                Thank you for being Premium!
              </div>
              </div>
            </div>
            
          ) : (
            <div className="text-center py-8">
              <p className="text-2xl mb-6">Upgrade to Premium</p>
              <a
                href="/subscribe"
                className="inline-block bg-yellow-400 text-black px-8 py-4 rounded-full text-xl font-bold hover:bg-yellow-300 transition"
              >
                Unlock Premium Now
              </a>
            </div>
          )}

      </div>
      
      <p className="text-center mt-10 text-gray-600">
        Authentication system is working perfectly!
      </p>
    </div>
    </>
  )
}

export default Dashboard