import { useState } from "react";
import axios from "axios";
import {useNavigate} from "react-router-dom";

function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [message, setMessage] = useState("");
  const [type, setType] = useState(""); // success or danger

    const handleLogin = async () => {
     
        if (!email || !password) {
          setType("danger");
          setMessage("Please enter email and password");
          return;
        }

      try {
        const res = await axios.post(
          `${process.env.REACT_APP_API_URL}/login`,
          {
            email,
            password,
          }
        );

        localStorage.setItem("token", res.data.token);

        setType("success");
        setMessage("Login successful!");

        setTimeout(() => {
          navigate("/dashboard");
        }, 1500);

      } catch (err) {
        setType("danger");
        setMessage("Invalid credentials!");
      }
    };

  return (
    <div className="container-fluid mt-5 mb-5">
      <div className="card p-4 shadow mx-auto" style={{ maxWidth: "400px" }}>
        <h2 className="text-center mb-3">Sign In</h2>

      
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

        <button className="btn btn-success w-100" onClick={handleLogin}>
          Login
        </button>
      </div>
    </div>
  );
}

export default Login;