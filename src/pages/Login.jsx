import { useState } from "react";
import logo from "../assets/Images/logo6.jpg";
import { Link } from "react-router-dom";

export default function Login() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState({});

  // Field-level validation
  const validateField = (name, value) => {
    switch (name) {
      case "email":
        return /^\S+@\S+\.\S+$/.test(value)
          ? ""
          : "Enter a valid email address";

      case "password":
        return value.length >= 6
          ? ""
          : "Password must be at least 6 characters";

      default:
        return "";
    }
  };

  // Handle input change (live validation)
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: validateField(name, value),
    }));
  };

  // Validate entire form on submit
  const validateForm = () => {
    const newErrors = {};

    Object.keys(formData).forEach((field) => {
      const error = validateField(field, formData[field]);
      if (error) newErrors[field] = error;
    });

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    console.log("Login Data:", formData);
    alert("Login successful ✅");
  };

  return (
    <div className="relative min-h-screen">
      {/* Background */}
      <div
        className="absolute inset-0 "
        style={{
          backgroundImage: `url(${logo})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      ></div>

      <div className="absolute inset-0 bg-black/30 z-0"></div>

      <div className="relative z-10 min-h-screen flex flex-col md:flex-row items-center justify-center px-4 sm:px-6 md:px-10 lg:px-20">
        {/* Left */}
        <div className="hidden md:flex flex-col justify-center w-1/2 p-6 lg:p-8 text-white">
          <h1 className="text-5xl lg:text-7xl italic font-bold mb-4 leading-tight">
            Stay Connected
          </h1>
          <p className="text-2xl lg:text-3xl text-[#4169E1] font-bold italic mb-10 text-shadow-sm  text-shadow-[#4169E1]/20">
            with the Ones Who Matter Most
          </p>
        </div>

        {/* Right */}
        <div className="flex flex-col px-4 sm:px-6 py-6 lg:px-8 bg-black/40 rounded-2xl w-full max-w-[450px] transition-all duration-300">
          <h2 className="mt-10 text-center text-3xl font-bold text-[#4169E1] text-shadow-xs  text-shadow-[#4169E1]">
            Log in to your account
          </h2>

          <form onSubmit={handleSubmit} className="mt-10 space-y-6">
            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-white mb-1">
                Email address
              </label>
              <input
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email address"
                className={` w-full px-3 py-1 bg-gray-800/70 border rounded-lg text-white
                outline-1 outline-white-300 focus:outline-none
                ${
                  errors.email
                    ? "outline-red-500"
                    : "border-gray-600 focus:ring-2 focus:ring-[#4169E1]"
                }`}
              />
              {errors.email && (
                <p className="text-red-400 text-xs mt-1">{errors.email}</p>
              )}
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-medium text-white mb-1">
                Password
              </label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter your password"
                className={`w-full px-3 py-1 bg-gray-800/70 border rounded-lg text-white
                outline-1  focus:outline-none
                ${
                  errors.password
                    ? "outline-red-500"
                    : "border-gray-600 focus:ring-2 focus:ring-[#4169E1]"
                }`}
              />
              {errors.password && (
                <p className="text-red-400 text-xs mt-1">{errors.password}</p>
              )}
            </div>

            {/* Submit */}
            <input
              type="submit"
              value="Login"
              className="flex w-full justify-center rounded-md bg-[#4169E1]
              px-3 py-1.5 font-semibold text-white hover:bg-[#4169E1]/90
              cursor-pointer"
            />
          </form>

          <p className="mt-10 text-center text-sm text-gray-300">
            Don't have Relative Book account?{" "}
            <Link
              to="/signup"
              className="font-semibold text-[#4169E1] hover:text-[#4169E1]/90"
            >
              Create here
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
