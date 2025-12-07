import express from 'express';
import User from '../models/User.js';
import jwt from 'jsonwebtoken';
const router = express.Router();
const generateToken = id => jwt.sign({id}, process.env.JWT_SECRET, {expiresIn:'30d'});
router.post('/register', async (req,res)=>{
  const {name,email,password,role} = req.body;
  const exists = await User.findOne({email});
  if(exists) return res.status(400).json({message:'User exists'});
  const user = await User.create({name,email,password,role});
  res.json({_id:user._id, name:user.name, email:user.email, role:user.role, token:generateToken(user._id)});
});
router.post('/login', async (req,res)=>{
  const {email,password} = req.body;
  const user = await User.findOne({email});
  if(!user) return res.status(400).json({message:'Invalid credentials'});
  const match = await user.matchPassword(password);
  if(!match) return res.status(400).json({message:'Invalid credentials'});
  res.json({_id:user._id, name:user.name, email:user.email, role:user.role, token:generateToken(user._id)});
});
export default router;
