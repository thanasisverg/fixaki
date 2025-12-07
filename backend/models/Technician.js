import mongoose from 'mongoose';
const technicianSchema = new mongoose.Schema({
  userId:{type:mongoose.Schema.Types.ObjectId, ref:'User', required:true},
  specialty:String, description:String, experience:Number, priceRange:String, photo:String, approved:{type:Boolean, default:false}
}, {timestamps:true});
technicianSchema.index({description:'text', specialty:'text'});
export default mongoose.model('Technician', technicianSchema);
