import { useContext, useEffect, useState } from "react";
import "./Appointment.css";
import { toast } from "react-toastify";
import { AppContext } from "../Context/AppContent";
import axios from "axios";
import BounceLoader from "react-spinners/BounceLoader";


const formatYearMonth = (dateString) =>  {
  if (!dateString || typeof dateString !== 'string') return '';

  const [year, month] = dateString.split('-');
  if (!year || !month || isNaN(year) || isNaN(month)) return '';

  const date = new Date(`${year}-${month}-01`);
  if (isNaN(date.getTime())) return '';

  const formatter = new Intl.DateTimeFormat('en-US', { year: 'numeric', month: 'long' });
  return formatter.format(date); // e.g., "April 2025"
}

const Appointments = () => {
  const { token } = useContext(AppContext);
  const [appointments, setAppointments] = useState([]);
  const [isLoading, setIsLoading] = useState(false);


  const getAppointments = async () => {
    setIsLoading(true);
    try {
      const response = await axios.get(
        `${import.meta.env.VITE_BACKEND_URL}/api/user/appointments`,
        {
          headers: { token },
        }
      );
      if (response.status === 200) {
        const data = response.data.appointments;
        setAppointments(data);
      }
    } catch (error) {
      console.error("Error fetching appointments:", error);
      toast.error("Failed to fetch appointments");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    getAppointments();
  }, []);

  const handleDeleteBooking = async (id) => {
    try {
      await axios.delete(
        `${import.meta.env.VITE_BACKEND_URL}/api/user/appointment/${id}`,
        {
          headers: { token },
        }
      );
      return true;
    } catch (error) {
      console.error("Error deleting appointment:", error);
      throw error;
    }
  };

  const handleDelete = (appointment) => {
    toast.info(
      <div className="confirm-toast">
        <p>Are you sure you want to delete this appointment?</p>
        <div className="confirm-buttons">
          <button 
            className="confirm-btn"
            onClick={async () => {
              toast.dismiss();
              setIsLoading(true);
              try {
                await toast.promise(handleDeleteBooking(appointment._id), {
                  pending: "Deleting...",
                  success: "Booking successfully deleted!",
                  error: "Deleting failed. Please try again.",
                });
                
                // Optimistically update the UI
                setAppointments(prev => prev.filter(item => item._id !== appointment._id));
              } catch (error) {
                console.error("Deletion error:", error);
              } finally {
                setIsLoading(false);
              }
            }}
          >
            Confirm
          </button>
          <button 
            className="cancel-btn"
            onClick={() => toast.dismiss()}
          >
            Cancel
          </button>
        </div>
      </div>,
      {
        position: "top-center",
        autoClose: false,
        closeButton: false,
        draggable: false,
        closeOnClick: false,
      }
    );
  };

  const override = {
    display: "block",
    margin: "100px auto",
    borderColor: "green",
  };

  if (isLoading && appointments.length === 0) {
    return (
      <BounceLoader
        color="green"
        cssOverride={override}
        loading={isLoading}
        size={50}
        aria-label="Loading Spinner"
        data-testid="loader"
      />
    );
  }

  return (
    <div className="appointment">
      <h2>My Appointments</h2>
      <div className="appointment-list">
        {appointments.length === 0 && !isLoading ? (
          <p>No appointments found</p>
        ) : (
          appointments.map((appointment) => (
            <div key={appointment._id} className="appointment-container">
              <button
                className="delete-btn"
                onClick={() => handleDelete(appointment)}
              >
                DELETE APPOINTMENT
              </button>
              
              <img
                src={appointment?.docData?.image}
                className="doctor-image"
                alt={appointment?.docData?.name}
              />
              <p>Specialty: {appointment?.docData?.specialty}</p>
              <p>
                Address: {appointment?.docData?.address?.city},{" "}
                {appointment?.docData?.address?.province}
              </p>
              <p>
                Date & Time: {appointment?.slotTime}, {appointment?.slotDate}
              </p>
              <p>
                Month & Year: {formatYearMonth(appointment?.dayMonth)}
              </p>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Appointments;