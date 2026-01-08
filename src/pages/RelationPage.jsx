import { useState } from "react";
import { FaPlus } from "react-icons/fa6";
import Dropdown from "../components/Relative_Dropdown";
import Logo from "../assets/Images/Relative_Logo.png";
import AppSidebar from "../components/AppSidebar";
import { MdEmail } from "react-icons/md";
import { IoCall } from "react-icons/io5";

const RelationPage = () => {
  const [relatives, setRelatives] = useState([]); 
  const [showForm, setShowForm] = useState(false);

  const [name, setName] = useState("");
  const [relation, setRelation] = useState("");
  const [photo, setPhoto] = useState(null);

  // Handle image upload
  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => setPhoto(reader.result);
    reader.readAsDataURL(file);
  };

  // Submit relative
  const handleSubmit = () => {
    if (!name || !relation) return alert("Please fill all details");

    const newRelative = {
      id: Date.now(),
      name,
      relation,
      photo,
    };

    setRelatives([...relatives, newRelative]);

    // Reset form
    setName("");
    setRelation("");
    setPhoto(null);
    setShowForm(false);
  };

  return (
    <div className="flex min-h-screen w-full">
      <AppSidebar />
      <div className="flex-1 transition-all duration-300  bg-[#cadeed] p-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          {/* <img src={Logo} alt="" className="w-10 sm:w-14 mb-6" /> */}
          <div></div>
          <h2 className="text-2xl font-bold mb-6 text-center sm:block">
            Add Your Relatives
          </h2>
          <div className="flex gap-4">
            <button
              type="submit"
              onClick={() => setShowForm(true)}
              className="flex gap-1 items-center bg-green-500 px-2 py-0.5 mb-6 rounded-lg 
                hover:bg-green-400  
                transition-all duration-300 cursor-pointer"
            >
              <FaPlus className="text-lg mt-0.5 cursor-pointer" />
              Add Relation
            </button>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {relatives.map((r) => (
            <div
              key={r.id}
              className="relative bg-gradient-to-br from-slate-900 to-slate-800 
                      text-white rounded-2xl p-4 sm:p-5 shadow-lg 
                        min-h-[16 0px] hover:scale-[0.98] transition-all duration-300"
            >
              {/* Avatar */}
              <img
                src={r.photo || "https://via.placeholder.com/150"}
                alt={r.name}
                className="absolute  right-3 
             w-10 h-10 sm:w-12 sm:h-12
             rounded-full object-cover 
             border-2 border-gray-400"
              />

              {/* Name + Badge */}
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-base sm:text-lg font-semibold truncate max-w-[140px]">
                  {r.name}
                </h3>
                <span className="bg-green-600 text-xs px-2 py-0.5 rounded-full">
                  {r.relation}
                </span>
              </div>

              {/* Subtitle */}
              <p className="text-sm text-gray-400 mt-1">Family Member</p>

              {/* Divider */}
              <div className="border-t border-white/10 my-4" />

              {/* Actions */}
              <div className="grid grid-cols-2 text-center text-sm">
                <button
                  className="flex items-center justify-center gap-2 py-2 text-gray-400 hover:text-white
                     hover:bg-white/10 rounded-bl-xl border-r transition"
                >
                  <MdEmail className="text-xl" />
                  <span className="hidden sm:block">Email</span>
                </button>

                <button
                  className="flex items-center justify-center gap-2 py-2 text-gray-400 hover:text-white
                     hover:bg-white/10 rounded-br-xl transition"
                >
                  <IoCall className="text-xl" />
                  <span className="hidden sm:block">Call</span>
                </button>
              </div>
            </div>
          ))}

          {/* Plus Card */}
          <div
            onClick={() => setShowForm(true)}
            className="bg-white border-2 border-dashed rounded-2xl 
             flex items-center justify-center cursor-pointer
             hover:bg-gray-50 transition 
             min-h-[160px]"
          >
            <span className="text-4xl text-gray-400">+</span>
          </div>
        </div>

        {/* Add Relative Form */}
        {showForm && (
          <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
            <div className="bg-white w-96 rounded-xl p-6 shadow-lg animate-scaleIn">
              <h3 className="text-xl font-semibold mb-4 text-center">
                Add Relative
              </h3>

              {/* Image Preview */}
              <div className="flex justify-center mb-4">
                <img
                  src={photo || "https://via.placeholder.com/150"}
                  alt="Preview"
                  className="w-24 h-24 rounded-full object-cover border"
                />
              </div>

              {/* Upload */}
              <input
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="mb-3 w-full py-1 px-2 rounded-lg cursor-pointer border "
              />

              {/* Name */}
              <input
                type="text"
                placeholder="Relative Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full border p-2 rounded-lg mb-3"
              />

              {/* Relation */}
              <Dropdown value={relation} onChange={setRelation} />

              {/* <select
              value={relation}
              onChange={(e) => setRelation(e.target.value)}
              className="w-full border p-2 rounded-lg mb-4"
            >
              <option value="">Select Relation</option>
              <option>Father</option>
              <option>Mother</option>
              <option>Brother</option>
              <option>Sister</option>
              <option>Grandfather</option>
              <option>Grandmother</option>
              <option>Uncle</option>
              <option>Aunt</option>
              <option>Cousin</option>
              <option>Friend</option>
            </select> */}

              {/* Actions */}
              <div className="flex gap-3">
                <button
                  onClick={handleSubmit}
                  className="flex-1 bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
                >
                  Add
                </button>
                <button
                  onClick={() => setShowForm(false)}
                  className="flex-1 bg-gray-200 py-2 rounded hover:bg-gray-300"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
      {/* Relative Cards */}
      {/* <div className="bg-sky-100 rounded-lg p-3 w-80 h-48 flex justify-between gap-3">
            <div>
              <div className="flex items-center gap-3">
                <h2 className="font-semibold ">Madonna Sebastian</h2>
                <span className="bg-green-700/90 px-2 h-6  text-sm font-medium text-green-400 rounded-full">
                  Online
                </span>
              </div>
              <span>Father</span>
            </div>
            <img src={Logo} alt=""  className="w-15 h-15"/>
          </div> */}
    </div>
  );
};

export default RelationPage;
