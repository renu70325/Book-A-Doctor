import React, { useState } from "react";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";
import { useNavigate, Link } from "react-router-dom";
import "./Register.css";


function Register() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();


  const handleRegister = async () => {

    try {

      await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );

      alert("Registration Successful");

      navigate("/");


    } catch(error){

      alert(error.message);

    }

  };


  return (

    <div className="register-page">


      <div className="register-card">


        <div className="register-icon">
          🏥
        </div>


        <h1>
          Create Account
        </h1>


        <p>
          Register for Doctor Appointment System
        </p>



        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e)=>setEmail(e.target.value)}
        />



        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e)=>setPassword(e.target.value)}
        />



        <button onClick={handleRegister}>
          Register
        </button>



        <p>
          Already have an account?{" "}
          <Link to="/">
            Login Here
          </Link>
        </p>


      </div>


    </div>

  );

}


export default Register;