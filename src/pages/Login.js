import React, { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";
import { useNavigate, Link } from "react-router-dom";
import "./Login.css";
import Doctor7 from "../assets/Doctor7.png";

function Login() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleLogin = async () => {

    try {

      await signInWithEmailAndPassword(
        auth,
        email,
        password
      );

      navigate("/Doctor-list");

    } catch (error) {

      alert(error.message);

    }

  };

  return (

    <div className="login-page">

      <div className="login-left">

        <img src={Doctor7} alt="Doctors" />

      </div>

      <div className="login-right">

        <div className="login-card">

          <h1>Welcome Back 👋</h1>

          <p>
            Login to continue your healthcare journey.
          </p>

          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e)=>setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e)=>setPassword(e.target.value)}
          />

          <button onClick={handleLogin}>
            Login
          </button>

          <p className="register-text">
            Don't have an account?
            <Link to="/register"> Register</Link>
          </p>

        </div>

      </div>

    </div>

  );

}

export default Login;