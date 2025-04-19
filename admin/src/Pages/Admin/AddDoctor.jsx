import React, { useContext, useState } from "react";
import "./AddDoctor.css";
import { AdminContext } from "../../Context/AdminContext";
import { toast } from "react-toastify";
import axios from "axios";

const AddDoctor = () => {
  const [image, setImage] = useState("")
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [experience, setExperience] = useState("");
  const [fee, setFee] = useState("");
  const [about, setAbout] = useState("");
  const [specialty, setSpecialty] = useState("General Practitioner");
  const [degree, setDegree] = useState("");
  const [address1, setAddress1] = useState("");
  const [address2, setAddress2] = useState("");
  const [address3, setAddress3] = useState("");
  const [address4, setAddress4] = useState("");
  const [error, setError] = useState("");


  const { backendUrl, aToken } = useContext(AdminContext);

  // Function to reset the form
  const resetForm = () => {
    setImage("");
    setName("");
    setEmail("");
    setPassword("");
    setExperience("");
    setFee("");
    setAbout("");
    setSpecialty("General Practitioner");
    setDegree("");
    setAddress1("");
    setAddress2("");
    setAddress3("");
    setAddress4("");
  };

  const onSubmitHandler = async (event) => {
    event.preventDefault();
    

    const formData = {
      name: name,
      email: email,
      image: image,
      password: password,
      experience: experience,
      fee: fee,
      about: about,
      specialty: specialty,
      degree: degree,
      address: {
        city: address1,
        province: address2,
        postalCode: address3,
        country: address4,
      },
    };

    try {
      const { data } = await axios.post(
        backendUrl + "/api/admin/add-doctor",
        formData,
        { headers: { aToken } }
      );

      toast.success(data.message);

      // Reset the form after successful submission
      resetForm();
    } catch (error) {
      toast.error("An error occurred during submission.");
      console.log(error);
    }
  };

  const handleImageChange = (event) => {
    const file = event.target.files[0];
    const limit = 4;
    const fileSizeLimit = limit * 1024 * 1024; // 4MB limit change later
  
    if (file) {
      if (file.size > fileSizeLimit) {
        
        setError(`File size exceeds the ${limit}mb limit.`);
        setImage(""); // Clear any previous result
        return;
      }

      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result);
        setError(""); // Clear error if successful
      };
      reader.readAsDataURL(file); // Convert image to Base64
    }
  };


  return (
    <div className="add-doctor-container">
      <h2 className="add-doctor-title">
        Add <span>Doctor</span>
      </h2>

      <form onSubmit={onSubmitHandler} className="add-doctor-form">
        <div className="form-row image-row">
          <div className="image-upload">
            <label htmlFor="image-upload-input" className="image-upload-label">
              <img
                src={
                  image ? image : "./Image/default.png"
                }
                alt={image ? "Doctor Preview" : "Upload Area"}
                className="image-preview"
              />
            </label>
            <input
             onChange={handleImageChange}
              id="image-upload-input"
              type="file"
              name="image"
              accept="image/*"
              style={{ display: "none" }}
            />
            {error && <p style={{ color: "red" }}>{error}</p>}
          </div>
        </div>
        <div className="name-input">
          <label className="name-label">
            Doctor Name:
            <input
              onChange={(e) => setName(e.target.value)}
              value={name}
              type="text"
              name="name"
              className="name-field"
              required
            />
          </label>
        </div>

        <div className="form-row email-specialty-row">
          <div className="email-input">
            <label className="email-label">
              Email:
              <input
                onChange={(e) => setEmail(e.target.value)}
                value={email}
                type="email"
                name="email"
                className="email-field"
                required
              />
            </label>
          </div>
          <div className="specialty-input">
            <label className="specialty-label">
              Specialty:
              <div className="specialty-select-container">
                <select
                  name="specialty"
                  value={specialty}
                  onChange={(e) => setSpecialty(e.target.value)}
                  className="specialty-select"
                  required
                >
                  <option value="">Select a Specialty</option>
                  <option value="General Practitioner">
                    General Practitioner
                  </option>
                  <option value="Dermatologist">Dermatologist</option>
                  <option value="Gastroenterologist">Gastroenterologist</option>
                  <option value="Neurologist">Neurologist</option>
                  <option value="Pediatrician">Pediatrician</option>
                  <option value="Gynecologist">Gynecologist</option>
                  <option value="Other">Other</option>
                </select>
              </div>
            </label>
          </div>
        </div>

        {specialty === "Other" && (
          <div className="other-specialty-input">
            <label className="other-specialty-label">
              Other Specialty:
              <input
                onChange={(e) => setSpecialty(e.target.value)}
                value={specialty}
                type="text"
                name="otherSpecialty"
                className="other-specialty-field"
                placeholder="Enter Specialty"
                required
              />
            </label>
          </div>
        )}

        <div className="form-row password-address1-row">
          <div className="password-input">
            <label className="password-label">
              Password:
              <input
                onChange={(e) => setPassword(e.target.value)}
                value={password}
                type="password"
                name="password"
                className="password-field"
                required
              />
            </label>
          </div>
          <div className="address1-input">
            <label className="address1-label">
              City:
              <input
                onChange={(e) => setAddress1(e.target.value)}
                value={address1}
                type="text"
                name="address1"
                className="address1-field"
                required
              />
            </label>
          </div>
        </div>

        <div className="form-row experience-address2-row">
          <div className="experience-input">
            <label className="experience-label">
              Years of Experience:
              <input
                onChange={(e) => setExperience(e.target.value)}
                value={experience}
                type="text"
                name="experience"
                className="experience-field"
                placeholder="Enter experience (1-10)"
                required
              />
            </label>
          </div>
          <div className="specialty-input">
            <label className="specialty-label">
              Province:
              <div className="specialty-select-container">
                <select
                  name="province"
                  value={address2}
                  onChange={(e) => setAddress2(e.target.value)}
                  className="specialty-select"
                  required
                >
                  <option value="">Select a Province</option>
                  <option value="Eastern Cape">Eastern Cape</option>
                  <option value="Free State">Free State</option>
                  <option value="Gauteng">Gauteng</option>
                  <option value="KwaZulu-Natal">KwaZulu-Natal</option>
                  <option value="Limpopo">Limpopo</option>
                  <option value="Mpumalanga">Mpumalanga</option>
                  <option value="Northern Cape">Northern Cape</option>
                  <option value="North West">North West</option>
                  <option value="Western Cape">Western Cape</option>
                </select>
              </div>
            </label>
          </div>
        </div>

        <div className="form-row degree-row">
          <div className="degree-input">
            <label className="degree-label">
              Education:
              <input
                onChange={(e) => setDegree(e.target.value)}
                value={degree}
                type="text"
                name="degree"
                className="degree-field"
                placeholder="Enter education details"
                required
              />
            </label>
          </div>

          <div className="form-row fee-row">
            <div className="fee-input">
              <label className="fee-label">
                Fee:
                <input
                  onChange={(e) => setFee(e.target.value)}
                  value={fee}
                  type="text"
                  name="fee"
                  className="fee-field"
                  placeholder="R"
                  required
                />
              </label>
            </div>
          </div>
        </div>

        <div className="form-row degree-row">
          <div className="specialty-input">
            <label className="specialty-label">
              Postal Code:
              <div className="specialty-select-container">
                <select
                  name="postalCode"
                  value={address3}
                  onChange={(e) => setAddress3(e.target.value)}
                  className="specialty-select"
                  required
                >
                  <option value="">Select a Postal Code</option>
                  <option value="0001">0001 - Pretoria Central</option>
                  <option value="2000">2000 - Johannesburg Central</option>
                  <option value="3201">3201 - Pietermaritzburg Central</option>
                  <option value="4001">4001 - Durban Central</option>
                  <option value="6001">6001 - Port Elizabeth Central</option>
                  <option value="8001">8001 - Cape Town Central</option>
                  <option value="9301">9301 - Bloemfontein Central</option>
                  <option value="1200">1200 - Nelspruit Central</option>
                  <option value="2900">2900 - Kimberley Central</option>
                  <option value="0700">0700 - Polokwane Central</option>
                </select>
              </div>
            </label>
          </div>

          <div className="address1-input">
            <label className="address1-label">
              Country:
              <input
                onChange={(e) => setAddress4(e.target.value)}
                value={address4}
                type="text"
                name="address4"
                className="Country"
                required
              />
            </label>
          </div>
        </div>

        <div className="form-row about-row">
          <div className="about-input">
            <label className="about-label">
              About Me:
              <textarea
                onChange={(e) => setAbout(e.target.value)}
                name="aboutMe"
                value={about}
                className="about-textarea"
                placeholder="Write about yourself..."
                rows="5"
                required
              ></textarea>
            </label>
          </div>
        </div>

        <div className="form-row submit-row">
          <button type="submit" className="submit-button">
            Add Doctor
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddDoctor;