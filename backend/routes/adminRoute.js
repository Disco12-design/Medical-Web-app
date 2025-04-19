import express from 'express';
import { addDoctor,allDoctors, appointmentsAdmin,appointmentCancel,adminDashboard} from "../controllers/AdminController.js";
// import authAdmin from "../middlewares/authAdmin.js"
import { login, register} from "../controllers/authController.js";       
import { changeAvailability } from '../controllers/doctorControl.js';

const adminRouter = express.Router();


adminRouter.post('/add-doctor', addDoctor);
adminRouter.post('/login',login);
adminRouter.post('/register',register);
adminRouter.get('/all-doctors',/*authAdmin*/allDoctors);
adminRouter.post('/change-availability',changeAvailability);
adminRouter.get('/appointments',appointmentsAdmin)
adminRouter.delete('/cancel-appointment/:id',appointmentCancel)
adminRouter.get('/dashboard', adminDashboard)



export default adminRouter;