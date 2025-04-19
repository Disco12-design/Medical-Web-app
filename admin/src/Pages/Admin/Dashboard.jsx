import React, { useContext, useEffect, useState } from "react";
import { AdminContext } from "../../Context/AdminContext";
import "./Dashboard.css";
import { toast } from "react-toastify";
import BounceLoader from "react-spinners/BounceLoader";

const Dashboard = () => {
  const { aToken, getDashData, dashData } = useContext(AdminContext);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchDashboardData = async () => {
      if (aToken) {
        try {
          setIsLoading(true);
          await getDashData();
          setError(null);
        } catch (err) {
          setError("Failed to load dashboard data");
          toast.error("Failed to load dashboard data");
        } finally {
          setIsLoading(false);
        }
      }
    };
    fetchDashboardData();
  }, [aToken]);

  if (isLoading) {
    return (
      <div className="loader-container">
        <BounceLoader color="green" size={60} />
      </div>
    );
  }

  if (error) {
    return <div className="error-message">{error}</div>;
  }

  if (!dashData) {
    return <div>No dashboard data available</div>;
  }

  return (
    <div className="dashboard">
      <h1>Admin Dashboard</h1>

      <div className="stats-grid">
        <div className="stat-card">
          <h3>Total Doctors:</h3>
          <p>{dashData.doctors || 0}</p>
          <img src="Images/medical-team (1).png" alt="Doctors icon" />
        </div>
        <div className="stat-card">
          <h3>Total Patients:</h3>
          <p>{dashData.patient || 0}</p>
          <img src="Images/online.png" alt="Patients icon" />
        </div>
        <div className="stat-card">
          <h3>Total Appointments</h3>
          <p>{dashData.appointments || 0}</p>
          <img src="Images/patient.png" alt="Appointments icon" />
        </div>
      </div>

      <div className="recent-appointments">
        <h2>Recent Appointments</h2>
        {dashData.latestAppointment?.length > 0 ? (
          <table>
            <thead>
              <tr>
                <th>Patient</th>
                <th>Doctor</th>
                <th>Date</th>
                <th>Time</th>
                <th>Month and Year</th>
                <th>New</th>
                
              </tr>
            </thead>
            <tbody>
              {dashData.latestAppointment.map((app) => (
                <tr key={app._id}>
                  <td>{app.userData?.name || "N/A"}</td>
                  <td>{app.docData?.name || "N/A"}</td>
                  <td>{app.slotDate || "N/A"}</td>
                  <td>{app.slotTime || "N/A"}</td>
                  <td>{app.dayMonth || "N/A"}</td>


                  <td>
                    <button className="star-btn">
                      <img
                        src="Images/new.png"
                        alt="Star appointment"
                        className="star-icon"
                      />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p className="no-appointments">No recent appointments found</p>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
