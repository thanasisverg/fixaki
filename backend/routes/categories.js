import express from 'express';
import Category from '../models/Category.js';
import { protect, adminOnly } from '../middleware/auth.js';
const router = express.Router();
router.post('/', protect, adminOnly, async (req,res)=>{ const c = await Category.create(req.body); res.json(c); });
router.get('/', async (req,res)=>{ const c = await Category.find(); res.json(c); });
export default router;
