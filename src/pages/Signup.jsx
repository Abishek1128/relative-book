import { useState } from "react";
import Datepicker from "../components/Datepicker";
import logo from "../assets/Images/client1.png";
import bgImage from "../assets/Images/logo4.jpg";
import { Navigate, useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";

export default function Signup() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    gender: "",
    city: "",
    country: "",
    dob: null,
  });
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  const isFormFilled =
    formData.firstName &&
    formData.lastName &&
    formData.email &&
    formData.phone &&
    formData.password &&
    formData.confirmPassword &&
    formData.gender &&
    formData.city &&
    formData.country &&
    formData.dob;

  // Validations
  const validateForm = (name, value) => {
    switch (name) {
      case "firstName":
      case "lastName":
        return /^[A-Za-z]+$/.test(value) ? "" : "Only letters allowed";

      case "email":
        return /^\S+@\S+\.\S+$/.test(value) ? "" : "Invalid email address";

      case "phone":
        return /^\d{10}$/.test(value) ? "" : "Phone must be 10 digits";

      case "password":
        return /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{6,}$/.test(value)
          ? ""
          : "Min 6 chars, 1 upper, 1 lower & 1 number";

      case "confirmPassword":
        return value === formData.password ? "" : "Passwords do not match";

      case "city":
      case "country":
        return /^[A-Za-z\s]+$/.test(value) ? "" : "Only letters allowed";

      case "gender":
        return value ? "" : "Please select gender";

      default:
        return "";
    }
  };

  // Handle all input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    // Live validation
    const errorMsg = validateForm(name, value);

    setErrors((prev) => ({
      ...prev,
      [name]: errorMsg,
    }));
  };

  const validateAllFields = () => {
    const newErrors = {};

    Object.keys(formData).forEach((field) => {
      if (field === "dob") {
        // 1. Check if it is null
        // 2. Check if it is a DayJS object and invalid
        // 3. Check if it is a native Date and invalid
        const isDateMissing = !formData.dob;
        const isInvalidDayJs =
          formData.dob && formData.dob.isValid && !formData.dob.isValid();
        const isInvalidNative =
          formData.dob &&
          !formData.dob.isValid &&
          isNaN(new Date(formData.dob).getTime());

        if (isDateMissing || isInvalidDayJs || isInvalidNative) {
          newErrors.dob = "Date of birth is required";
        }
      } else {
        const error = validateForm(field, formData[field]);
        if (error) newErrors[field] = error;
      }
    });

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle form submit
  const handleSubmit = (e) => {
    e.preventDefault();

    const isValid = validateAllFields();
    if (!isValid) return;

    alert("Signup successful ✅");

    console.log(formData);
    navigate("/photo-upload");
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-blue-50 to-indigo-100 px-4 sm:px-6 md:px-8 py-3">
      {/* Top Bar */}
      <div className="flex flex-col sm:flex-row justify-between items-center gap-2">
        <img src={logo} alt="logo" className="w-28 sm:w-32 md:w-36" />
        <p className="text-md text-gray-600 font-semibold italic">
          Already have an account?
          <Link
            to="/"
            className="ml-1 text-indigo-600 font-semibold font-md italic"
          >
            Login
          </Link>
        </p>
      </div>

      {/* Form Container */}
      <div className="flex flex-1 items-center justify-center">
        <form
          onSubmit={handleSubmit}
          className="w-full max-w-xl bg-white/80 backdrop-blur-xl shadow-xl rounded-2xl p-4 sm:p-5 space-y-3 transition-all duration-300"
        >
          <div className="text-center">
            <h2 className="text-2xl sm:text-3xl font-bold text-indigo-600">
              Create your account
            </h2>
            <p className="text-gray-500 text-xs sm:text-sm mt-1">
              Join RelativeBook and stay connected
            </p>
          </div>

          {/* Name */}
          <div className="grid md:grid-cols-2 gap-4">
            <FloatingInput
              label="First Name"
              name="firstName"
              value={formData.firstName}
              error={errors.firstName}
              onChange={handleChange}
            />
            <FloatingInput
              label="Last Name"
              name="lastName"
              value={formData.lastName}
              error={errors.lastName}
              onChange={handleChange}
            />
          </div>

          {/* Email & Phone */}
          <FloatingInput
            label="Email"
            name="email"
            value={formData.email}
            error={errors.email}
            onChange={handleChange}
          />

          <FloatingInput
            label="Phone Number"
            name="phone"
            value={formData.phone}
            error={errors.phone}
            onChange={handleChange}
          />

          {/* Passwords */}
          <FloatingInput
            label="Password"
            type="password"
            name="password"
            value={formData.password}
            error={errors.password}
            onChange={handleChange}
          />

          <FloatingInput
            label="Confirm Password"
            type="password"
            name="confirmPassword"
            value={formData.confirmPassword}
            error={errors.confirmPassword}
            onChange={handleChange}
          />

          {/* Gender */}
          <div>
            <p className="text-sm font-medium text-gray-700 mb-2">
              Select Gender
            </p>

            <div className="flex flex-wrap gap-3">
              {["male", "female", "others"].map((g) => (
                <button
                  key={g}
                  type="button"
                  onClick={() => {
                    setFormData((p) => ({ ...p, gender: g }));
                    setErrors((e) => ({ ...e, gender: "" }));
                  }}
                  className={`px-4 py-2 rounded-full border text-sm transition
        ${
          formData.gender === g
            ? "bg-indigo-600 text-white border-indigo-600"
            : "border-gray-300 text-gray-600 hover:border-indigo-400"
        }`}
                >
                  {g.charAt(0).toUpperCase() + g.slice(1)}
                </button>
              ))}
            </div>

            {errors.gender && (
              <p className="text-red-500 text-xs mt-1">{errors.gender}</p>
            )}
          </div>

          {/* City & Country */}
          <div className="grid md:grid-cols-2 gap-4">
            <FloatingInput
              label="City"
              name="city"
              value={formData.city}
              error={errors.city}
              onChange={handleChange}
            />
            <FloatingInput
              label="Country"
              name="country"
              value={formData.country}
              error={errors.country}
              onChange={handleChange}
            />
          </div>

          {/* Date Picker */}
          <div>
            <Datepicker
              value={formData.dob}
              onChange={(date) => {
                setFormData((p) => ({ ...p, dob: date }));
                setErrors((e) => ({ ...e, dob: "" }));
              }}
            />
            {errors.dob && (
              <p className="text-red-500 text-xs mt-1">{errors.dob}</p>
            )}
          </div>

          {/* Submit */}

          <button
            type="submit"
            className="w-full bg-indigo-600 text-white py-3 rounded-xl font-semibold
  hover:bg-indigo-700 transition shadow-lg
  disabled:opacity-50 disabled:cursor-not-allowed mt-2"
          >
            Create Account
          </button>
        </form>
      </div>
    </div>
  );
}

/* Reusable Input Component */
function FloatingInput({ label, error, type = "text", ...props }) {
  return (
    <div className="relative">
      <label>{label}</label>
      <input
        type={type}
        {...props}
        placeholder=" "
        className={`peer w-full rounded-xl border px-3 py-2 sm:py-1
  bg-white text-gray-900 outline-none transition
        ${
          error
            ? "border-red-500"
            : "border-gray-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
        }`}
      />

      {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
    </div>
  );
}
