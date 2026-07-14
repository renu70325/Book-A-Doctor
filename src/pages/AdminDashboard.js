import React, { useEffect, useState } from "react";
import { db } from "../firebase";
import {
  collection,
  getDocs,
  deleteDoc,
  doc,
} from "firebase/firestore";
import "./AdminDashboard.css";


function AdminDashboard() {

  const [appointments, setAppointments] = useState([]);


  useEffect(() => {
    fetchAppointments();
  }, []);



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



  const handleDelete = async (id) => {

    await deleteDoc(
      doc(db, "appointments", id)
    );


    setAppointments(
      appointments.filter(
        (appointment) => appointment.id !== id
      )
    );


    alert("Appointment Deleted");

  };



  return (

    <div className="admin-dashboard">


      <div className="admin-header">

        <h1>🏥 Admin Dashboard</h1>

        <p>
          Manage doctor appointments and patient records
        </p>

      </div>



      <div className="stats-container">

  <div className="stats-card">
    <h2>{appointments.length}</h2>
    <p>Total Appointments</p>
  </div>

  <div className="stats-card">
    <h2>6</h2>
    <p>Total Doctors</p>
  </div>

  <div className="stats-card">
    <h2>{appointments.length}</h2>
    <p>Total Patients</p>
  </div>

  <div className="stats-card">
    <h2>🟢</h2>
    <p>System Active</p>
  </div>

</div>



      <h2 className="appointment-title">
        📋 All Appointments
      </h2>



      <div className="admin-appointments">


      {appointments.length === 0 ? (

        <div className="empty">
          No appointments available
        </div>

      ) : (

        appointments.map((appointment)=>(


          <div 
          className="admin-card"
          key={appointment.id}
          >


            <div className="stats-container">

  <div className="stats-card">
    <h2>{appointments.length}</h2>
    <p>Total Appointments</p>
  </div>

  <div className="stats-card">
    <h2>6</h2>
    <p>Total Doctors</p>
  </div>

  <div className="stats-card">
    <h2>{appointments.length}</h2>
    <p>Total Patients</p>
  </div>

  <div className="stats-card">
    <h2>🟢</h2>
    <p>System Active</p>
  </div>

</div>


            <p>
              ⏰ Time: {appointment.time}
            </p>



           <button
className="delete-btn"
onClick={() => handleDelete(appointment.id)}
>
🗑 Delete Appointment
</button>

          </div>


        ))

      )}


      </div>


    </div>

  );

}


export default AdminDashboard;