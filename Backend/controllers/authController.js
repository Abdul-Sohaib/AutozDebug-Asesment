import user from "../models/user.js";
import generateToken from "../utils/generateToken.js";
import bcrypt from "bcryptjs";

//regustration of the new user logic
const signup=async(req,res)=>{
    const {name,email,password}=req.body;
    if(!name||!email||!password){
        return res.status(400).json({message:"Please fill all the fields to signup"});
    }
    const existingUser=await user.findOne({email});
    if(existingUser){
        return res.status(400).json({message:"User already exists with this email"});
    }
    const salt=await bcrypt.genSalt(10);
    const passwordhashed=await bcrypt.hash(password,salt);
    const newUser=await user.create({name,email,password:passwordhashed,});
    if(newUser){
        res.status(201).json({
            _id:newUser._id,
            name:newUser.name,
            email:newUser.email,
            isSubscribed:newUser.isSubscribed || false,
            subscriptionStartDate:newUser.subscriptionStartDate || null,
            subscriptionExpiryDate:newUser.subscriptionExpiryDate || null,
            token:generateToken(newUser._id),
        });
    }
    else{
        res.status(400).json({message:"Invalid user data"});
    }
};

//login logic for existing user
const userLogin=async(req,res)=>{
    const {email,password}=req.body;
    if(!email||!password){
        return res.status(400).json({message:"Please fill all the fields to login"});
    }
    const existingUser=await user.findOne({email});
    if(existingUser&&(await bcrypt.compare(password,existingUser.password))){
        res.status(200).json({message:"User logged in successfully",
        _id:existingUser._id,
        name:existingUser.name,
        email:existingUser.email,
        isSubscribed:existingUser.isSubscribed || false,
        subscriptionStartDate:existingUser.subscriptionStartDate || null,
        subscriptionExpiryDate:existingUser.subscriptionExpiryDate || null,
        token:generateToken(existingUser._id),
        });
    }
    else{
        res.status(401).json({message:"Invalid email or password! please check carefully"});
    }
};

//get user profile logic

const getUserProfile=async(req,res)=>{
    const existingUser=await user.findById(req.user._id);
    if(existingUser){
        res.status(200).json({
            _id:existingUser._id,
            name:existingUser.name,
            email:existingUser.email,
            isSubscribed:existingUser.isSubscribed || false,
            subscriptionStartDate:existingUser.subscriptionStartDate || null,
            subscriptionExpiryDate:existingUser.subscriptionExpiryDate || null,
        });
    }
    else{
        res.status(404).json({message:"User not found"});
    }
};
export { signup , userLogin , getUserProfile };