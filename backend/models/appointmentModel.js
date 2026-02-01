import mongoose from "mongoose"

const appointmentSchema = new mongoose.Schema({
    userId: {type: mongoose.Types.ObjectId, ref: "User", required:true},
    docId: {type: mongoose.Types.ObjectId, ref: "Doctor", required:true},
    slotDate: {type:String, required:true},
    slotTime: {type:String, required:true},
    dayMonth: {type:String, required:true},
    userData: {type:Object, required:true},
    docData: {type:Object, required:true},
    fees: {type:String}, // made the change from amount to fee
    date: {type:String, required:true},
    cancelled:{type:Boolean, default:false},
    payment:{type:Boolean, default:false},
    isCompleted:{type:Boolean, default:false}
})

const appointmentModel = mongoose.models.appointment || mongoose.model('appointment', appointmentSchema)

export default  appointmentModel