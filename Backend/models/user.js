import mongoose from "mongoose";

const userSchema=new mongoose.Schema({
    name:{type:String,required:true},
    email:{type:String,required:true},
    password:{type:String,required:true},
    isSubscribed:{type:Boolean,default:false},
    subscriptionStartDate:{type:Date},
    subscriptionExpiryDate:{type:Date},
},
 {timestamps:true}
);
export default mongoose.model("User",userSchema);

