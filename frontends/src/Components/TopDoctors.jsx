import React, { useContext, useState, useEffect } from "react";
import "./TopDoctors.css";
import { useNavigate } from "react-router-dom";
import { AppContext } from "../Context/AppContent";
import { Grid, Box, Skeleton } from "@mui/material";

const TopDoctors = () => {
  const navigate = useNavigate();
  const { doctors } = useContext(AppContext);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  const handleDoctorClick = (specialty) => {
    navigate(`/doctors/${specialty}`);
  };

  const SkeletonLoader = () => (
    <div className="doctorList">
      {Array.from(new Array(4)).map((_, index) => (
        <Box key={index} sx={{ width: 210, margin: 2 }}>
          <Skeleton variant="rectangular" width={210} height={118} />
          <Box sx={{ pt: 1 }}>
            <Skeleton width="100%" />
            <Skeleton width="60%" />
          </Box>
        </Box>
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
            {doctors.map((doctor) => (
              <div
                className="doctors"
                key={doctor._id}
                onClick={() => handleDoctorClick(doctor.specialty)}
              >
                <img 
                  src={doctor.image} 
                  alt={doctor.name}
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = '/default-doctor.png';
                  }}
                />
                {doctor.available ? (
                  <div className="available-container">
                    <h1 className="available-text">Available</h1>
                    <img src="Images/approved.png" alt="approved" />
                  </div>
                ) : (
                  <div className="unavailable-container">
                    <h1 className="unavailable-text">Unavailable</h1>
                  </div>
                )}
                <h2>{doctor.name}</h2>
                <p>{doctor.specialty}</p>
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
              more
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default TopDoctors;