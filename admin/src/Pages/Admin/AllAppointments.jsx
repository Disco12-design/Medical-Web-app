import React, { useContext, useEffect, useState } from "react";
import { AdminContext } from "../../Context/AdminContext";
import "./AllAppointments.css";
import axios from "axios";
import { toast } from "react-toastify";
import BounceLoader from "react-spinners/BounceLoader";
import { AppContext } from "../../Context/AppContext";

const AllAppointments = () => {
  const { aToken, appointments, getAllAppointments } = useContext(AdminContext);
  const { calculateAge } = useContext(AppContext);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const fetchAppointments = async () => {
      if (aToken) {
        setIsLoading(true);
        try {
          await getAllAppointments();
        } catch (error) {
          toast.error(
            error.response?.data?.message || "Failed to load appointments"
          );
        } finally {
          setIsLoading(false);
        }
      }
    };
    fetchAppointments();
  }, [aToken]);

  const handleDelete = async (appointmentId) => {
    toast.info(
      <div>
        <p>Are you sure you want to cancel this appointment?</p>
        <div className="toast-buttons">
          <button
            className="toast-confirm-btn"
            onClick={() => {
              toast.dismiss();
              confirmDelete(appointmentId);
            }}
          >
            Yes
          </button>
          <button className="toast-cancel-btn" onClick={() => toast.dismiss()}>
            No
          </button>
        </div>
      </div>,
      {
        autoClose: false,
        closeButton: false,
        position: "top-center",
      }
    );
  };

  const confirmDelete = async (appointmentId) => {
    try {
      setIsLoading(true);
      const response = await axios.delete(
        `${
          import.meta.env.VITE_BACKEND_URL
        }/api/admin/cancel-appointment/${appointmentId}`,
        { headers: { aToken } }
      );

      toast.success(
        response.data.message || "Appointment cancelled successfully"
      );
      await getAllAppointments();
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Failed to cancel appointment. Please try again."
      );
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return (
      <div className="loader-container">
        <BounceLoader color="green" size={60} />
      </div>
    );
  }

  return (
    <div className="appointments-container">
      <h2 className="appointments-title">All Appointments</h2>

      {appointments.length === 0 ? (
        <p className="no-appointments">No appointments found</p>
      ) : (
        <div className="table-responsive">
          <table className="appointments-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Patient</th>
                <th>Age</th>
                <th>Doctor</th>
                <th>Fees</th>
                <th>Date</th>
                <th>Time</th>
                <th>Month and Year</th>

                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {appointments.map((appointment, index) => (
                <tr key={appointment._id} className="appointment-row">
                  <td>{index + 1}</td>
                  <td className="user-info-cell">
                    <div className="user-info">
                      {appointment.userData?.image && (
                        <img
                          src={appointment.userData.image}
                          alt="Patient"
                          className="user-avatar"
                        />
                      )}
                      <div className="user-details">
                        <div className="info-value">
                          {appointment.userData?.name || "N/A"}
                        </div>
                        <div className="info-subvalue">
                          DOB: {appointment.userData?.dob || "N/A"}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td>{calculateAge(appointment.userData?.dob)}</td>
                  <td className="doctor-info-cell">
                    <div className="doctor-info">
                      {appointment.docData?.image && (
                        <img
                          src={appointment.docData.image}
                          alt="Doctor"
                          className="doctor-avatar"
                        />
                      )}
                      <div className="doctor-details">
                        <div className="info-value">
                          {appointment.docData?.name || "N/A"}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td>{appointment.docData?.fees || "0"}</td>
                  <td>{appointment.slotDate || "N/A"}</td>
                  <td>{appointment.slotTime || "N/A"}</td>
                  <td>{appointment.dayMonth || "N/A"}</td>

                  <td>
                    <button
                      className="action-btn delete-btn"
                      onClick={() => handleDelete(appointment._id)}
                      disabled={isLoading}
                    >
                      Cancel
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default AllAppointments;
