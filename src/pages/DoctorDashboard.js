import React, { useEffect, useState } from "react";
import { db } from "../firebase";
import {
  collection,
  getDocs,
  updateDoc,
  doc
} from "firebase/firestore";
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
  const handleStatus = async (id, status) => {
  try {

    await updateDoc(doc(db, "appointments", id), {
      status: status,
    });

    setAppointments(
      appointments.map((appointment) =>
        appointment.id === id
          ? { ...appointment, status }
          : appointment
      )
    );

    alert(`Appointment ${status}`);

  } catch (error) {
    console.log(error);
  }
};


  return (

    <div className="doctor-dashboard">

      <div className="doctor-header">
        <h1>👨‍⚕️ Welcome Doctor</h1>

<p>Manage appointments, review patient details, and provide better healthcare.</p>
      </div>


      <div className="stat-card">
  <h2>{appointments.length}</h2>
  <p>Total Appointments</p>
</div>

<div className="stat-card">
  <h2>👨‍⚕️</h2>
  <p>Available Today</p>
</div>

<div className="stat-card">
  <h2>⭐ 4.9</h2>
  <p>Doctor Rating</p>
</div>

<div className="stat-card">
  <h2>10+</h2>
  <p>Years Experience</p>
</div>

      <div className="appointment-container">

      {appointments.length === 0 ? (

        <p className="empty">
          No appointments found.
        </p>

      ) : (

        appointments.map((appointment)=>(

          <div className="appointment-card" key={appointment.id}>

            <h3>👤 {appointment.patientName}</h3>

<p>📧 {appointment.email}</p>

<p>📞 {appointment.phone}</p>

<p>👨‍⚕️ {appointment.doctorName}</p>

<p>🩺 {appointment.specialization}</p>

<p>📅 {appointment.date}</p>

<p>⏰ {appointment.time}</p>

<p>📝 {appointment.symptoms}</p>

<p className="status">
  {appointment.status || "Pending"}
</p>

            <button className="accept-btn" onClick={() => handleStatus(appointment.id, "Accepted")}>
              Accept
            </button>

            <button
  className="reject-btn"
  onClick={() => handleStatus(appointment.id, "Rejected")}
>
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