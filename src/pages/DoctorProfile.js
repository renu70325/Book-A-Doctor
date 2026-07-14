import { useParams, useNavigate } from "react-router-dom";
import "./DoctorProfile.css";
import Doctor1 from "../assets/Doctor1.png";
import Doctor2 from "../assets/Doctor2.png";
import Doctor3 from "../assets/Doctor3.png";
import Doctor4 from "../assets/Doctor4.png";

const doctors = [
  {
    id: 1,
    name: "Dr. Rajesh Kumar",
    specialization: "Cardiologist",
    experience: "10+ Years",
    fee: "₹500",
    hospital: "Apollo Hospital",
    rating: "4.9",
    qualification: "MBBS, MD",
    image: Doctor1,
  },
  {
    id: 2,
    name: "Dr. Priya Sharma",
    specialization: "Dermatologist",
    experience: "8+ Years",
    fee: "₹400",
    hospital: "Care Hospital",
    rating: "4.8",
    qualification: "MBBS, MD",
    image: Doctor2,
  },
  {
    id: 3,
    name: "Dr. Arun Reddy",
    specialization: "Orthopedic",
    experience: "12+ Years",
    fee: "₹600",
    hospital: "Aster Hospital",
    rating: "4.9",
    qualification: "MBBS, MS",
    image: Doctor3,
  },
  {
    id: 4,
    name: "Dr. Sneha Rao",
    specialization: "Neurologist",
    experience: "15+ Years",
    fee: "₹700",
    hospital: "KIMS Hospital",
    rating: "5.0",
    qualification: "MBBS, DM",
    image: Doctor4,
  },
];


function DoctorProfile() {

  const { id } = useParams();
  const navigate = useNavigate();


  const doctor = doctors.find(
    (doc) => doc.id === Number(id)
  );


  if (!doctor) {
    return <h2>Doctor Not Found</h2>;
  }


  return (

    <div className="profile-page">


      <div className="profile-card">


        <div className="doctor-avatar">
  <img src={doctor.image} alt={doctor.name} />
</div>


        <h1>
          {doctor.name}
        </h1>


        <h3>
          {doctor.specialization}
        </h3>


        <div className="details">


          <p>⭐ <b>Rating:</b> {doctor.rating}</p>

<p>🎓 <b>Qualification:</b> {doctor.qualification}</p>

<p>💼 <b>Experience:</b> {doctor.experience}</p>

<p>🏥 <b>Hospital:</b> {doctor.hospital}</p>

<p>💰 <b>Consultation Fee:</b> {doctor.fee}</p>

<p>🕒 <b>Available:</b> Mon - Sat (10:00 AM - 6:00 PM)</p>
        </div>
        <div className="about-doctor">
  <h3>About Doctor</h3>

  <p>
    {doctor.name} is an experienced {doctor.specialization} who has
    successfully treated thousands of patients with compassionate care
    and modern medical practices.
  </p>
</div>



        <button
        className="book-btn"
        onClick={() =>
  navigate("/book-appointment", {
    state: {
      doctorName: doctor.name,
      specialization: doctor.specialization,
    },
  })
}
        >
          📅 Book Appointment
        </button>


      </div>


    </div>

  );

}


export default DoctorProfile;