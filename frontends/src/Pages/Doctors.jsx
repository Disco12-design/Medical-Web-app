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

  // Filter doctors whenever doctors data changes
  useEffect(() => {
    if (doctors && doctors.length > 0) {
      setFilteredDoctors(doctors);
      setLoading(false);
    } else {
      setLoading(true);
    }
  }, [doctors]);

  const handleSpecialtyClick = (specialty) => {
    if (specialty) {
      const filtered = doctors.filter((doctor) => doctor.specialty === specialty);
      setFilteredDoctors(filtered);
    } else {
      setFilteredDoctors(doctors);
    }
  };

  const handleDoctorClick = (doctor) => {
    if (doctor.available) {
      navigate(`/my-appointments`, { state: doctor });
    }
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
            Array.from({ length: 6 }).map((_, index) => (
              <div className="doctor-card-skeleton" key={index}>
                <Skeleton variant="rectangular" width="100%" height={200} />
                <Skeleton variant="text" width="80%" />
                <Skeleton variant="text" width="60%" />
              </div>
            ))
          ) : filteredDoctors.length > 0 ? (
            filteredDoctors.map((doctor) => (
              <div
                className={`doctor-card ${!doctor.available ? 'unavailable' : ''}`}
                key={doctor._id}
              >
                <div 
                  className="image-container"
                  onClick={() => doctor.available && handleDoctorClick(doctor)}
                >
                  <img 
                    src={doctor.image || '/default-doctor.png'} 
                    alt={doctor.name} 
                    className={!doctor.available ? 'unavailable-image' : ''}
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = '/default-doctor.png';
                    }}
                  />
                  {!doctor.available && <div className="image-overlay"></div>}
                </div>
                <div className="doctor-info">
                  <h3>{doctor.name}</h3>
                  <p>{doctor.specialty}</p>
                  {doctor.available ? (
                    <div className="availability available" onClick={() => handleDoctorClick(doctor)}>
                      <span>Available</span>
                    </div>
                  ) : (
                    <div className="availability unavailable">
                      <span>Currently Unavailable</span>
                    </div>
                  )}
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
