import jwt from 'jsonwebtoken';
import user from '../models/user.js';

const middlewareAuthCheck=async(req,res,next)=>{
    let token;
    if(req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        try{
            token=req.headers.authorization.split(' ')[1];
            const decode=jwt.verify(token,process.env.JWT_SECRET);
            req.user=await user.findById(decode.id).select('-password');
            next();
        }
        catch(err){
            return res.status(401).json({message:"Not authorized,token failed to match"});
        }
}
else{
    return res.status(401).json({message:"This is not a proper authorized token"});
}
}
export default middlewareAuthCheck;