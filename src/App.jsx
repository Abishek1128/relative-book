import { Routes, Route } from "react-router-dom"
import Login from "./pages/Login"
import Signup from "./pages/Signup"
import PhotoUpload from "./pages/PhotoUpload"
import Profile from "./pages/Profile"
import Sidebar from "./components/Sidebar"
// import AddRelation from "./pages/Relations"
import RelationPage from "./pages/RelationPage"

function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/photo-upload" element={<PhotoUpload />} />
      <Route path="/profile" element={<Profile />} />
      {/* <Route path="/add-relation" element={<AddRelation />} /> */}
      {/* <Route path="/profile" element={<ProfilePage />} /> */}
      <Route path="/add" element={<RelationPage />} />

      <Route path="/chats" element={<div>Chats</div>} />
      <Route path="/calls" element={<div>Calls</div>} />
      <Route path="/relatives" element={<RelationPage />} />
      <Route path="/settings" element={<div>Settings</div>} />

      


    </Routes>
  )
}

export default App
