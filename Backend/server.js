import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import authrouter from './routes/authrouts.js';
import subscriptionRoutes from './routes/subscriptionRoutes.js';
import connectDB from './config/db.js';

dotenv.config();
connectDB();

const app = express();

// More permissive CORS for Vercel serverless
const allowedOrigins = [
    'http://localhost:5173',
    'http://localhost:5174',
    'https://autozdebug-assesment.netlify.app',
    'https://autoz-debug-asesment.vercel.app',
    'https://autoz-debug-asesment-8kbml1p7z-abdul-sohaibs-projects.vercel.app', // Preview deployments
];

app.use(cors({
    origin: function (origin, callback) {
        // Allow requests with no origin (mobile apps, Postman, server-to-server)
        if (!origin) {
            return callback(null, true);
        }
        
        // Check if origin is in allowed list or is a Vercel preview URL
        if (allowedOrigins.includes(origin) || origin.includes('vercel.app')) {
            return callback(null, true);
        }
        
        console.log('Blocked origin:', origin);
        return callback(new Error('Not allowed by CORS'));
    },
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
}));

app.use(express.json());

// Routes
app.use('/api/auth', authrouter);
app.use('/api/subscription', subscriptionRoutes);

app.get('/', (req, res) => {
    res.json({ message: 'Auth API is running', status: 'ok' });
});

app.get('/api', (req, res) => {
    res.json({ message: 'API is working', status: 'ok' });
});

// Error handling middleware
app.use((err, req, res, next) => {
    console.error('Error:', err.message);
    res.status(500).json({ 
        message: 'Internal server error',
        error: process.env.NODE_ENV === 'development' ? err.message : undefined
    });
});

// For local development
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

// Export for Vercel
export default app;