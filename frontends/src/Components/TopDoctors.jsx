import React, { useContext } from "react";
import "./TopDoctors.css";
import { useNavigate } from "react-router-dom";
import { AppContext } from "../Context/AppContent";
import Grid from "@mui/material/Grid";
import Box from "@mui/material/Box";
import Skeleton from "@mui/material/Skeleton";

const TopDoctors = () => {
  const navigate = useNavigate();
  const { doctors, isLoading } = useContext(AppContext);

  const handleDoctorClick = (specialty) => {
    navigate(`/doctors/${specialty}`);
  };

  return (
    <div className="TopDoctor">
      <div className="DoctorBooking">
        <h1>Top Doctors to Book today</h1>
        <p>Simply Browse through our most trusted doctors</p>
      </div>
      <div className="doctorList">
        {isLoading ? (
          <Grid container wrap="nowrap">
            <Box sx={{ pt: 0.5 }}>
              <Skeleton />
              <Skeleton width="60%" />
            </Box>
            <Box sx={{ pt: 0.5 }}>
              <Skeleton />
              <Skeleton width="60%" />
            </Box>
            <Box sx={{ pt: 0.5 }}>
              <Skeleton />
              <Skeleton width="60%" />
            </Box>
          </Grid>
        ) : (
          doctors.map((doctor) => (
            <div
              className="doctors"
              key={doctor._id}
              onClick={() => handleDoctorClick(doctor.specialty)}
            >
              <img src={doctor.image} alt={doctor.name} />
              {doctor.available ? (
                <div className="available-container">
                  <h1 className="available-text">Available</h1>
                  <img src="Images/approved.png" alt="" />
                </div>
              ) : (
                <div className="unavailable-container">
                  <h1 className="unavailable-text">Unavailable</h1>
                </div>
              )}
              <h2>{doctor.name}</h2>
              <p>{doctor.specialty}</p>
            </div>
          ))
        )}
      </div>
      <div className="button">
        <button
          onClick={() => {
            navigate("/doctors");
            scrollTo(0, 0);
          }}
        >
          more
        </button>
      </div>
    </div>
  );
};

export default TopDoctors;
