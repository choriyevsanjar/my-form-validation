import React, { useState } from "react";
import { useForm } from "react-hook-form";
import "./App.css";
import profileImgDefault from "./assets/profile.jpg";

export default function App() {
  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors },
  } = useForm();

  const password = watch("password");
  const [profilePic, setProfilePic] = useState(profileImgDefault);

  // Skills
  const [skills, setSkills] = useState([]);
  const [inputValue, setInputValue] = useState("");

  const availableSkills = [
    "React",
    "JavaScript",
    "HTML",
    "CSS",
    "Node.js",
    "Python",
    "TypeScript",
    "Next.js",
  ];

  const onSubmit = (data) => {
    data.profilePic = profilePic;
    data.skills = skills;
    console.log("Submitted Data:", data);
    alert("Form submitted ✅\n\n" + JSON.stringify(data, null, 2));
  };

  const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    if (file) setProfilePic(URL.createObjectURL(file));
  };

  const handleReset = () => {
    reset();
    setProfilePic(profileImgDefault);
    setSkills([]);
    setInputValue("");
  };

  const addSkill = (skill) => {
    if (!skills.includes(skill)) {
      setSkills([...skills, skill]);
    }
    setInputValue("");
  };

  const removeSkill = (skill) => {
    setSkills(skills.filter((s) => s !== skill));
  };

  return (
    <div className="form-container">
      {/* Profil rasmi */}
      <div className="profile-section">
        <img src={profilePic} alt="Profile" className="profile-img" />
        <label htmlFor="upload-photo" className="change-btn">
          Изменить фото
        </label>
        <input
          type="file"
          id="upload-photo"
          accept="image/*"
          style={{ display: "none" }}
          onChange={handlePhotoChange}
        />
      </div>

      {/* Forma */}
      <form className="form" onSubmit={handleSubmit(onSubmit)}>
        {/* First Name */}
        <div className="form-row">
          <label>First Name</label>
          <input {...register("firstName", { required: true })} />
        </div>
        {errors.firstName && <p className="error">First name is required</p>}

        {/* Surname */}
        <div className="form-row">
          <label>Surname</label>
          <input {...register("surname", { required: true })} />
        </div>
        {errors.surname && <p className="error">Surname is required</p>}

        {/* Birthday */}
        <div className="form-row">
          <label>Birthday</label>
          <input type="date" {...register("birthday", { required: true })} />
        </div>
        {errors.birthday && <p className="error">Birthday is required</p>}

        {/* Gender */}
        <div className="form-row">
          <label>Gender</label>
          <select {...register("gender", { required: true })}>
            <option value="">Select gender</option>
            <option value="woman">Woman</option>
            <option value="man">Man</option>
            <option value="other">Other</option>
          </select>
        </div>
        {errors.gender && <p className="error">Gender is required</p>}

        {/* Contact number */}
        <div className="form-row">
          <label>Contact Number</label>
          <input
            {...register("phone", {
              required: "Phone is required",
              pattern: {
                value: /^\+998[0-9]{9}$/,
                message: "Phone must start with +998 and be 13 digits",
              },
            })}
            placeholder="+998901234567"
          />
        </div>
        {errors.phone && <p className="error">{errors.phone.message}</p>}

        {/* Email */}
        <div className="form-row">
          <label>Email</label>
          <input
            {...register("email", {
              required: "Email is required",
              pattern: { value: /^\S+@\S+$/i, message: "Invalid email" },
            })}
            placeholder="example@mail.com"
          />
        </div>
        {errors.email && <p className="error">{errors.email.message}</p>}

        {/* Password */}
        <div className="form-row">
          <label>Password</label>
          <input
            type="password"
            {...register("password", {
              required: "Password is required",
              minLength: { value: 6, message: "At least 6 characters" },
            })}
          />
        </div>
        {errors.password && <p className="error">{errors.password.message}</p>}

        {/* Confirm Password */}
        <div className="form-row">
          <label>Confirm Password</label>
          <input
            type="password"
            {...register("confirmPassword", {
              required: "Please confirm password",
              validate: (value) =>
                value === password || "Passwords do not match",
            })}
          />
        </div>
        {errors.confirmPassword && (
          <p className="error">{errors.confirmPassword.message}</p>
        )}

        {/* Passport Series */}
        <div className="form-row">
          <label>Passport Series</label>
          <input
            {...register("passport", {
              required: "Passport series is required",
              pattern: {
                value: /^[A-Z]{2}[0-9]{7}$/,
                message: "Example: AB1234567",
              },
            })}
            placeholder="AB1234567"
          />
        </div>
        {errors.passport && <p className="error">{errors.passport.message}</p>}

        {/* Skill Set */}
        <div className="form-row">
          <label>Skill Set</label>
          <div className="skill-input-wrapper">
            <input
              type="text"
              placeholder="Type a skill..."
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
            />

            {inputValue && (
              <div className="dropdown">
                {availableSkills
                  .filter(
                    (skill) =>
                      skill.toLowerCase().includes(inputValue.toLowerCase()) &&
                      !skills.includes(skill)
                  )
                  .map((skill) => (
                    <div
                      key={skill}
                      className="dropdown-item"
                      onClick={() => addSkill(skill)}
                    >
                      {skill}
                    </div>
                  ))}
              </div>
            )}

            <div className="selected-skills">
              {skills.map((skill) => (
                <span key={skill} className="skill-tag">
                  {skill}
                  <button type="button" onClick={() => removeSkill(skill)}>
                    ×
                  </button>
                </span>
              ))}
            </div>
          </div>
        </div>
        {skills.length === 0 && (
          <p className="error">Please add at least one skill</p>
        )}

        {/* Role */}
        <div className="form-row">
          <label>Role</label>
          <select {...register("role", { required: true })}>
            <option value="">Select role</option>
            <option value="driver">Driver</option>
            <option value="developer">Developer</option>
            <option value="designer">Designer</option>
          </select>
        </div>
        {errors.role && <p className="error">Role is required</p>}

        {/* Number of Cars */}
        <div className="form-row">
          <label>Number of Cars</label>
          <input
            type="number"
            {...register("cars", { required: true, min: 0 })}
          />
        </div>
        {errors.cars && <p className="error">Number of cars is required</p>}

        {/* About info */}
        <div className="form-row">
          <label>About Info</label>
          <textarea
            {...register("about", { required: "Please write something" })}
            rows="4"
            placeholder="Write about yourself"
          ></textarea>
        </div>
        {errors.about && <p className="error">{errors.about.message}</p>}

        {/* Buttons */}
        <div className="form-actions">
          <button type="button" className="btn-reset" onClick={handleReset}>
            Reset
          </button>
          <button type="submit" className="btn-save">
            Save
          </button>
        </div>
      </form>
    </div>
  );
}
