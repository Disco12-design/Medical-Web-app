import React, { useState, useEffect, useContext } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { AppContext } from "../Context/AppContent";
import "./MyAppointments.css";
import axios from "axios";

const MyAppointments = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const doctor = location.state;

  const [selectedDay, setSelectedDay] = useState("");
  const [selectedTime, setSelectedTime] = useState("");
  const [dayMonth, setDayMonth] = useState("");

  const { token, userData } = useContext(AppContext);

  const daysOfWeek = [
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
  ];

  const generateTimeSlots = () => {
    const startHour = 8;
    const endHour = 18.5;
    const totalSlots = 5;
    const interval = (endHour - startHour) / (totalSlots - 1);

    return Array.from({ length: totalSlots }, (_, i) => {
      const time = startHour + i * interval;
      return `${Math.floor(time)}:${time % 1 === 0.5 ? "30" : "00"} ${
        time < 12 ? "AM" : "PM"
      }`;
    });
  };

  const availableTimes = generateTimeSlots();

  const handleBooking = async (data) => {
    try {
      const response = await axios.post(
        `${import.meta.env.VITE_BACKEND_URL}/api/user/book-appointment`,
        data,
        {
          headers: { token },
        }
      );

      if (response.ok) {
        return response;
      }
      return {};
    } catch (error) {
      throw error;
    }
  };

  const handleBookAppointment = () => {
    if (!token) {
      toast.warning("Please log in to book an appointment.");
      navigate("/login");
      return;
    }

    // Validate all required fields
    if (!selectedDay) {
      toast.warning("Please select a day for your appointment.");
      return;
    }

    if (!selectedTime) {
      toast.warning("Please select a time for your appointment.");
      return;
    }

    if (!dayMonth) {
      toast.warning("Please select a month and year for your appointment.");
      return;
    }

    const bookingData = {
      userId: userData._id,
      docId: doctor._id,
      slotDate: selectedDay,
      slotTime: selectedTime,
      dayMonth: dayMonth
    };

    toast
      .promise(handleBooking(bookingData), {
        pending: "Processing your booking...",
        success: "Booking successful! 🎉",
        error: "Booking failed. Please try again.",
      })
      .then((response) => {
        navigate("/appointments");
      })
      .catch((error) => {
        console.error(
          "Error making booking:",
          error.response?.data || error.message
        );
      });
  };

  useEffect(() => {
    if (!doctor) {
      navigate("/appointments");
    }
  }, [doctor, navigate]);

  return (
    <div className="appointment">
      <div className="doctor-info">
        <img src={doctor.image} alt={doctor.name} />
        <h2>{doctor.name}</h2>
        <p>
          <strong>Specialty:</strong> {doctor.specialty}
        </p>
        <p>
          <strong>Experience:</strong> {doctor.experience}
        </p>
        <p>
          <strong>Price:</strong> {doctor.fees}
        </p>
        <p>
          <strong>Description:</strong> {doctor.about}
        </p>
      </div>

      <div className="booking-form">
        <h3>Book an Appointment</h3>
        <p>
          Please select a day and time for your appointment with {doctor.name}.
        </p>

        <div className="available-days">
          <h4>Available Days:</h4>
          <div className="days-grid">
            {daysOfWeek.map((day) => (
              <button
                key={day}
                onClick={() => setSelectedDay(day)}
                className={`day ${selectedDay === day ? "selected" : ""}`}
                aria-selected={selectedDay === day ? "true" : "false"}
              >
                {day}
              </button>
            ))}
          </div>
        </div>

        <div className="available-times">
          <h4>Available Times:</h4>
          <div className="times-grid">
            {availableTimes.map((time) => (
              <button
                key={time}
                onClick={() => setSelectedTime(time)}
                className={`time ${selectedTime === time ? "selected" : ""}`}
                aria-selected={selectedTime === time ? "true" : "false"}
              >
                {time}
              </button>
            ))}
          </div>
        </div>

        <div className="day-month">
          <label htmlFor="dayMonth">Month and year:</label>
          <input 
            value={dayMonth}  
            onChange={e => setDayMonth(e.target.value)} 
            type="month" 
            id="dayMonth" 
            name="dayMonth" 
            required
          />
        </div>

        <button className="book-button" onClick={handleBookAppointment}>
          Book Appointment
        </button>
      </div>
    </div>
  );
};

export default MyAppointments;