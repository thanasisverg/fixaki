import mongoose from 'mongoose';
const bookingSchema = new mongoose.Schema({
  userId:{type:mongoose.Schema.Types.ObjectId, ref:'User'},
  technicianId:{type:mongoose.Schema.Types.ObjectId, ref:'Technician'},
  date:String, time:String, status:{type:String, enum:['pending','accepted','finished'], default:'pending'},
  paid:{type:Boolean, default:false}
}, {timestamps:true});
export default mongoose.model('Booking', bookingSchema);
