import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import authrouter from './routes/authrouts.js';
import subscriptionRoutes from './routes/subscriptionRoutes.js';
import connectDB from './config/db.js';


dotenv.config();
connectDB();

const app=express();
const allowedOrigins = process.env.NODE_ENV === 'production' 
    ? [process.env.FRONTEND_URL] 
    : ['http://localhost:5173'];
app.use(cors({
    origin: function (origin, callback) {
        if (!origin) return callback(null, true);
        
        if (allowedOrigins.includes(origin)) {
            callback(null, true);
        } else {
            callback(new Error('Not allowed by CORS'));
        }
    },
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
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