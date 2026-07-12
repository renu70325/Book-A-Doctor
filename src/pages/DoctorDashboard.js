import React, { useEffect, useState } from "react";
import { db } from "../firebase";
import { collection, getDocs } from "firebase/firestore";
import "./DoctorDashboard.css";

function DoctorDashboard() {

  const [appointments, setAppointments] = useState([]);

  useEffect(() => {

    const fetchAppointments = async () => {
      try {

        const querySnapshot = await getDocs(
          collection(db, "appointments")
        );

        const data = querySnapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));

        setAppointments(data);

      } catch (error) {
        console.error("Firestore Error:", error);
      }
    };

    fetchAppointments();

  }, []);


  return (

    <div className="doctor-dashboard">

      <div className="doctor-header">
        <h1>👨‍⚕️ Doctor Dashboard</h1>
        <p>Manage your patient appointments easily</p>
      </div>


      <div className="stats-container">

        <div className="stat-card">
          <h2>{appointments.length}</h2>
          <p>Total Appointments</p>
        </div>


        <div className="stat-card">
          <h2>✔</h2>
          <p>Available</p>
        </div>

      </div>



      <h2 className="section-title">
        📅 Appointments
      </h2>


      <div className="appointment-container">

      {appointments.length === 0 ? (

        <p className="empty">
          No appointments found.
        </p>

      ) : (

        appointments.map((appointment)=>(

          <div className="appointment-card" key={appointment.id}>

            <h3>
              👤 {appointment.patientName || "Patient"}
            </h3>

            <p>
              📅 Date: {appointment.date}
            </p>

            <p>
              ⏰ Time: {appointment.time}
            </p>


            <button className="accept-btn">
              Accept
            </button>

            <button className="reject-btn">
              Reject
            </button>

          </div>

        ))

      )}

      </div>

    </div>

  );
}

export default DoctorDashboard;