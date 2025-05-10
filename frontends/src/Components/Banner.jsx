import { useNavigate } from "react-router-dom";
import "./Banner.css";

const Banner = () => {
  const navigate = useNavigate();

  return (
    <div className="Banner">
      <div className="left">
        <h1>Book Appointments</h1>
        <p>With 90+ Trusted Doctors</p>
        <div className="button">
          <button
            className="create-account-button"
            onClick={() => navigate("/login")}
            aria-label="Create Account"
          >
            Create Account
          </button>
        </div>
      </div>
      <div className="right">
        <img src="Images/medical-team.png" alt="Medical Team" />
      </div>
    </div>
  );
};

export default Banner;
