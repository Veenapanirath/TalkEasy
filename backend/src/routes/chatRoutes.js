import express from 'express';
import { protectRoute } from '../middleware/authmiddleaware.js';
import { streamToken } from '../controllers/chatcontroller.js';
const router = express.Router();
router.get('/token',protectRoute,streamToken)
export default router;