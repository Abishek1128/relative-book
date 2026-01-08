import ProfileImg from "../assets/Images/profile.jpg";
import { IoSearchOutline } from "react-icons/io5";
import { IoNotificationsOutline } from "react-icons/io5";
import AppSidebar from "../components/AppSidebar";
import { useState } from "react";
import { HiOutlineMenuAlt2 } from "react-icons/hi";
import { FaPlus } from "react-icons/fa6";
import { Navigate, useNavigate } from "react-router-dom";

export default function ProfilePage() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();

    const handleSubmit = (e) => {
    e.preventDefault();
    navigate("/add");
  };

  return (
    <div className="min-h-screen bg-white  flex">
      {/* Sidebar */}
      <AppSidebar mobileOpen={mobileOpen} setMobileOpen={setMobileOpen} />
      {/* Main Content */}
      <main className="flex-1 p-8">
        {/* Top Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8 gap-4">
          <button
            onClick={() => setMobileOpen(true)}
            className="md:hidden p-2 rounded-lg hover:bg-sky-100 w-10"
          >
            <HiOutlineMenuAlt2 size={26} />
          </button>

          {/* Search Bar – always first */}
          <div className="relative w-full sm:flex-1 sm:max-w-2xl order-1">
            <input
              type="text"
              placeholder="Search"
              className="w-full px-4 py-3 pr-10 rounded-full border outline-none"
            />
            <IoSearchOutline className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500" />
          </div>

          {/* Right Section – moves to end */}
          <div className="flex items-center justify-end gap-5 order-2">
            {/* Notification */}
            <IoNotificationsOutline className="border rounded-full p-0.5 text-3xl cursor-pointer hover:bg-sky-50 transition-all duration-200" />

            {/* Profile */}
            <div className="flex items-center gap-3 bg-sky-50 px-3 py-2 rounded-full">
              {/* Online dot (desktop only) */}
              <span className="bg-green-500 w-2 h-2 rounded-full hidden sm:block"></span>

              {/* Profile image */}
              <img
                src={ProfileImg}
                alt="profile"
                className="w-8 h-8 rounded-full"
              />

              {/* Name (desktop only) */}
              <span className="hidden sm:block text-sm font-medium text-black whitespace-nowrap">
                Madonna Sebastian
              </span>
            </div>
          </div>
        </div>

        {/* Title */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold mb-1">Profile</h1>
            <p className="text-gray-400 mb-6">
              View all your profile details here.
            </p>
          </div>
          <div
            className="flex gap-1 items-center bg-green-500 px-2 py-0.5 rounded-lg 
                hover:bg-green-400  
                transition-all duration-300 "
          >
            {/* <CiCirclePlus className="text-lg mt-0.5 cursor-pointer" /> */}
            <FaPlus className="text-lg mt-0.5 cursor-pointer text-white" />
            <button type="submit" className="cursor-pointer text-white" onClick={handleSubmit}>
              Add Relation
            </button>
          </div>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Profile Card */}
          <div className="bg-sky-50 rounded-2xl p-6 text-center ">
            <h2 className="text-2xl font-semibold mb-2">Madonna sebastian</h2>
            {/* <p className="text-green-400 text-sm mb-4">Premium User</p> */}

            <div className="flex justify-center ">
              <div className="w-72 h-72 rounded-full bg-gradient-to-br from-gray-600 to-gray-800 p-3">
                <img
                  src={ProfileImg}
                  className="rounded-full w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Bio & Details */}
          <div className="bg-sky-50 rounded-2xl p-6">
            <h3 className="font-semibold mb-4">Bio & other details</h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-6 text-lg">
              <Detail label="First Name" value="Madonna" />
              <Detail label="Last Name" value="sebastian" />
              <Detail label="Email" value="Madonna@gmail.com" />
              <Detail label="Phone Number" value="0987654321" />
              <Detail label="Date of Birth" value="1/10/1992" />
              <Detail label="City" value="Kozhikode" />
              <Detail label="Country" value="India" />

              <div>
                <p className="text-gray-400">Status</p>
                <span className="inline-flex items-center gap-2 text-green-400 text-sm mt-1">
                  <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                  Online
                </span>
              </div>
            </div>

            {/* Tags */}
            <div className="mt-5 flex gap-2 flex-wrap">
              {["#Drill", "#Melancholic", "#Rap-US"].map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 text-xs bg-sky-400 rounded-full"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

function Detail({ label, value }) {
  return (
    <div className="min-w-0">
      <p className="text-gray-400">{label}</p>
      <p className="font-medium break-all sm:break-normal">{value}</p>
    </div>
  );
}
