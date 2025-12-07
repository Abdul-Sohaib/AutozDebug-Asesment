import crypto from 'crypto';
import User from '../models/user.js';
import Subscription from '../models/Subscription.js';
import razorpayInstance from '../config/razorpay.js';

const userorders=async(req,res)=>{
    try{
        const {amount}=req.body;
        const order=await razorpayInstance.orders.create({
            amount:amount,
            currency:'INR',
            receipt:`receipt_order_${Date.now()}`, 
        });

        await Subscription.create({
            user:req.user._id,
            razorpayorderid:order.id,
            amount:amount,
            status:'PENDING',
        });

        res.json({
            id:order.id,
            currency:order.currency,
            amount:order.amount,
        });
    }catch(error){
        res.status(500).json({message:'order could not be created',error:error.message});
    }
}
    const verifyPayment=async(req,res)=>{
    try{
        const {razorpay_order_id,razorpay_payment_id,razorpay_signature}=req.body;
        const sign=razorpay_order_id+"|"+razorpay_payment_id;
        const expectedsign=crypto.createHmac('sha256',process.env.RAZORPAY_KEY_SECRET)
        .update(sign.toString())
        .digest('hex');
        if(expectedsign===razorpay_signature){
            await Subscription.findOneAndUpdate(
                {razorpayorderid:razorpay_order_id},
                {
                    razorpaypaymentid:razorpay_payment_id,
                    razorpaysignature:razorpay_signature,
                    status:'ACTIVE',
                }
            );
            const startDate=new Date();
            const expiryDate=new Date();
            expiryDate.setDate(expiryDate.getDate()+30);
            const updatedUser = await User.findByIdAndUpdate(req.user._id,{
                isSubscribed:true,
                subscriptionStartDate:startDate,
                subscriptionExpiryDate:expiryDate,
            },{new:true});
            res.json({message:'Payment verified successfully',
            success:true,
                user: updatedUser
            });
        }
    }catch(error){
        res.status(500).json({message:'Payment verification failed',error:error.message});
    }
};
export {userorders,verifyPayment};