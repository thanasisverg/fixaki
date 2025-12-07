import express from 'express';
import Booking from '../models/Booking.js';
import { protect } from '../middleware/auth.js';
const router = express.Router();
router.post('/', protect, async (req,res)=>{ const b = await Booking.create(req.body); res.json(b); });
router.get('/user/:userId', protect, async (req,res)=>{ const bs = await Booking.find({userId:req.params.userId}).populate('technicianId'); res.json(bs); });
router.get('/', protect, async (req,res)=>{ const bs = await Booking.find().populate('userId technicianId'); res.json(bs); });
router.put('/:id', protect, async (req,res)=>{ const b = await Booking.findByIdAndUpdate(req.params.id, req.body, {new:true}); res.json(b); });
export default router;
