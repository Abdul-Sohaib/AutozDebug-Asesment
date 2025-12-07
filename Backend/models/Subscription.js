import mongoose from 'mongoose';

const SubscriptionSchema=new mongoose.Schema({
    user:{type:mongoose.Schema.Types.ObjectId,ref:'User',required:true},
    razorpayorderid:{type:String,required:true,unique:true},
    razorpaypaymentid:{type:String},
    razorpaysignature:{type:String},
    amount:{type:Number, required:true},
    packages:{type:String},
    status:{type:String,enum:['PENDING','ACTIVE','CANCELLED']},
},
{timestamps:true}
);
export default mongoose.model('Subscription',SubscriptionSchema);
