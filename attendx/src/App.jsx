import React, { useState } from "react";
import "./App.css";

function App() {
  const [isSignup, setIsSignup] = useState(false);
  const [role, setRole] = useState("Student");
  const [showPassword, setShowPassword] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (isSignup && form.password !== form.confirmPassword) {
      alert("Passwords do not match.");
      return;
    }

    alert(
      `${isSignup ? "Account created" : "Signed in"} as ${role}`
    );
  };

  return (
    <div className="auth-page">

      {/* LEFT SIDE */}
      <section className="brand-section">
        <div className="brand-logo">
          <div className="logo-box">A</div>
          <span>AttendX</span>
        </div>

        <div className="brand-content">
          <p className="eyebrow">SMART ATTENDANCE</p>

          <h1>
            Attendance
            <br />
            made <span>simple.</span>
          </h1>

          <p className="brand-description">
            A modern attendance management platform designed for
            students, teachers and administrators.
          </p>
        </div>

        <div className="brand-footer">
          <span>Secure</span>
          <b>•</b>
          <span>Reliable</span>
          <b>•</b>
          <span>Simple</span>
        </div>
      </section>

      {/* RIGHT SIDE */}
      <section className="form-section">

        <div className="auth-container">

          <div className="auth-header">
            <h2>
              {isSignup ? "Create your account" : "Welcome back"}
            </h2>

            <p>
              {isSignup
                ? "Create your account to get started."
                : "Sign in to continue to your dashboard."}
            </p>
          </div>

          <form onSubmit={handleSubmit}>

            {/* ROLE */}
            <label className="field-label">Account type</label>

            <div className="role-selector">

              <button
                type="button"
                className={`role-card ${
                  role === "Student" ? "active" : ""
                }`}
                onClick={() => setRole("Student")}
              >
                <span className="role-icon">🎓</span>
                <span>Student</span>
              </button>

              <button
                type="button"
                className={`role-card ${
                  role === "Teacher" ? "active" : ""
                }`}
                onClick={() => setRole("Teacher")}
              >
                <span className="role-icon">🧑‍🏫</span>
                <span>Teacher</span>
              </button>

              <button
                type="button"
                className={`role-card ${
                  role === "Admin" ? "active" : ""
                }`}
                onClick={() => setRole("Admin")}
              >
                <span className="role-icon">⚙</span>
                <span>Admin</span>
              </button>

            </div>

            {/* NAME - SIGNUP ONLY */}
            {isSignup && (
              <>
                <label className="field-label">Full name</label>

                <input
                  type="text"
                  name="name"
                  placeholder="Enter your full name"
                  value={form.name}
                  onChange={handleChange}
                  required
                />
              </>
            )}

            {/* EMAIL */}
            <label className="field-label">Email address</label>

            <input
              type="email"
              name="email"
              placeholder="you@example.com"
              value={form.email}
              onChange={handleChange}
              required
            />

            {/* PASSWORD */}
            <div className="password-label">
              <label className="field-label">Password</label>

              {!isSignup && (
                <button
                  type="button"
                  className="forgot-password"
                  onClick={() => alert("Password reset coming soon.")}
                >
                  Forgot password?
                </button>
              )}
            </div>

            <div className="password-wrapper">

              <input
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="Enter your password"
                value={form.password}
                onChange={handleChange}
                required
              />

              <button
                type="button"
                className="show-password"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? "Hide" : "Show"}
              </button>

            </div>

            {/* CONFIRM PASSWORD */}
            {isSignup && (
              <>
                <label className="field-label">
                  Confirm password
                </label>

                <input
                  type="password"
                  name="confirmPassword"
                  placeholder="Confirm your password"
                  value={form.confirmPassword}
                  onChange={handleChange}
                  required
                />
              </>
            )}

            {/* SUBMIT */}
            <button type="submit" className="submit-button">
              {isSignup ? "Create account" : "Sign in"}
            </button>

          </form>

          {/* SWITCH LOGIN/SIGNUP */}
          <div className="switch-auth">

            <span>
              {isSignup
                ? "Already have an account?"
                : "Don't have an account?"}
            </span>

            <button
              type="button"
              onClick={() => setIsSignup(!isSignup)}
            >
              {isSignup ? "Sign in" : "Create account"}
            </button>

          </div>

          {!isSignup && (
            <p className="demo-text">
              Demo mode — enter any email and password
            </p>
          )}

        </div>

      </section>

    </div>
  );
}

export default App;