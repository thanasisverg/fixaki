import express from 'express';
import Technician from '../models/Technician.js';
import { protect, adminOnly } from '../middleware/auth.js';
const router = express.Router();
router.post('/', protect, async (req,res)=>{ // technician creates profile (user must be technician role)
  const tech = await Technician.create(req.body);
  res.json(tech);
});
router.get('/', async (req,res)=>{ const techs = await Technician.find().populate('userId'); res.json(techs); });
router.get('/:id', async (req,res)=>{ const tech = await Technician.findById(req.params.id).populate('userId'); res.json(tech); });
router.put('/:id/approve', protect, adminOnly, async (req,res)=>{ const t = await Technician.findByIdAndUpdate(req.params.id, {approved:true}, {new:true}); res.json(t); });
export default router;
