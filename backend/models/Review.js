import mongoose from 'mongoose';
const reviewSchema = new mongoose.Schema({
  bookingId:{type:mongoose.Schema.Types.ObjectId, ref:'Booking'},
  technicianId:{type:mongoose.Schema.Types.ObjectId, ref:'Technician'},
  userId:{type:mongoose.Schema.Types.ObjectId, ref:'User'},
  rating:{type:Number, min:1, max:5}, comment:String
}, {timestamps:true});
export default mongoose.model('Review', reviewSchema);
