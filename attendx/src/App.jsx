import React, { useState } from "react";
import "./App.css";

/* =========================
   LOGIN / SIGNUP
========================= */

function AuthPage({ onLogin }) {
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

    if (role === "Student") {
      onLogin();
    } else {
      alert(`${role} portal will be added in the next step.`);
    }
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

          <p className="eyebrow">
            SMART ATTENDANCE
          </p>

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
              {isSignup
                ? "Create your account"
                : "Welcome back"}
            </h2>

            <p>
              {isSignup
                ? "Create your account to get started."
                : "Sign in to continue to your dashboard."}
            </p>

          </div>

          <form onSubmit={handleSubmit}>

            <label className="field-label">
              Account type
            </label>

            <div className="role-selector">

              {["Student", "Teacher", "Admin"].map((item) => (

                <button
                  key={item}
                  type="button"
                  className={`role-card ${
                    role === item ? "active" : ""
                  }`}
                  onClick={() => setRole(item)}
                >

                  <span className="role-icon">
                    {item === "Student"
                      ? "🎓"
                      : item === "Teacher"
                      ? "🧑‍🏫"
                      : "⚙"}
                  </span>

                  <span>{item}</span>

                </button>

              ))}

            </div>

            {isSignup && (
              <>
                <label className="field-label">
                  Full name
                </label>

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

            <label className="field-label">
              Email address
            </label>

            <input
              type="email"
              name="email"
              placeholder="you@example.com"
              value={form.email}
              onChange={handleChange}
              required
            />

            <div className="password-label">

              <label className="field-label">
                Password
              </label>

              {!isSignup && (
                <button
                  type="button"
                  className="forgot-password"
                  onClick={() =>
                    alert("Password reset is frontend-only for now.")
                  }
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
                onClick={() =>
                  setShowPassword(!showPassword)
                }
              >
                {showPassword ? "Hide" : "Show"}
              </button>

            </div>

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

            <button
              type="submit"
              className="submit-button"
            >
              {isSignup
                ? "Create account"
                : "Sign in"}
            </button>

          </form>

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
              {isSignup
                ? "Sign in"
                : "Create account"}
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


/* =========================
   STUDENT PORTAL
========================= */

function StudentPortal({ onLogout }) {

  const [activePage, setActivePage] = useState("Dashboard");

  const navigation = [
    {
      name: "Dashboard",
      icon: "▦",
    },
    {
      name: "My Attendance",
      icon: "◉",
    },
    {
      name: "Notices",
      icon: "▱",
    },
    {
      name: "Profile",
      icon: "♙",
    },
  ];

  return (
    <div className="student-app">

      {/* SIDEBAR */}
      <aside className="sidebar">

        <div className="sidebar-logo">

          <div className="sidebar-logo-box">
            A
          </div>

          <span>AttendX</span>

        </div>

        <div className="sidebar-menu">

          <p className="menu-title">
            MENU
          </p>

          {navigation.map((item) => (

            <button
              key={item.name}
              className={`sidebar-item ${
                activePage === item.name
                  ? "selected"
                  : ""
              }`}
              onClick={() =>
                setActivePage(item.name)
              }
            >

              <span className="sidebar-icon">
                {item.icon}
              </span>

              <span>{item.name}</span>

            </button>

          ))}

          <button
            className="sidebar-item logout-item"
            onClick={onLogout}
          >
            <span className="sidebar-icon">
              ⇥
            </span>

            <span>Logout</span>
          </button>

        </div>

        <div className="sidebar-bottom">

          <div className="mini-profile">

            <div className="avatar">
              B
            </div>

            <div>
              <strong>
                Bishwash Dhakal
              </strong>

              <small>
                Student
              </small>
            </div>

          </div>

        </div>

      </aside>


      {/* MAIN CONTENT */}
      <main className="dashboard-main">

        {/* TOPBAR */}
        <header className="topbar">

          <button className="mobile-menu">
            ☰
          </button>

          <div className="topbar-right">

            <button className="notification-button">
              ♧
              <span className="notification-dot"></span>
            </button>

            <div className="top-profile">

              <div className="avatar small-avatar">
                B
              </div>

              <div className="top-profile-name">
                <strong>
                  Student
                </strong>

                <span>
                  ▾
                </span>
              </div>

            </div>

          </div>

        </header>


        {/* PAGE */}
        <div className="dashboard-content">

          {activePage === "Dashboard" && (
            <DashboardHome />
          )}

          {activePage === "My Attendance" && (
            <AttendancePage />
          )}

          {activePage === "Notices" && (
            <NoticesPage />
          )}

          {activePage === "Profile" && (
            <ProfilePage />
          )}

        </div>

      </main>

    </div>
  );
}


/* =========================
   DASHBOARD
========================= */

function DashboardHome() {

  const subjects = [
    {
      name: "DBMS",
      percentage: 92,
    },
    {
      name: "Java",
      percentage: 87,
    },
    {
      name: "Operating Systems",
      percentage: 91,
    },
    {
      name: "Mathematics",
      percentage: 85,
    },
    {
      name: "Web Technology",
      percentage: 90,
    },
  ];

  const notices = [
    {
      title: "Internal Exam Schedule",
      date: "22 Aug 2026",
    },
    {
      title: "Workshop on Web Development",
      date: "24 Aug 2026",
    },
    {
      title: "College Holiday on 27 Aug",
      date: "26 Aug 2026",
    },
  ];

  return (
    <>

      <div className="page-heading">

        <div>
          <h1>
            Dashboard
          </h1>

          <p>
            Welcome back, Bishwash 👋
          </p>
        </div>

      </div>


      {/* STATISTICS */}
      <div className="dashboard-grid">

        {/* OVERALL ATTENDANCE */}
        <section className="dashboard-card attendance-card">

          <div className="card-title">
            <span>
              Overall Attendance
            </span>
          </div>

          <div className="attendance-content">

            <div>
              <h2>
                89%
              </h2>

              <span className="good-label">
                Very Good
              </span>
            </div>

            <div className="attendance-ring">

              <div className="ring-inner">
                89%
              </div>

            </div>

          </div>

        </section>


        {/* ATTENDANCE SUMMARY */}
        <section className="dashboard-card summary-card">

          <SummaryRow
            dotClass="green-dot"
            label="Present"
            value="40"
          />

          <SummaryRow
            dotClass="red-dot"
            label="Absent"
            value="5"
          />

          <SummaryRow
            dotClass="gray-dot"
            label="Total Classes"
            value="45"
          />

        </section>


        {/* SUBJECT ATTENDANCE */}
        <section className="dashboard-card subject-card">

          <div className="card-header">

            <h3>
              Subject-wise Attendance
            </h3>

          </div>

          <div className="subject-list">

            {subjects.map((subject) => (

              <div
                className="subject-row"
                key={subject.name}
              >

                <span className="subject-name">
                  {subject.name}
                </span>

                <div className="progress-container">

                  <div
                    className={`progress-bar ${
                      subject.percentage >= 90
                        ? "excellent"
                        : "average"
                    }`}
                    style={{
                      width: `${subject.percentage}%`,
                    }}
                  ></div>

                </div>

                <span className="percentage">
                  {subject.percentage}%
                </span>

              </div>

            ))}

          </div>

          <button className="view-all-button">
            View all →
          </button>

        </section>


        {/* NOTICES */}
        <section className="dashboard-card notices-card">

          <div className="card-header">

            <h3>
              Recent Notices
            </h3>

          </div>

          <div className="notice-list">

            {notices.map((notice) => (

              <div
                className="notice-row"
                key={notice.title}
              >

                <div className="notice-icon">
                  ▱
                </div>

                <div className="notice-information">

                  <strong>
                    {notice.title}
                  </strong>

                  <span>
                    {notice.date}
                  </span>

                </div>

              </div>

            ))}

          </div>

          <button className="view-all-button">
            View all →
          </button>

        </section>

      </div>


      {/* BOTTOM AREA */}
      <div className="bottom-grid">

        {/* ATTENDANCE TABLE */}
        <section className="dashboard-card table-card">

          <div className="card-header">

            <h3>
              Recent Attendance
            </h3>

          </div>

          <div className="attendance-table-wrapper">

            <table>

              <thead>
                <tr>
                  <th>Date</th>
                  <th>Subject</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>

                <tr>
                  <td>28 Aug 2026</td>
                  <td>DBMS</td>
                  <td>
                    <span className="status present">
                      Present
                    </span>
                  </td>
                </tr>

                <tr>
                  <td>27 Aug 2026</td>
                  <td>Java</td>
                  <td>
                    <span className="status present">
                      Present
                    </span>
                  </td>
                </tr>

                <tr>
                  <td>26 Aug 2026</td>
                  <td>Mathematics</td>
                  <td>
                    <span className="status absent">
                      Absent
                    </span>
                  </td>
                </tr>

              </tbody>

            </table>

          </div>

        </section>


        {/* TOASTS */}
        <section className="dashboard-card alerts-card">

          <div className="card-header">

            <h3>
              Toast / Alerts
            </h3>

          </div>

          <div className="alert success-alert">

            <span>
              ✓
            </span>

            <strong>
              Attendance saved successfully!
            </strong>

            <button>
              ×
            </button>

          </div>

          <div className="alert error-alert">

            <span>
              !
            </span>

            <strong>
              Something went wrong!
            </strong>

            <button>
              ×
            </button>

          </div>

        </section>

      </div>

    </>
  );
}


/* =========================
   SUMMARY ROW
========================= */

function SummaryRow({
  dotClass,
  label,
  value,
}) {

  return (
    <div className="summary-row">

      <div className="summary-label">

        <span className={`summary-dot ${dotClass}`}>
        </span>

        <span>
          {label}
        </span>

      </div>

      <strong>
        {value}
      </strong>

    </div>
  );
}


/* =========================
   ATTENDANCE PAGE
========================= */

function AttendancePage() {

  const records = [
    ["28 Aug 2026", "DBMS", "Present"],
    ["27 Aug 2026", "Java", "Present"],
    ["26 Aug 2026", "Mathematics", "Absent"],
    ["25 Aug 2026", "Web Technology", "Present"],
    ["24 Aug 2026", "Operating Systems", "Present"],
    ["23 Aug 2026", "DBMS", "Present"],
  ];

  return (
    <>

      <div className="page-heading">

        <div>
          <h1>
            My Attendance
          </h1>

          <p>
            Track your attendance records.
          </p>
        </div>

      </div>

      <div className="attendance-summary-cards">

        <div className="large-stat-card">
          <span>Overall Attendance</span>
          <strong>89%</strong>
          <small>Very Good</small>
        </div>

        <div className="large-stat-card">
          <span>Present</span>
          <strong>40</strong>
          <small>Classes attended</small>
        </div>

        <div className="large-stat-card">
          <span>Absent</span>
          <strong>5</strong>
          <small>Classes missed</small>
        </div>

      </div>

      <section className="dashboard-card full-table-card">

        <div className="card-header">
          <h3>
            Attendance History
          </h3>
        </div>

        <div className="attendance-table-wrapper">

          <table>

            <thead>
              <tr>
                <th>Date</th>
                <th>Subject</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>

              {records.map((record, index) => (

                <tr key={index}>

                  <td>{record[0]}</td>

                  <td>{record[1]}</td>

                  <td>
                    <span
                      className={`status ${
                        record[2] === "Present"
                          ? "present"
                          : "absent"
                      }`}
                    >
                      {record[2]}
                    </span>
                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      </section>

    </>
  );
}


/* =========================
   NOTICES PAGE
========================= */

function NoticesPage() {

  const notices = [
    "Internal Exam Schedule",
    "Workshop on Web Development",
    "College Holiday on 27 Aug",
    "Assignment Submission Reminder",
    "Project Presentation Schedule",
  ];

  return (
    <>

      <div className="page-heading">

        <h1>
          Notices
        </h1>

        <p>
          Important announcements from your college.
        </p>

      </div>

      <div className="notice-page-list">

        {notices.map((notice, index) => (

          <div
            className="full-notice"
            key={notice}
          >

            <div className="full-notice-icon">
              ▱
            </div>

            <div>

              <h3>
                {notice}
              </h3>

              <p>
                Please check the latest announcement
                for more information.
              </p>

              <span>
                {22 + index} Aug 2026
              </span>

            </div>

          </div>

        ))}

      </div>

    </>
  );
}


/* =========================
   PROFILE PAGE
========================= */

function ProfilePage() {

  return (
    <>

      <div className="page-heading">

        <h1>
          Profile
        </h1>

        <p>
          Manage your student information.
        </p>

      </div>

      <section className="dashboard-card profile-card">

        <div className="profile-header">

          <div className="profile-avatar">
            B
          </div>

          <div>

            <h2>
              Bishwash Dhakal
            </h2>

            <p>
              Student
            </p>

          </div>

        </div>

        <div className="profile-information">

          <div>
            <span>Email</span>
            <strong>
              student@example.com
            </strong>
          </div>

          <div>
            <span>Class</span>
            <strong>
              BCA 1st Semester
            </strong>
          </div>

          <div>
            <span>Roll Number</span>
            <strong>
              01
            </strong>
          </div>

          <div>
            <span>Section</span>
            <strong>
              A
            </strong>
          </div>

        </div>

      </section>

    </>
  );
}


/* =========================
   MAIN APP
========================= */

function App() {

  const [loggedIn, setLoggedIn] = useState(false);

  if (!loggedIn) {
    return (
      <AuthPage
        onLogin={() => setLoggedIn(true)}
      />
    );
  }

  return (
    <StudentPortal
      onLogout={() => setLoggedIn(false)}
    />
  );
}

export default App;