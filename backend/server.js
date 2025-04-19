// server.js ( main server file)
import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import connectDB from './config/mongodb.js';
import connectCloudinary from './config/cloudinary.js';
import adminRouter from './routes/adminRoute.js';
import doctorRouter from './routes/doctorRoute.js';
import userRouter from './routes/userRouter.js';

// App Configuration
const app = express();
const port = process.env.PORT || 8080;

// Connect to Database and Cloudinary
connectDB();
connectCloudinary();

// Middleware
app.use(express.json({ limit: '20mb' })); // Enable JSON body parsing with a limit of 20mb
app.use(express.urlencoded({ extended: true, limit: '20mb' })); // Enable parsing of URL-encoded data with a limit of 20mb
app.use(cors()); // Enable CORS for all requests

// API Endpoints
app.use('/api/admin', adminRouter); // Route for admin APIs
app.use('/api/doctor', doctorRouter);
app.use('/api/user',userRouter);

// Root Endpoint for Testing
app.get('/', (req, res) => {
  res.send('API WORKING');
});

// Error Handling Middleware for PayloadTooLargeError
app.use((err, req, res, next) => {
  if (err instanceof PayloadTooLargeError) {
    return res.status(413).send('Payload too large');
  }
  next(err);
});

// Start Server
app.listen(port, () => console.log(`Server started on port ${port}`));