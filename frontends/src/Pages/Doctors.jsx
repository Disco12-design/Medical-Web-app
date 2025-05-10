import React, { useContext, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './Doctors.css';
import { AppContext } from '../Context/AppContent';
import Skeleton from '@mui/material/Skeleton';

const Doctors = () => {
  const navigate = useNavigate();
  const { doctors } = useContext(AppContext);
  const [filteredDoctors, setFilteredDoctors] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate loading delay
    const timer = setTimeout(() => {
      setFilteredDoctors(doctors); // Set all doctors after loading
      setLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, [doctors]); // Add doctors to dependency array

  const handleSpecialtyClick = (specialty) => {
    setLoading(true);
    setTimeout(() => {
      if (specialty) {
        const filtered = doctors.filter((doctor) => doctor.specialty === specialty);
        setFilteredDoctors(filtered);
      } else {
        setFilteredDoctors(doctors); // Show all doctors when no specialty selected
      }
      setLoading(false);
    }, 800);
  };

  const handleDoctorClick = (doctor) => {
    navigate(`/my-appointments`, { state: doctor });
  };

  return (
    <div className="sociality">
      <div className="special">
        <h2>Browse through the doctors' specialties</h2>
        <div className="specialty-buttons">
          <button onClick={() => handleSpecialtyClick('General Practitioner')}>General Physician</button>
          <button onClick={() => handleSpecialtyClick('Dermatologist')}>Dermatologist</button>
          <button onClick={() => handleSpecialtyClick('Neurologist')}>Neurologist</button>
          <button onClick={() => handleSpecialtyClick('Gastroenterologist')}>Gastroenterologist</button>
          <button onClick={() => handleSpecialtyClick('Pediatrician')}>Pediatrician</button>
          <button onClick={() => handleSpecialtyClick('Gynecologist')}>Gynecologists</button>
          <button onClick={() => handleSpecialtyClick()}>Show All</button>
        </div>
        
        <div className="doctors-grid">
          {loading ? (
            // Skeleton loading state
            Array.from({ length: 6 }).map((_, index) => (
              <div className="doctor-card-skeleton" key={index}>
                <Skeleton variant="rectangular" width="100%" height={200} />
                <Skeleton variant="text" width="80%" />
                <Skeleton variant="text" width="60%" />
              </div>
            ))
          ) : filteredDoctors.length > 0 ? (
            // Actual doctor cards
            filteredDoctors.map((doctor) => (
              <div
                className="doctor-card"
                key={doctor._id}
                onClick={() => handleDoctorClick(doctor)}
              >
                <img src={doctor.image} alt={doctor.name} />
                <div className="doctor-info">
                  <h3>{doctor.name}</h3>
                  <p>{doctor.specialty}</p>
                </div>
              </div>
            ))
          ) : (
            <div className="no-doctors">
              <p>No doctors available for this specialty.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Doctors;