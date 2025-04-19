import React, { useContext, useState } from "react";
import "./MyProfile.css";
import { AppContext } from "../Context/AppContent";
import axios from "axios";
import { toast } from "react-toastify";

const MyProfile = () => {
  const { userData, setUserData, token, backendUrl, loadUserProfileData } =
    useContext(AppContext);

  const [isEdit, setIsEdit] = useState(false);
  const [image, setImage] = useState(null);
  const [error, setError] = useState("");

  const updateUserProfileData = async () => {
    try {
      const { data } = await axios.put(
        backendUrl + "/api/user/update-profile",
        userData,
        { headers: { token } }
      );

      if (data.success) {
        toast.success(data.message);
        await loadUserProfileData();
        setIsEdit(false);
        setImage(null);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      console.error(error);
      toast.error(error.message);
    }
  };

  const handleChange = (e) => {
    const { name, value, type, files } = e.target;
    const fileSizeLimit = 4 * 1024 * 1024; // 4MB limit

    if (type === "file") {
      const selectedFile = files[0];
      if (selectedFile) {
        if (selectedFile.size > fileSizeLimit) {
          setError("File size exceeds the 4MB limit.");
          setImage(null);
          return;
        }
        setError("");

        // Convert image to Base64 and store it as a preview
        const reader = new FileReader();
        reader.onloadend = () => {
          const base64Image = reader.result; // Keep full Base64 string
          setImage(base64Image);
          setUserData((prev) => ({
            ...prev,
            image: base64Image, // Update image field
            imagePreview: base64Image, // Store preview image
          }));
        };
        reader.readAsDataURL(selectedFile);
      }
    } else {
      setUserData((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
  };

  return (
    userData && (
      <div className="profile-container">
        {isEdit ? (
          <label htmlFor="image">
            <div className="update-form">
              <img
                src={userData.imagePreview || userData.image}
                alt="Profile"
              />
            </div>
            <input
              type="file"
              id="image"
              hidden
              onChange={handleChange}
              accept="image/*"
            />
          </label>
        ) : (
          <img
            src={userData.image}
            alt={userData.name}
            className="profile-img"
          />
        )}
        {error && <p className="error-message">{error}</p>}
        {isEdit ? (
          <div className="profile-form">
            <input
              type="text"
              name="name"
              value={userData.name}
              onChange={handleChange}
              placeholder="Name"
              className="input-field"
            />
            <input
              type="file"
              name="image"
              accept="image/*"
              onChange={handleChange}
              className="file-input"
            />
            <input
              type="text"
              name="phone"
              value={userData.phone}
              onChange={handleChange}
              placeholder="Phone"
              className="input-field"
            />
            <input
              type="text"
              name="email"
              value={userData.email}
              onChange={handleChange}
              placeholder="Email"
              className="input-field"
            />
            <select
              name="gender"
              value={userData.gender}
              onChange={handleChange}
              className="select-field"
            >
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </select>
            <input
              type="date"
              name="dob"
              value={userData.dob || ""}
              onChange={handleChange}
              className="input-field"
            />
          </div>
        ) : (
          <div className="profile-details">
            <h2 className="profile-name">{userData.name}</h2>
            <p className="profile-info">Phone: {userData.phone}</p>
            <p className="profile-info">Email: {userData.email}</p>
            <p className="profile-info">Gender: {userData.gender}</p>
            <p className="profile-info">Date of Birth: {userData.dob}</p>
          </div>
        )}

        {isEdit ? (
          <button className="save-profile" onClick={updateUserProfileData}>
            Save Information
          </button>
        ) : (
          <button className="save-profile" onClick={() => setIsEdit(true)}>
            Edit
          </button>
        )}
      </div>
    )
  );
};

export default MyProfile;
