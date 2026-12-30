
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Signup() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleSignup = (e) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    const user = {
      name,
      email,
      password
    };

    const existingUsers = JSON.parse(
      localStorage.getItem("users") || "[]"
    );

    const emailExists = existingUsers.some(
      (item) => item.email === email
    );

    if (emailExists) {
      alert("This email is already registered!");
      return;
    }

    existingUsers.push(user);

    localStorage.setItem(
      "users",
      JSON.stringify(existingUsers)
    );

    localStorage.setItem("user", JSON.stringify(user));

    alert("Account Created Successfully!");

    navigate("/login");
  };

  return (
    <div className="auth-container">
      <div className="auth-image">
        <div className="auth-image-content">
          <h1>Start Your Journey</h1>
          <p>
            Create your account and discover
            amazing places around the world.
          </p>
        </div>
      </div>

      <div className="auth-form-section">
        <form className="auth-form" onSubmit={handleSignup}>
          <h2>Create Account</h2>
          <p>Join us and explore the world.</p>

          <label>Full Name</label>
          <input
            type="text"
            placeholder="Enter your full name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <label>Email Address</label>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label>Password</label>
          <input
            type="password"
            placeholder="Create password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            minLength="6"
          />

          <label>Confirm Password</label>
          <input
            type="password"
            placeholder="Confirm password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
          />

          <button type="submit" className="auth-button">
            Create Account
          </button>

          <p className="auth-link">
            Already have an account?
            <Link to="/login"> Login</Link>
          </p>
        </form>
      </div>
    </div>
  );
}

export default Signup;
