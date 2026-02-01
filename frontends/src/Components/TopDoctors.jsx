import React, { useContext, useState, useEffect } from "react";
import "./TopDoctors.css";
import { useNavigate } from "react-router-dom";
import { AppContext } from "../Context/AppContent";
import { Box, Skeleton } from "@mui/material";

const TopDoctors = () => {
  const navigate = useNavigate();
  const { doctors } = useContext(AppContext);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Show skeleton only while doctors are not loaded
    if (doctors && doctors.length > 0) {
      setLoading(false);
    }
  }, [doctors]);

  const handleDoctorClick = (specialty) => {
    navigate(`/doctors/${specialty}`);
  };

  // Get only the first 4 doctors safely
  const topDoctors = doctors?.slice(0, 4) || [];

  const SkeletonLoader = () => (
    <div className="doctorList">
      {Array.from(new Array(4)).map((_, index) => (
        <div className="doctors" key={index}>
          <div className="doctor-image-container">
            <Skeleton variant="rectangular" width="100%" height={118} />
          </div>
          <Box sx={{ pt: 1 }}>
            <Skeleton width="80%" />
            <Skeleton width="60%" />
          </Box>
        </div>
      ))}
    </div>
  );

  return (
    <div className="TopDoctor">
      <div className="DoctorBooking">
        <h1>Top Doctors to Book today</h1>
        <p>Simply Browse through our most trusted doctors</p>
      </div>
      
      {loading ? (
        <SkeletonLoader />
      ) : (
        <>
          <div className="doctorList">
            {topDoctors.map((doctor) => (
              <div
                className={`doctors ${!doctor.available ? 'unavailable-doctor' : ''}`}
                key={doctor._id}
                onClick={() => handleDoctorClick(doctor.specialty)}
              >
                <div className={`doctor-image-container ${!doctor.available ? 'unavailable' : ''}`}>
                  <img 
                    src={doctor.image} 
                    alt={doctor.name}
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = '/default-doctor.png';
                    }}
                  />
                </div>
                <h2>{doctor.name}</h2>
                <p className="specialty">{doctor.specialty}</p>
                {doctor.available ? (
                  <div className="available-container">
                    <img src="Images/approved.png" alt="approved" />
                    <p className="available-text">Available</p>
                  </div>
                ) : (
                  <div className="unavailable-container">
                    <img src="Images/unavailable.png" alt="unavailable" />
                    <p className="unavailable-text">Unavailable</p>
                  </div>
                )}
              </div>
            ))}
          </div>
          <div className="button">
            <button
              onClick={() => {
                navigate("/doctors");
                window.scrollTo(0, 0);
              }}
            >
              View More Doctors
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default TopDoctors;
