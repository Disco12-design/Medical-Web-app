import mongoose from "mongoose";

const doctorSchema = new mongoose.Schema({
    name: {type:String, required:true},
    email: {type:String, required:true,unique:true},
    image: {type:String},
    specialty: {type:String},
    experience: {type:String},
    degree: {type:String},
    about: {type:String},
    available: {type:Boolean, default:true},
    fees: {type:String},
    password: {type:String},
    address: {
        city: {
          type: String,
          trim: true,
        },
        province: {
          type: String,
          trim: true,
        },
        postalCode: {
          type: String,
          trim: true,
        },
        country: {
          type: String,
          trim: true,
          default: 'South Africa',
        }
      },
    date: {type:String},
    slots_booked:{type:Object,default:{}}

},{minimize:false})

const Doctor = mongoose.models.doctor || mongoose.model('Doctor',doctorSchema)

export default Doctor