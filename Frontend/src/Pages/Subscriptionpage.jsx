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
    <div className="max-w-xl flex justify-center items-center flex-col mx-auto mt-5 p-10 bg-white border-2 border-black rounded-2xl shadow-2xl text-center">
      <h1 className="text-2xl font-bold mb-8 text-black">Go Premium</h1>

      {user?.isSubscribed ? (
        <div className="text-xl text-green-600 font-bold">
          You are already a Premium Member!
        </div>
      ) : (
        <>
          <div className="bg-blue-600 text-white p-4 rounded-xl mb-8 w-full">
            <h2 className="text-1xl font-bold">Premium Plan</h2>
            <p className="text-3xl font-bold my-4">₹499</p>
            <p className="text-lg">One-time payment</p>
          </div>

          <ul className="text-left flex flex-col items-start w-full text-black mb-8 space-y-3">
            <li>Premium Dashboard</li>
            <li>Premium Badge</li>
            <li>No Ads</li>
          </ul>

          <button
            onClick={handlePayment}
            disabled={loading}
            className="w-full bg-blue-600 text-white py-4 px-3 text-lg font-bold rounded-lg hover:bg-blue-700 disabled:opacity-50"
          >
            {loading ? 'Processing...' : 'Buy Premium Now'}
          </button>
        </>
      )}
    </div>
  )
}

export default Subscriptionpage