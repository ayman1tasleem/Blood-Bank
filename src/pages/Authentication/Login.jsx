import { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../../firebase";
import { Link, useNavigate } from "react-router-dom";
import "./Form.css";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      // 1. Wait for Firebase authentication to finish and capture the result
      const userCredential = await signInWithEmailAndPassword(
        auth,
        email,
        password
      );
      const user = userCredential.user;

      // 2. Redirect based on the user's email
      if (user.email === "aymantasleem@gmail.com") {
        navigate("/dashboard");
      } else {
        navigate("/");
      }
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <div className="container">
      <div className="form-card">
        <h2>Welcome Back</h2>
        <p className="subtitle">Login to your account</p>

        <form style={{ width: "100%" }} onSubmit={handleLogin}>
          <input
            type="email"
            placeholder="Enter your Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Enter your Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button type="submit">Login</button>
        </form>

        <p className="bottom-text">
          Don't have an account?
          <Link to="/signup"> Signup</Link>
        </p>

        <Link className="home-link" to="/">
          ← Back to Home
        </Link>
      </div>
    </div>
  );
}

export default Login;
