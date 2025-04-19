import React, { useContext, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import './Doctors.css';
import { AppContext } from '../Context/AppContent';

const Doctors = () => {
  const navigate = useNavigate();
  const { doctors } = useContext(AppContext); // Access doctors data from context

  const [filteredDoctors, setFilteredDoctors] = useState(doctors);

  const handleSpecialtyClick = (specialty) => {
    if (specialty) {
      const filtered = doctors.filter((doctor) => doctor.specialty === specialty);
      setFilteredDoctors(filtered);
    } else {
      setFilteredDoctors(doctors);
    }
  };

  const handleDoctorClick = (doctor) => {
    navigate(`/my-appointments`, { state: doctor });  // Navigate to Appointment.jsx with doctor data
  };

  return (
    <div className="sociality">
      <div className="special">
        <p>Browse through the doctors specialty</p>
        <div className="special-doctor">
          <p onClick={() => handleSpecialtyClick('General Practitioner')}>General Physician</p>
          <p onClick={() => handleSpecialtyClick('Dermatologist')}>Dermatologist</p>
          <p onClick={() => handleSpecialtyClick('Neurologist')}>Neurologist</p>
          <p onClick={() => handleSpecialtyClick('Gastroenterologist')}>Gastroenterologist</p>
          <p onClick={() => handleSpecialtyClick('Pediatrician')}>Pediatrician</p>
          <p onClick={() => handleSpecialtyClick('Gynecologist')}>Gynecologists</p>
          <p onClick={() => handleSpecialtyClick()}>Show All</p>
        </div>
        <div className="doctors-card">
          {filteredDoctors.length > 0 ? (
            filteredDoctors.map((doctor) => (
              <div
                key={doctor._id}
                className="doctor-card"
                onClick={() => handleDoctorClick(doctor)}  // Navigate to Appointment.jsx with doctor data
              >
                <img src={doctor.image} alt={doctor.name} />
                <h2>{doctor.name}</h2>
                <p>{doctor.specialty}</p>
              </div>
            ))
          ) : (
            <p>No doctors available for this specialty.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Doctors;
