import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import authrouter from './routes/authrouts.js';
import subscriptionRoutes from './routes/subscriptionRoutes.js';
import connectDB from './config/db.js';


dotenv.config();
connectDB();

const app=express();
app.use(cors({
    origin:['http://localhost:5173','https://autozdebug-assesment.netlify.app','https://autoz-debug-asesment.vercel.app'],
    credentials:true,
    methods:['GET','POST','PUT','DELETE'],
  allowedHeaders:['Content-Type','Authorization'],
}));
app.options('*', cors());
app.use(express.json());

app.use('/api/auth',authrouter);
app.use('/api/subscription', subscriptionRoutes);
app.get('/',(req,res)=>{
    res.send('Auth is done');
});

const PORT=process.env.PORT||5000;
app.listen(PORT,()=>console.log(`Server is running on port ${PORT}`));