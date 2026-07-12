import { useNavigate } from "react-router-dom";
import "./DoctorList.css";

function DoctorList() {

  const navigate = useNavigate();

  const doctors = [
    {
      id: 1,
      name: "Dr. Rajesh Kumar",
      specialization: "Cardiologist",
      hospital: "Apollo Hospital"
    },
    {
      id: 2,
      name: "Dr. Priya Sharma",
      specialization: "Dermatologist",
      hospital: "CARE Hospital"
    },
    {
      id: 3,
      name: "Dr. Arun Reddy",
      specialization: "Orthopedic",
      hospital: "AIG Hospital"
    },
    {
      id: 4,
      name: "Dr. Sneha Rao",
      specialization: "Neurologist",
      hospital: "Yashoda Hospital"
    }
  ];


  return (

    <div className="doctor-list-page">


      <div className="doctor-title">

        <h1>👨‍⚕️ Available Doctors</h1>

        <p>
          Choose the best doctor for your health needs
        </p>

      </div>



      <div className="doctor-cards">


      {doctors.map((doctor)=>(


        <div className="doctor-card" key={doctor.id}>


          <div className="doctor-icon">
            👨‍⚕️
          </div>


          <h2>
            {doctor.name}
          </h2>


          <p>
            <b>Specialization:</b><br/>
            {doctor.specialization}
          </p>


          <p>
            <b>Hospital:</b><br/>
            {doctor.hospital}
          </p>


          <button
          onClick={() => navigate(`/doctor/${doctor.id}`)}
          >
            View Profile
          </button>


        </div>


      ))}


      </div>


    </div>

  );
}

export default DoctorList;