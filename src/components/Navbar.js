import React from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar(){

return(
<nav className="navbar">

<div className="logo">
🏥 DocCare
</div>

<div className="nav-links">

<Link to="/">Home</Link>
<Link to="/patient-dashboard">Dashboard</Link>
<Link to="/doctor-list">Doctors</Link>
<Link to="/my-appointments">Appointments</Link>
<Link to="/login">Logout</Link>

</div>

</nav>
);

}

export default Navbar;