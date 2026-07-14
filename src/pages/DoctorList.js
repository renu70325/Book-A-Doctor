import React, { useState } from "react";
import "./DoctorList.css";
import { Link } from "react-router-dom";

import Doctor1 from "../assets/Doctor1.png";
import Doctor2 from "../assets/Doctor2.png";
import Doctor3 from "../assets/Doctor3.png";
import Doctor4 from "../assets/Doctor4.png";
import Doctor5 from "../assets/Doctor5.png";
import Gynic2 from "../assets/Gynic2.png";

function DoctorList() {
  const [search, setSearch] = useState("");

  const doctors = [
  {
    id: 1,
    name: "Dr. Arjun Sharma",
    specialization: "Cardiologist",
    experience: "10+ Years",
    image: Doctor1,
  },
  {
    id: 2,
    name: "Dr. Nivetha Kumar",
    specialization: "Neurologist",
    experience: "8+ Years",
    image: Doctor2,
  },
  {
    id: 3,
    name: "Dr. Sunitha Bhargav",
    specialization: "Orthopedic",
    experience: "12+ Years",
    image: Doctor3,
  },
  {
    id: 4,
    name: "Dr. Priya Reddy",
    specialization: "Dermatologist",
    experience: "7+ Years",
    image: Doctor4,
  },
  {
    id: 5,
    name: "Dr. Sneha Patel",
    specialization: "Pediatrician",
    experience: "9+ Years",
    image: Doctor5,
  },
  {
    id: 6,
    name: "Dr. Ananya Gupta",
    specialization: "Gynecologist",
    experience: "11+ Years",
    image: Gynic2,
  },
];

  return (
    <div className="doctor-page">

      <h1>Meet Our Specialists</h1>

      <p>
        Choose your doctor and book an appointment easily.
       
      </p>

      <input
  className="search"
  type="text"
  placeholder="🔍 Search Doctor or Specialization..."
  value={search}
  onChange={(e) => setSearch(e.target.value)}
/>

      <div className="doctor-container">

        {doctors.filter((doctor) => {
          return (
            doctor.name.toLowerCase().includes(search.toLowerCase()) ||
            doctor.specialization.toLowerCase().includes(search.toLowerCase())
          );
        }).map((doctor) => (
          <div className="doctor-card" key={doctor.id}>

            <img src={doctor.image} alt={doctor.name} />

<h2>{doctor.name}</h2>

<h4>{doctor.specialization}</h4>

<p>⭐ 4.9 | {doctor.experience} Experience</p>

<button>
 <Link
  to="/book-appointment"
  state={{
    doctorName: doctor.name,
    specialization: doctor.specialization,
  }}
>
  <button>Book Appointment</button>
</Link></button>

          </div>
        ))}

      </div>

    </div>
  );
}

export default DoctorList;