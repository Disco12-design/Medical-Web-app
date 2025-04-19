import React, { useContext, useEffect } from "react";
import { AdminContext } from "../../Context/AdminContext";
import './DoctorList.css';


const DoctorList = () => {
  const { doctors, aToken, getAllDoctors,changeAvailability } = useContext(AdminContext);
  console.log(doctors);
  useEffect(() => {
    if (aToken) {
      getAllDoctors();
    }
  }, [aToken]);

  return (
    <div className="doctor-list">
    <div className="doctor-list-header">
      <h1>All Doctors</h1>
    </div>
    <div className="doctor-grid">
      {doctors.map((item, index) => (
        <div key={index} className="doctor-item">
          <div className="doctor-image">
            <img src={item.image} alt="" />
          </div>
          <div className="doctor-info">
            <p>{item.name}</p>
            <p>{item.specialty}</p>
            <div className="availability">
              <input onChange={()=> changeAvailability(item._id)} type="checkbox" checked={item.available} />
              <p>Available</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  </div>
  );
};

export default DoctorList;