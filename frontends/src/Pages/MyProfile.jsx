import React, { useContext, useState } from "react";
import "./MyProfile.css";
import { AppContext } from "../Context/AppContent";
import axios from "axios";
import { toast } from "react-toastify";

const MyProfile = () => {
  const { userData, setUserData, token, backendUrl, loadUserProfileData } =
    useContext(AppContext);

  const [isEdit, setIsEdit] = useState(false);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const updateUserProfileData = async () => {
    setIsLoading(true);
    try {
      const { data } = await axios.put(
        `${backendUrl}/api/user/update-profile`,
        userData,
        { headers: { token } }
      );

      if (data.success) {
        toast.success("Profile updated successfully!");
        await loadUserProfileData();
        setIsEdit(false);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      console.error(error);
      toast.error("Failed to update profile. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // Validation
    const validTypes = ["image/jpeg", "image/png", "image/gif"];
    const fileSizeLimit = 4 * 1024 * 1024; // 4MB

    if (!validTypes.includes(file.type)) {
      setError("Only JPG, PNG or GIF images are allowed");
      return;
    }

    if (file.size > fileSizeLimit) {
      setError("Image must be smaller than 4MB");
      return;
    }

    setError("");

    // Create preview
    const reader = new FileReader();
    reader.onloadstart = () => setIsLoading(true);
    reader.onload = (event) => {
      setUserData(prev => ({
        ...prev,
        image: event.target.result,
        imagePreview: event.target.result
      }));
      setIsLoading(false);
    };
    reader.onerror = () => {
      setError("Error loading image");
      setIsLoading(false);
    };
    reader.readAsDataURL(file);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setUserData(prev => ({ ...prev, [name]: value }));
  };

  const triggerFileInput = () => {
    document.getElementById('profile-image-upload').click();
  };

  return (
    <div className="profile-container">
      {userData && (
        <>
          <div className="profile-header">
            <h2>My Profile</h2>
            {!isEdit && (
              <button 
                className="edit-btn"
                onClick={() => setIsEdit(true)}
              >
                Edit Profile
              </button>
            )}
          </div>

          <div className="profile-content">
            <div className="avatar-section">
              <div 
                className={`avatar-wrapper ${isEdit ? 'editable' : ''}`}
                onClick={isEdit ? triggerFileInput : null}
              >
                {isLoading ? (
                  <div className="avatar-loading">Loading...</div>
                ) : (
                  <img
                    src={userData.imagePreview || userData.image}
                    alt="Profile"
                    className="avatar-image"
                  />
                )}
                {isEdit && <div className="avatar-edit-hint">Click to change photo</div>}
                <input
                  type="file"
                  id="profile-image-upload"
                  onChange={handleImageChange}
                  accept="image/*"
                  className="hidden-input"
                />
              </div>
              {error && <div className="error-message">{error}</div>}
            </div>

            <div className="profile-details">
              {isEdit ? (
                <form className="profile-form">
                  <div className="form-group">
                    <label>Full Name</label>
                    <input
                      type="text"
                      name="name"
                      value={userData.name}
                      onChange={handleInputChange}
                      className="form-input"
                    />
                  </div>

                  <div className="form-group">
                    <label>Email</label>
                    <input
                      type="email"
                      name="email"
                      value={userData.email}
                      onChange={handleInputChange}
                      className="form-input"
                      
                    />
                  </div>

                  <div className="form-group">
                    <label>Phone Number</label>
                    <input
                      type="tel"
                      name="phone"
                      value={userData.phone}
                      onChange={handleInputChange}
                      className="form-input"
                    />
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label>Gender</label>
                      <select
                        name="gender"
                        value={userData.gender}
                        onChange={handleInputChange}
                        className="form-select"
                      >
                        <option value="Male">Male</option>
                        <option value="Female">Female</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>

                    <div className="form-group">
                      <label>Date of Birth</label>
                      <input
                        type="date"
                        name="dob"
                        value={userData.dob || ""}
                        onChange={handleInputChange}
                        className="form-input"
                      />
                    </div>
                  </div>

                  <div className="form-actions">
                    <button
                      type="button"
                      className="cancel-btn"
                      onClick={() => setIsEdit(false)}
                    >
                      Cancel
                    </button>
                    <button
                      type="button"
                      className="save-btn"
                      onClick={updateUserProfileData}
                      disabled={isLoading}
                    >
                      {isLoading ? 'Saving...' : 'Save Changes'}
                    </button>
                  </div>
                </form>
              ) : (
                <div className="profile-info">
                  <h3 className="profile-name">{userData.name}</h3>
                  <div className="info-item">
                    <span className="info-label">Email:</span>
                    <span className="info-value">{userData.email}</span>
                  </div>
                  <div className="info-item">
                    <span className="info-label">Phone:</span>
                    <span className="info-value">{userData.phone || 'Not provided'}</span>
                  </div>
                  <div className="info-item">
                    <span className="info-label">Gender:</span>
                    <span className="info-value">{userData.gender || 'Not specified'}</span>
                  </div>
                  <div className="info-item">
                    <span className="info-label">Date of Birth:</span>
                    <span className="info-value">
                      {userData.dob || 'Not specified'}
                    </span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default MyProfile;