import express from 'express';
import Review from '../models/Review.js';
import { protect } from '../middleware/auth.js';
const router = express.Router();
router.post('/', protect, async (req,res)=>{ const r = await Review.create({...req.body, userId:req.user._id}); res.json(r); });
router.get('/tech/:techId', async (req,res)=>{ const rs = await Review.find({technicianId:req.params.techId}).populate('userId'); res.json(rs); });
export default router;
