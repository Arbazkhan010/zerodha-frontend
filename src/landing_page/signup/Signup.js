import { useState } from "react";
import axios from "axios";

import { useNavigate } from "react-router-dom";

function Signup() {
  const navigate =useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");


  const [message, setMessage] = useState("");
  const [type, setType] = useState("");

  const handleSignup = async () => {

  // 🔴 Validation
      if (!email || !password) {
        setType("danger");
        setMessage("Please enter email and password");
        return;
      }

      if (!email.includes("@")) {
        setType("danger");
        setMessage("Enter a valid email");
        return;
      }

      if (password.length < 6) {
        setType("danger");
        setMessage("Password must be at least 6 characters");
        return;
      }

      try {
        // 🟢 API Call
        const res = await axios.post(
          `${process.env.REACT_APP_API_URL}/register`,
          {
            email,
            password,
          }
        );

        // 🟢 Success
        setType("success");
        setMessage("Signup successful!");

        // Optional: clear fields
        setEmail("");
        setPassword("");

        // 🔁 Redirect to login after delay
        setTimeout(() => {
          navigate("/login");
        }, 1500);

      } catch (err) {
        console.log(err);

        // 🔴 Error handling
        setType("danger");
        setMessage(
          err.response?.data?.message || "Signup failed"
        );
      }
   };

  return (
    <div className="container-fluid mt-5 mb-5">
      <div className="card p-4 shadow mx-auto" style={{ maxWidth: "400px" }}>
        <h2 className="text-center mb-3">Sign Up</h2>

        {/* ✅ Bootstrap Alert (same as login) */}
        {message && (
          <div className={`alert alert-${type}`} role="alert">
            {message}
          </div>
        )}

        <input
          type="email"
          className="form-control mb-3"
          placeholder="Enter Email"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          className="form-control mb-3"
          placeholder="Enter Password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button className="btn btn-primary w-100" onClick={handleSignup}>
          Register
        </button>
      </div>
    </div>
  );
}

export default Signup;