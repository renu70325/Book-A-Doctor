import React, { useEffect, useState } from "react";
import { db } from "../firebase";
import {
  collection,
  getDocs,
  deleteDoc,
  doc,
} from "firebase/firestore";
import "./MyAppointments.css";


function MyAppointments() {

  const [appointments, setAppointments] = useState([]);


  useEffect(() => {

    const fetchAppointments = async () => {

      const querySnapshot = await getDocs(
        collection(db, "appointments")
      );


      const data = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));


      setAppointments(data);

    };


    fetchAppointments();

  }, []);



  const handleCancel = async (id) => {

    try {

      await deleteDoc(
        doc(db, "appointments", id)
      );


      setAppointments(
        appointments.filter(
          (appointment) => appointment.id !== id
        )
      );


      alert("Appointment Cancelled Successfully!");

    } catch(error){

      console.log(error);
      alert("Error cancelling appointment");

    }

  };



  return (

    <div className="appointments-page">


      <div className="appointments-header">

        <h1>📅 My Appointments</h1>

        <p>
          Manage your doctor appointments
        </p>

      </div>



      <div className="appointments-container">


      {appointments.length === 0 ? (

        <div className="empty-card">
          No appointments found
        </div>

      ) : (

        appointments.map((appointment)=>(


          <div 
          className="appointment-card"
          key={appointment.id}
          >


            <div className="patient-icon">
              👤
            </div>


           <h3>👤 {appointment.patientName}</h3>

<p>📧 {appointment.email}</p>

<p>📞 {appointment.phone}</p>

<p>👨‍⚕️ Doctor: {appointment.doctorName}</p>

<p>🩺 {appointment.specialization}</p>

<p>📅 Date: {appointment.date}</p>

<p>⏰ Time: {appointment.time}</p>

<p>📝 Symptoms: {appointment.symptoms}</p>

<span className="status">
  🟢 {appointment.status}
</span>


            <button
            onClick={() => handleCancel(appointment.id)}
            >
              Cancel Appointment
            </button>


          </div>


        ))

      )}


      </div>


    </div>

  );

}


export default MyAppointments;