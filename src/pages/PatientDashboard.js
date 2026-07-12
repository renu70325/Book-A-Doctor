import React from "react";
import { signOut } from "firebase/auth";
import { auth } from "../firebase";
import { useNavigate } from "react-router-dom";
import "./PatientDashboard.css";

function PatientDashboard() {

  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await signOut(auth);
      alert("Logout Successful");
      navigate("/");
    } catch (error) {
      alert(error.message);
    }
  };


  return (

    <div className="patient-dashboard">

      <div className="welcome-card">

        <h1>🏥 Patient Dashboard</h1>

        <h3>
          Welcome to Doctor Appointment System
        </h3>

        <p>
          Book appointments with trusted doctors easily.
        </p>

      </div>



      <div className="action-container">


        <div className="action-card">

          <h2>👨‍⚕️ Find Doctors</h2>

          <p>
            Search doctors by specialization
            and view profiles.
          </p>

          <button 
          onClick={() => navigate("/doctors")}
          >
            Search Doctors
          </button>

        </div>



        <div className="action-card">

          <h2>📅 Appointments</h2>

          <p>
            Check your booked appointments
            and status.
          </p>

          <button 
          onClick={() => navigate("/my-appointments")}
          >
            My Appointments
          </button>

        </div>


      </div>



      <button 
      className="logout-btn"
      onClick={handleLogout}
      >
        Logout
      </button>


    </div>

  );
}

export default PatientDashboard;