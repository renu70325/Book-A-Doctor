import { useParams, useNavigate } from "react-router-dom";
import "./DoctorProfile.css";

const doctors = [
  {
    id: 1,
    name: "Dr. Rajesh Kumar",
    specialization: "Cardiologist",
    experience: "10 Years",
    fee: "₹500",
  },
  {
    id: 2,
    name: "Dr. Priya Sharma",
    specialization: "Dermatologist",
    experience: "8 Years",
    fee: "₹400",
  },
  {
    id: 3,
    name: "Dr. Arun Reddy",
    specialization: "Orthopedic",
    experience: "12 Years",
    fee: "₹600",
  },
  {
    id: 4,
    name: "Dr. Sneha Rao",
    specialization: "Neurologist",
    experience: "15 Years",
    fee: "₹700",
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
          👨‍⚕️
        </div>


        <h1>
          {doctor.name}
        </h1>


        <h3>
          {doctor.specialization}
        </h3>


        <div className="details">


          <p>
            ⭐ <b>Experience:</b> {doctor.experience}
          </p>


          <p>
            💰 <b>Consultation Fee:</b> {doctor.fee}
          </p>


          <p>
            🏥 <b>Available for Consultation</b>
          </p>


        </div>



        <button
        className="book-btn"
        onClick={() => navigate("/book-appointment")}
        >
          📅 Book Appointment
        </button>


      </div>


    </div>

  );

}


export default DoctorProfile;