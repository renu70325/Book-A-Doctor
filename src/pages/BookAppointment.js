import { db } from "../firebase";
import { collection, addDoc } from "firebase/firestore";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./BookAppointment.css";

function BookAppointment() {

  const navigate = useNavigate();

  const [patientName, setPatientName] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");


  const handleBooking = async () => {

    if (!patientName || !date || !time) {
      alert("Please fill all fields");
      return;
    }


    try {

      await addDoc(collection(db, "appointments"), {
        patientName,
        date,
        time,
      });


      alert("Appointment Booked Successfully!");

      navigate("/patient-dashboard");


      setPatientName("");
      setDate("");
      setTime("");


    } catch(error){

      console.error(error);
      alert("Error booking appointment");

    }

  };



  return (

    <div className="booking-page">


      <div className="booking-card">


        <div className="booking-icon">
          📅
        </div>


        <h1>
          Book Appointment
        </h1>


        <p>
          Fill your details and schedule your doctor visit
        </p>



        <input
          type="text"
          placeholder="Patient Name"
          value={patientName}
          onChange={(e)=>setPatientName(e.target.value)}
        />



        <input
          type="date"
          value={date}
          onChange={(e)=>setDate(e.target.value)}
        />



        <input
          type="time"
          value={time}
          onChange={(e)=>setTime(e.target.value)}
        />



        <button onClick={handleBooking}>
          Confirm Appointment
        </button>


      </div>


    </div>

  );

}


export default BookAppointment;