import express from 'express';
import { userorders, verifyPayment } from '../controllers/subscriptionController.js';
import  middlewareAuthCheck  from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/create-order', middlewareAuthCheck, userorders);
router.post('/verify-payment', middlewareAuthCheck, verifyPayment);

export default router;