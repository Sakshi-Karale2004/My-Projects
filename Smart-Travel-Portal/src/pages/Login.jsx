
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  
const handleLogin = (e) => {
  e.preventDefault();

  const savedUser = JSON.parse(
    localStorage.getItem("user")
  );

  if (!savedUser) {
    alert("Please create an account first!");
    return;
  }

  if (
    email === savedUser.email &&
    password === savedUser.password
  ) {
    localStorage.setItem("isLoggedIn", "true");

    navigate("/", {
      state: { message: "Login Successful! Welcome Back." }
    });

  } else {
    alert("Invalid Email or Password!");
  }
};


  return (
    <div className="auth-container">
      <div className="auth-image">
        <div className="auth-image-content">
          <h1>Explore The World</h1>
          <p>
            Discover beautiful destinations and
            make unforgettable memories.
          </p>
        </div>
      </div>

      <div className="auth-form-section">
        <form className="auth-form" onSubmit={handleLogin}>
          <h2>Welcome Back!</h2>
          <p>Login to continue your journey.</p>

          <label>Email Address</label>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label>Password</label>
          <div className="password-field">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>

          <button type="submit" className="auth-button">
            Login
          </button>

          <p className="auth-link">
            Don't have an account?
            <Link to="/signup"> Sign Up</Link>
          </p>
        </form>
      </div>
    </div>
  );
}

export default Login;
