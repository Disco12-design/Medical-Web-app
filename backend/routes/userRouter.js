import express from "express"; // Corrected import statement
import { registerUser,loginUser, getProfile, updateProfile, bookAppointment,listAppointment,deleteAppointment } from "../controllers/userController.js"; // Ensure this path is correct
import authUser from "../middlewares/authUser.js";

const userRouter = express.Router();

userRouter.post("/register", registerUser); // Route to register a user
userRouter.post("/login", loginUser); // Route to login a user
userRouter.get("/get-profile",authUser, getProfile)
userRouter.put("/update-profile",authUser,updateProfile)
userRouter.post("/book-appointment",authUser,bookAppointment)
userRouter.get("/appointments",authUser, listAppointment)
userRouter.delete("/appointment/:id",authUser, deleteAppointment)



export default userRouter;
