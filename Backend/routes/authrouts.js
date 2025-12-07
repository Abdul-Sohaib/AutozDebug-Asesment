import express from 'express';
import { signup , userLogin , getUserProfile } from '../controllers/authController.js';
import middlewareAuthCheck  from '../middleware/authMiddleware.js';

const authrouter=express.Router();

authrouter.post('/signup',signup);
authrouter.post('/login',userLogin);
authrouter.get('/profile',middlewareAuthCheck,getUserProfile);

export default authrouter;