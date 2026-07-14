import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Footer from "./components/Footer";
import Login from "./pages/Login";
import Register from "./pages/Register";
import PatientDashboard from "./pages/PatientDashboard";
import DoctorList from "./pages/DoctorList";
import BookAppointment from "./pages/BookAppointment";
import DoctorProfile from "./pages/DoctorProfile";
import MyAppointments from "./pages/MyAppointments";
import DoctorDashboard from "./pages/DoctorDashboard";
import AdminDashboard from "./pages/AdminDashboard";
import Navbar from "./components/Navbar";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
  <Route path="/" element={<Home />} />
  <Route path="/login" element={<Login />} />
  <Route path="/register" element={<Register />} />
  <Route path="/patient-dashboard" element={<PatientDashboard />} />
  <Route path="/doctor-list" element={<DoctorList />} />
  <Route path="/book-appointment" element={<BookAppointment />} />
  <Route path="/doctor/:id" element={<DoctorProfile />} />
  <Route path="/my-appointments" element={<MyAppointments />} />
  <Route path="/doctor-dashboard" element={<DoctorDashboard />} />
  <Route path="/admin-dashboard" element={<AdminDashboard />} />
</Routes>
      <Footer/>
    </BrowserRouter>
  );
}

export default App;