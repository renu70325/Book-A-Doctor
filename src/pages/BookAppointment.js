import React, { useState } from "react";
import { db } from "../firebase";
import { collection, addDoc } from "firebase/firestore";
import { useNavigate,useLocation } from "react-router-dom";
import "./BookAppointment.css";

function BookAppointment() {

  const navigate = useNavigate();
  const location = useLocation();

  const [patientName, setPatientName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [doctorName, setDoctorName] = useState(
  location.state?.doctorName || ""
);
  const [specialization, setSpecialization] = useState(
  location.state?.specialization || ""
);
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [symptoms, setSymptoms] = useState("");

  const handleBooking = async () => {

    if (
      !patientName ||
      !email ||
      !phone ||
      !doctorName ||
      !specialization ||
      !date ||
      !time ||
      !symptoms
    ) {
      alert("Please fill all fields");
      return;
    }

    try {

      await addDoc(collection(db, "appointments"), {
        patientName,
        email,
        phone,
        doctorName,
        specialization,
        date,
        time,
        symptoms,
        status: "Booked",
      });

      alert("Appointment Booked Successfully!");

      navigate("/my-appointments");

    } catch (error) {
      console.error(error);
      alert("Error booking appointment");
    }
  };

  return (
    <div className="booking-page">
      <div className="booking-card">

        <div className="booking-icon">📅</div>

        <h1>Book Appointment</h1>

        <p>Fill your details and schedule your doctor visit</p>

        <input
          type="text"
          placeholder="Patient Name"
          value={patientName}
          onChange={(e) => setPatientName(e.target.value)}
        />

        <input
          type="email"
          placeholder="Email Address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="text"
          placeholder="Phone Number"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />

        <input
          type="text"
          placeholder="Doctor Name"
          value={doctorName}
          onChange={(e) => setDoctorName(e.target.value)}
        />

        <select
          value={specialization}
          onChange={(e) => setSpecialization(e.target.value)}
        >
          <option value="">Select Specialization</option>
          <option>Cardiologist</option>
          <option>Neurologist</option>
          <option>Orthopedic</option>
          <option>Dermatologist</option>
          <option>Pediatrician</option>
          <option>Gynecologist</option>
        </select>

        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />

        <select
          value={time}
          onChange={(e) => setTime(e.target.value)}
        >
          <option value="">Select Time</option>
          <option>09:00 AM</option>
          <option>10:00 AM</option>
          <option>11:00 AM</option>
          <option>02:00 PM</option>
          <option>03:00 PM</option>
          <option>04:00 PM</option>
        </select>

        <textarea
          placeholder="Describe your symptoms"
          value={symptoms}
          onChange={(e) => setSymptoms(e.target.value)}
        />

        <button onClick={handleBooking}>
          Confirm Appointment
        </button>

      </div>
    </div>
  );
}

export default BookAppointment;