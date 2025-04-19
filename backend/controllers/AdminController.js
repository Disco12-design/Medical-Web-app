import bcrypt from "bcrypt";
import Doctor from "../models/doctor.js";
import appointmentModel from "../models/appointmentModel.js";
import UserModel from "../models/userModel.js";

// Controller for adding a doctor
const addDoctor = async (req, res) => {
  try {
    // Destructure input fields from request body
    const { name, email, password, specialty, degree, experience, about, fees, address, image } = req.body;

    // Validate the image size (optional, if needed)
    const imageSizeLimit = 4 * 1024 * 1024; // 4MB limit
    if (image && Buffer.from(image, "base64").length > imageSizeLimit) {
      return res.status(400).json({ message: "Image size exceeds the 4MB limit" });
    }

    // Check if the doctor already exists in the database
    const existingDoctor = await Doctor.findOne({ email });
    if (existingDoctor) {
      return res.status(400).json({ message: "Doctor already exists" });
    }

    // Hash the password using bcrypt
    const saltRounds = 10; // You can adjust the cost factor if needed
    const hashedPassword = await bcrypt.hash(password, saltRounds);

    // Create a new doctor entry
    const newDoctor = new Doctor({
      name,
      email,
      password: hashedPassword, // Save the hashed password
      specialty,
      degree,
      experience,
      about,
      fees,
      address,
      image, // Save the Base64 image string directly
    });

    // Save the doctor to the database
    await newDoctor.save();

    // Respond with success
    return res.status(201).json({
      message: "Doctor added successfully",
      doctor: {
        id: newDoctor._id,
        name: newDoctor.name,
        email: newDoctor.email,
        specialty: newDoctor.specialty,
        degree: newDoctor.degree,
        experience: newDoctor.experience,
        about: newDoctor.about,
        fees: newDoctor.fees,
        address: newDoctor.address,
        image: newDoctor.image, // Include image in the response
      },
    });
  } catch (error) {
    console.error("Error occurred while adding doctor", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};


//api to get all doctors list from admin panel

const allDoctors = async (req,res) => {
try {
  const doctors = await Doctor.find({})
  
  res.json ({success:true,doctors})


} catch (error) {
  console.log(error)
  res.json({success:false,message:error.message})
}
}

// api to get all appointments 

const appointmentsAdmin = async (req, res) => {  // Fixed parameter order
  try {
    const appointments = await appointmentModel.find({});
    res.json({ success: true, appointments });
    
  } catch (error) {
    console.log(error);
    res.status(500).json({ success: false, message: error.message });
  }
}


// api to cancel appointment 

const appointmentCancel = async (req, res) => {
  const { id } = req.params;

  try {
    const deletedDoc = await appointmentModel.findByIdAndDelete(id);

    if (!deletedDoc) {
      return res.status(404).json({ message: "Appointment not found" });
    }

    res.json({ message: " Canceled successfully", deletedDoc });
  } catch (error) {
    console.error("Error deleting:", error);
    res.status(500).json({ message: "admin  error" });
  }
};


//Api to get dashboard data for admin panel

const adminDashboard = async (req,res) => {

  try {

    const docData = await Doctor.find({})
    const userData = await UserModel.find({})
    const appointment = await appointmentModel.find({})

    const dashData = {
      doctors: docData.length,
      appointments: appointment.length,
      patient: userData.length,
      latestAppointment: appointment.reverse().slice(0,5)
    }

    res.json({success:true,dashData})

    
  } catch (error) {
    console.log(error);
    res.json({success:false, message:error.message})
    
  }
}



export { addDoctor,allDoctors,appointmentsAdmin,appointmentCancel,adminDashboard};