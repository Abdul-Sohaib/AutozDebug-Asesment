import { useState, useContext } from "react";
import AuthContext from "../Context/AuthContext";
import Api from "../Utils/axiosConfig";

const Subscriptionpage=()=>{
    const { user,setUser }=useContext(AuthContext);
    const[loading, setLoading]=useState(false);

    const loadRazorpay=()=>{
        return new Promise((resolve)=>{
            const script=document.createElement("script");
            script.src="https://checkout.razorpay.com/v1/checkout.js";
            script.onload=()=>resolve(true);
            script.onerror=()=>resolve(false);
            document.body.appendChild(script);
        });
    };
    const handlePayment=async()=>{
        if(user?.isSubscribed){
            alert("You are the premium member");
            return;
        }
        setLoading(true);
        const res=await loadRazorpay();
        if(!res){
            alert("Razorpay SDK failed to load. Are you online?");
            setLoading(false);
            return;
        }
        let orderData;
        try{
            const response=await Api.post('/subscription/create-order',{
                amount:499*100,
            });
            orderData=response.data;
            console.log('Order created:', orderData);
        }
        catch(error){
            console.log(error);
            setLoading(false);
            return;
        }
        const options={
            key:import.meta.env.VITE_RAZORPAY_KEY_ID,
            amount:orderData.amount,
            currency:orderData.currency,
            name:"Go-Premium",
            description:"unlock all features",
            order_id:orderData.id,
            handler:async function(response){
              const verifyres=await Api.post('/subscription/verify-payment',{
                razorpay_order_id:response.razorpay_order_id,
                razorpay_payment_id:response.razorpay_payment_id,
                razorpay_signature:response.razorpay_signature,
              });
              if(verifyres.data.success){
                alert("You are now a premium member. Enjoy all the features!");
                if(setUser&& verifyres.data.user){
                    setUser(verifyres.data.user);
                }
                window.location.href="/dashboard";
              }
        },
        prefill:{
            name:user.name,
            email:user.email,
        },
        theme:{
            color:"#3399cc",
        },
    };
    const razorpaywindow=new window.Razorpay(options);
    razorpaywindow.open();
    setLoading(false);

}    
  return (
    <div className="max-w-2xl mx-auto mt-20 p-10 bg-white rounded-2xl shadow-2xl text-center">
      <h1 className="text-4xl font-bold mb-8 text-gray-800">Go Premium</h1>

      {user?.isSubscribed ? (
        <div className="text-2xl text-green-600 font-bold">
          You are already a Premium Member!
        </div>
      ) : (
        <>
          <div className="bg-gradient-to-r from-purple-500 to-pink-500 text-white p-8 rounded-xl mb-8">
            <h2 className="text-3xl font-bold">Premium Plan</h2>
            <p className="text-6xl font-bold my-4">₹499</p>
            <p className="text-xl">One-time payment • Lifetime Access</p>
          </div>

          <ul className="text-left text-gray-700 mb-8 space-y-3">
            <li>Exclusive Dashboard</li>
            <li>Premium Badge</li>
            <li>No Ads</li>
            <li>Priority Support</li>
          </ul>

          <button
            onClick={handlePayment}
            disabled={loading}
            className="w-full bg-gradient-to-r from-green-500 to-teal-600 text-white py-4 text-xl font-bold rounded-lg hover:from-green-600 hover:to-teal-700 disabled:opacity-50"
          >
            {loading ? 'Processing...' : 'Buy Premium Now'}
          </button>
        </>
      )}
    </div>
  )
}

export default Subscriptionpage