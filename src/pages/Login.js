import React, { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase.js";
import { useNavigate, Link } from "react-router-dom";
import "./Login.css";


function Login() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();


  const handleLogin = async () => {

    try {

      const userCredential =
        await signInWithEmailAndPassword(
          auth,
          email,
          password
        );


      console.log(userCredential.user);

      navigate("/patient-dashboard");


    } catch(error){

      alert(error.message);

    }

  };



  return (

    <div className="login-page">


      <div className="login-card">


        <div className="login-icon">
          🏥
        </div>


        <h1>
          Doctor Appointment System
        </h1>


        <p>
          Login to book your doctor appointment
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



        <button onClick={handleLogin}>
          Login
        </button>



        <p>
          New User?{" "}
          <Link to="/register">
            Register Here
          </Link>
        </p>


      </div>


    </div>

  );

}


export default Login;