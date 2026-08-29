import AdminDashboard from "./assets/AdminDashboard.jsx";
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

    onLogin(role);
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
/* =====================================================
   TEACHER PORTAL
===================================================== */

function TeacherPortal({ onLogout }) {
  const [activePage, setActivePage] = useState("Dashboard");

  const navigation = [
    {
      name: "Dashboard",
      icon: "▦",
    },
    {
      name: "My Classes",
      icon: "▤",
    },
    {
      name: "Mark Attendance",
      icon: "✓",
    },
    {
      name: "Attendance Records",
      icon: "◫",
    },
    {
      name: "Assignments",
      icon: "▣",
    },
    {
      name: "Leave Notes",
      icon: "◌",
    },
    {
      name: "Notices",
      icon: "▱",
    },
  ];

  const renderPage = () => {
    switch (activePage) {
      case "Dashboard":
        return (
          <TeacherDashboard
            setActivePage={setActivePage}
          />
        );

      case "My Classes":
        return <TeacherClasses />;

      case "Mark Attendance":
        return <MarkAttendance />;

      case "Attendance Records":
        return <TeacherAttendanceRecords />;

      case "Assignments":
        return <Assignments />;

      case "Leave Notes":
        return <LeaveNotes />;

      case "Notices":
        return <TeacherNotices />;

      default:
        return null;
    }
  };

  return (
    <div className="teacher-app">

      {/* SIDEBAR */}
      <aside className="teacher-sidebar">

        <div className="teacher-logo">

          <div className="teacher-logo-box">
            A
          </div>

          <span>AttendX</span>

        </div>

        <div className="teacher-menu">

          <p className="teacher-menu-title">
            MENU
          </p>

          {navigation.map((item) => (
            <button
              key={item.name}
              className={`teacher-nav-item ${
                activePage === item.name
                  ? "active"
                  : ""
              }`}
              onClick={() =>
                setActivePage(item.name)
              }
            >

              <span className="teacher-nav-icon">
                {item.icon}
              </span>

              <span>{item.name}</span>

            </button>
          ))}

        </div>

        <div className="teacher-sidebar-bottom">

          <div className="teacher-user">

            <div className="teacher-avatar">
              T
            </div>

            <div>
              <strong>
                Teacher
              </strong>

              <small>
                Faculty
              </small>
            </div>

          </div>

          <button
            className="teacher-logout"
            onClick={onLogout}
          >
            ⇥
            <span>Logout</span>
          </button>

        </div>

      </aside>


      {/* MAIN */}
      <main className="teacher-main">

        {/* TOPBAR */}
        <header className="teacher-topbar">

          <div className="teacher-topbar-left">
            <button className="teacher-mobile-menu">
              ☰
            </button>
          </div>

          <div className="teacher-topbar-right">

            <button className="teacher-notification">
              ♧
              <span></span>
            </button>

            <div className="teacher-profile-mini">

              <div className="teacher-avatar small">
                T
              </div>

              <strong>
                Teacher
              </strong>

              <span>⌄</span>

            </div>

          </div>

        </header>

        <div className="teacher-content">
          {renderPage()}
        </div>

      </main>

    </div>
  );
}


/* =====================================================
   TEACHER DASHBOARD
===================================================== */

function TeacherDashboard({ setActivePage }) {

  const schedule = [
    {
      time: "08:00 AM",
      className: "BCA 1st Sem",
      subject: "DBMS",
      room: "Lab 1",
    },
    {
      time: "11:00 AM",
      className: "BCA 2nd Sem",
      subject: "Java",
      room: "Lab 2",
    },
    {
      time: "01:00 PM",
      className: "BCA 3rd Sem",
      subject: "Operating Systems",
      room: "Lab 3",
    },
  ];

  return (
    <>
      <div className="teacher-page-heading">

        <h1>Dashboard</h1>

        <p>
          Good morning, Teacher 👋
        </p>

      </div>


      {/* STAT CARDS */}
      <div className="teacher-stat-grid">

        <div className="teacher-stat-card">

          <div className="stat-icon green">
            ▤
          </div>

          <span>My Classes</span>

          <strong>5</strong>

        </div>

        <div className="teacher-stat-card">

          <div className="stat-icon blue">
            ◷
          </div>

          <span>Today's Classes</span>

          <strong>3</strong>

        </div>

        <div className="teacher-stat-card">

          <div className="stat-icon orange">
            !
          </div>

          <span>Pending Attendance</span>

          <strong>2</strong>

        </div>

      </div>


      {/* TODAY'S SCHEDULE */}
      <section className="teacher-panel">

        <div className="teacher-panel-header">

          <div>
            <h2>Today's Schedule</h2>
            <p>Your classes for today</p>
          </div>

        </div>

        <div className="teacher-table-wrapper">

          <table className="teacher-table">

            <thead>

              <tr>
                <th>Time</th>
                <th>Class</th>
                <th>Subject</th>
                <th>Room</th>
                <th>Action</th>
              </tr>

            </thead>

            <tbody>

              {schedule.map((item) => (

                <tr key={item.time}>

                  <td>{item.time}</td>

                  <td>
                    <strong>
                      {item.className}
                    </strong>
                  </td>

                  <td>{item.subject}</td>

                  <td>{item.room}</td>

                  <td>

                    <button
                      className="small-green-button"
                      onClick={() =>
                        setActivePage(
                          "Mark Attendance"
                        )
                      }
                    >
                      Mark
                    </button>

                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      </section>


      {/* QUICK ACTIONS */}
      <section className="teacher-panel">

        <div className="teacher-panel-header">

          <div>
            <h2>Quick Actions</h2>
            <p>Frequently used tools</p>
          </div>

        </div>

        <div className="quick-action-grid">

          <button
            onClick={() =>
              setActivePage("Mark Attendance")
            }
            className="quick-action"
          >

            <div className="quick-action-icon">
              ✓
            </div>

            <div>
              <strong>
                Mark Attendance
              </strong>

              <span>
                Take today's attendance
              </span>
            </div>

          </button>


          <button
            onClick={() =>
              setActivePage(
                "Attendance Records"
              )
            }
            className="quick-action"
          >

            <div className="quick-action-icon">
              ◫
            </div>

            <div>
              <strong>
                Attendance Records
              </strong>

              <span>
                View attendance history
              </span>
            </div>

          </button>


          <button
            onClick={() =>
              setActivePage("Assignments")
            }
            className="quick-action"
          >

            <div className="quick-action-icon">
              ▣
            </div>

            <div>
              <strong>
                Assignments
              </strong>

              <span>
                Create and manage assignments
              </span>
            </div>

          </button>


          <button
            onClick={() =>
              setActivePage("Leave Notes")
            }
            className="quick-action"
          >

            <div className="quick-action-icon">
              ◌
            </div>

            <div>
              <strong>
                Leave Notes
              </strong>

              <span>
                Review student leave requests
              </span>
            </div>

          </button>

        </div>

      </section>

    </>
  );
}


/* =====================================================
   MY CLASSES
===================================================== */

function TeacherClasses() {

  const classes = [
    {
      name: "BCA 1st Semester",
      subject: "Database Management System",
      students: 40,
      schedule: "Mon • Wed • Fri",
    },
    {
      name: "BCA 2nd Semester",
      subject: "Java Programming",
      students: 38,
      schedule: "Tue • Thu",
    },
    {
      name: "BCA 3rd Semester",
      subject: "Operating Systems",
      students: 42,
      schedule: "Mon • Thu",
    },
    {
      name: "BCA 1st Semester",
      subject: "Web Technology",
      students: 40,
      schedule: "Tue • Fri",
    },
  ];

  return (
    <>
      <div className="teacher-page-heading">

        <h1>My Classes</h1>

        <p>
          Classes and subjects assigned to you.
        </p>

      </div>

      <div className="class-card-grid">

        {classes.map((item, index) => (

          <div
            className="class-card"
            key={index}
          >

            <div className="class-card-top">

              <div className="class-icon">
                ▤
              </div>

              <span>
                {item.students} Students
              </span>

            </div>

            <h2>
              {item.name}
            </h2>

            <p>
              {item.subject}
            </p>

            <div className="class-card-footer">

              <span>
                ◷ {item.schedule}
              </span>

              <button>
                View Class
              </button>

            </div>

          </div>

        ))}

      </div>
    </>
  );
}


/* =====================================================
   MARK ATTENDANCE
===================================================== */

function MarkAttendance() {

  const [className, setClassName] =
    useState("BCA 1st Semester");

  const [subject, setSubject] =
    useState("DBMS");

  const [date, setDate] =
    useState("2026-08-29");

  const [students, setStudents] = useState([
    {
      id: 1,
      name: "Bishwash Dhakal",
      roll: "01",
      status: "Present",
    },
    {
      id: 2,
      name: "Ram Sharma",
      roll: "02",
      status: "Present",
    },
    {
      id: 3,
      name: "Sita Thapa",
      roll: "03",
      status: "Absent",
    },
    {
      id: 4,
      name: "Hari Nepal",
      roll: "04",
      status: "Present",
    },
    {
      id: 5,
      name: "Anil KC",
      roll: "05",
      status: "Late",
    },
    {
      id: 6,
      name: "Pooja Yadav",
      roll: "06",
      status: "Present",
    },
  ]);

  const updateStatus = (id, status) => {

    setStudents(
      students.map((student) =>
        student.id === id
          ? { ...student, status }
          : student
      )
    );
  };

  const saveAttendance = () => {

    alert(
      `Attendance saved for ${className} - ${subject}`
    );
  };

  return (
    <>
      <div className="teacher-page-heading">

        <h1>Mark Attendance</h1>

        <p>
          Dashboard &nbsp;›&nbsp; Mark Attendance
        </p>

      </div>


      {/* FILTERS */}
      <section className="teacher-panel attendance-form-panel">

        <div className="attendance-filters">

          <div>
            <label>Class</label>

            <select
              value={className}
              onChange={(e) =>
                setClassName(e.target.value)
              }
            >
              <option>
                BCA 1st Semester
              </option>

              <option>
                BCA 2nd Semester
              </option>

              <option>
                BCA 3rd Semester
              </option>
            </select>
          </div>


          <div>
            <label>Subject</label>

            <select
              value={subject}
              onChange={(e) =>
                setSubject(e.target.value)
              }
            >
              <option>DBMS</option>
              <option>Java</option>
              <option>Operating Systems</option>
              <option>Web Technology</option>
            </select>
          </div>


          <div>
            <label>Date</label>

            <input
              type="date"
              value={date}
              onChange={(e) =>
                setDate(e.target.value)
              }
            />
          </div>

        </div>

      </section>


      {/* STUDENTS */}
      <section className="teacher-panel">

        <div className="teacher-panel-header">

          <div>

            <h2>
              Students
            </h2>

            <p>
              {students.length} students
            </p>

          </div>

        </div>

        <div className="teacher-table-wrapper">

          <table className="teacher-table">

            <thead>

              <tr>
                <th>#</th>
                <th>Student Name</th>
                <th>Roll No.</th>
                <th>Attendance</th>
              </tr>

            </thead>

            <tbody>

              {students.map((student) => (

                <tr key={student.id}>

                  <td>
                    {student.id}
                  </td>

                  <td>
                    <strong>
                      {student.name}
                    </strong>
                  </td>

                  <td>
                    {student.roll}
                  </td>

                  <td>

                    <select
                      className={`attendance-select ${student.status.toLowerCase()}`}
                      value={student.status}
                      onChange={(e) =>
                        updateStatus(
                          student.id,
                          e.target.value
                        )
                      }
                    >
                      <option>
                        Present
                      </option>

                      <option>
                        Absent
                      </option>

                      <option>
                        Late
                      </option>
                    </select>

                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>


        <div className="attendance-actions">

          <button className="cancel-button">
            Cancel
          </button>

          <button
            className="save-button"
            onClick={saveAttendance}
          >
            Save Attendance
          </button>

        </div>

      </section>

    </>
  );
}


/* =====================================================
   ATTENDANCE RECORDS
===================================================== */

function TeacherAttendanceRecords() {

  const records = [
    ["28 Aug 2026", "BCA 1st Sem", "DBMS", 38, 2],
    ["27 Aug 2026", "BCA 2nd Sem", "Java", 35, 3],
    ["27 Aug 2026", "BCA 3rd Sem", "OS", 40, 2],
    ["26 Aug 2026", "BCA 1st Sem", "DBMS", 36, 4],
    ["25 Aug 2026", "BCA 2nd Sem", "Java", 37, 1],
  ];

  return (
    <>
      <div className="teacher-page-heading">

        <h1>
          Attendance Records
        </h1>

        <p>
          Review previously recorded attendance.
        </p>

      </div>


      <section className="teacher-panel">

        <div className="record-filters">

          <select>
            <option>All Classes</option>
            <option>BCA 1st Semester</option>
            <option>BCA 2nd Semester</option>
          </select>

          <select>
            <option>All Subjects</option>
            <option>DBMS</option>
            <option>Java</option>
            <option>Operating Systems</option>
          </select>

          <input
            type="date"
          />

        </div>


        <div className="teacher-table-wrapper">

          <table className="teacher-table">

            <thead>

              <tr>
                <th>Date</th>
                <th>Class</th>
                <th>Subject</th>
                <th>Present</th>
                <th>Absent</th>
                <th>Action</th>
              </tr>

            </thead>

            <tbody>

              {records.map(
                (record, index) => (

                  <tr key={index}>

                    <td>{record[0]}</td>

                    <td>{record[1]}</td>

                    <td>{record[2]}</td>

                    <td>
                      <span className="badge-present">
                        {record[3]}
                      </span>
                    </td>

                    <td>
                      <span className="badge-absent">
                        {record[4]}
                      </span>
                    </td>

                    <td>
                      <button className="view-button">
                        View
                      </button>
                    </td>

                  </tr>

                )
              )}

            </tbody>

          </table>

        </div>

      </section>
    </>
  );
}


/* =====================================================
   ASSIGNMENTS
===================================================== */

function Assignments() {

  const [showForm, setShowForm] =
    useState(false);

  const [assignments, setAssignments] =
    useState([
      {
        title:
          "Database Normalization Assignment",
        className:
          "BCA 1st Semester",
        subject: "DBMS",
        due: "30 Aug 2026",
        submitted: 32,
        total: 40,
      },
      {
        title:
          "Java Inheritance Assignment",
        className:
          "BCA 2nd Semester",
        subject: "Java",
        due: "02 Sep 2026",
        submitted: 25,
        total: 38,
      },
      {
        title:
          "Process Management",
        className:
          "BCA 3rd Semester",
        subject: "Operating Systems",
        due: "05 Sep 2026",
        submitted: 30,
        total: 42,
      },
    ]);

  const [newAssignment, setNewAssignment] =
    useState({
      title: "",
      className: "BCA 1st Semester",
      subject: "DBMS",
      due: "",
      description: "",
    });

  const createAssignment = (e) => {

    e.preventDefault();

    const assignment = {
      ...newAssignment,
      submitted: 0,
      total: 40,
    };

    setAssignments([
      assignment,
      ...assignments,
    ]);

    setNewAssignment({
      title: "",
      className: "BCA 1st Semester",
      subject: "DBMS",
      due: "",
      description: "",
    });

    setShowForm(false);
  };

  return (
    <>
      <div className="teacher-page-heading">

        <div>

          <h1>Assignments</h1>

          <p>
            Create and manage class assignments.
          </p>

        </div>

        <button
          className="primary-action-button"
          onClick={() =>
            setShowForm(!showForm)
          }
        >
          + Create Assignment
        </button>

      </div>


      {showForm && (

        <section className="teacher-panel assignment-form">

          <h2>
            Create Assignment
          </h2>

          <form onSubmit={createAssignment}>

            <div className="form-two-columns">

              <div>
                <label>
                  Class
                </label>

                <select
                  value={newAssignment.className}
                  onChange={(e) =>
                    setNewAssignment({
                      ...newAssignment,
                      className:
                        e.target.value,
                    })
                  }
                >
                  <option>
                    BCA 1st Semester
                  </option>

                  <option>
                    BCA 2nd Semester
                  </option>

                  <option>
                    BCA 3rd Semester
                  </option>
                </select>
              </div>


              <div>
                <label>
                  Subject
                </label>

                <select
                  value={newAssignment.subject}
                  onChange={(e) =>
                    setNewAssignment({
                      ...newAssignment,
                      subject:
                        e.target.value,
                    })
                  }
                >
                  <option>DBMS</option>
                  <option>Java</option>
                  <option>Operating Systems</option>
                  <option>Web Technology</option>
                </select>
              </div>

            </div>


            <label>
              Assignment Title
            </label>

            <input
              type="text"
              placeholder="Enter assignment title"
              value={newAssignment.title}
              onChange={(e) =>
                setNewAssignment({
                  ...newAssignment,
                  title: e.target.value,
                })
              }
              required
            />


            <label>
              Description
            </label>

            <textarea
              placeholder="Write assignment instructions..."
              value={newAssignment.description}
              onChange={(e) =>
                setNewAssignment({
                  ...newAssignment,
                  description:
                    e.target.value,
                })
              }
            />


            <label>
              Due Date
            </label>

            <input
              type="date"
              value={newAssignment.due}
              onChange={(e) =>
                setNewAssignment({
                  ...newAssignment,
                  due: e.target.value,
                })
              }
              required
            />


            <div className="form-actions">

              <button
                type="button"
                className="cancel-button"
                onClick={() =>
                  setShowForm(false)
                }
              >
                Cancel
              </button>

              <button
                type="submit"
                className="save-button"
              >
                Create Assignment
              </button>

            </div>

          </form>

        </section>

      )}


      <div className="assignment-grid">

        {assignments.map(
          (assignment, index) => (

            <div
              className="assignment-card"
              key={index}
            >

              <div className="assignment-icon">
                ▣
              </div>

              <div className="assignment-content">

                <span className="assignment-subject">
                  {assignment.className} •{" "}
                  {assignment.subject}
                </span>

                <h2>
                  {assignment.title}
                </h2>

                <p>
                  Complete the assigned task
                  before the deadline.
                </p>

                <div className="assignment-meta">

                  <span>
                    Due: {assignment.due}
                  </span>

                  <span>
                    {assignment.submitted}/
                    {assignment.total} submitted
                  </span>

                </div>

                <div className="assignment-progress">

                  <div
                    style={{
                      width: `${
                        (assignment.submitted /
                          assignment.total) *
                        100
                      }%`,
                    }}
                  ></div>

                </div>

              </div>

              <div className="assignment-actions">

                <button>
                  View
                </button>

                <button>
                  Edit
                </button>

              </div>

            </div>

          )
        )}

      </div>

    </>
  );
}


/* =====================================================
   LEAVE NOTES
===================================================== */

function LeaveNotes() {

  const [leaves, setLeaves] =
    useState([
      {
        id: 1,
        student: "Bishwash Dhakal",
        className: "BCA 1st Sem",
        date: "29 Aug 2026",
        reason: "Medical appointment",
        status: "Pending",
      },
      {
        id: 2,
        student: "Ram Sharma",
        className: "BCA 1st Sem",
        date: "30 Aug 2026",
        reason: "Family function",
        status: "Approved",
      },
      {
        id: 3,
        student: "Sita Thapa",
        className: "BCA 2nd Sem",
        date: "31 Aug 2026",
        reason: "Personal work",
        status: "Pending",
      },
      {
        id: 4,
        student: "Hari Nepal",
        className: "BCA 3rd Sem",
        date: "01 Sep 2026",
        reason: "Travel",
        status: "Rejected",
      },
    ]);

  const updateLeave = (id, status) => {

    setLeaves(
      leaves.map((leave) =>
        leave.id === id
          ? { ...leave, status }
          : leave
      )
    );
  };

  return (
    <>
      <div className="teacher-page-heading">

        <h1>Leave Notes</h1>

        <p>
          Review and manage student leave requests.
        </p>

      </div>


      <section className="teacher-panel">

        <div className="teacher-table-wrapper">

          <table className="teacher-table">

            <thead>

              <tr>
                <th>Student</th>
                <th>Class</th>
                <th>Leave Date</th>
                <th>Reason</th>
                <th>Status</th>
                <th>Action</th>
              </tr>

            </thead>

            <tbody>

              {leaves.map((leave) => (

                <tr key={leave.id}>

                  <td>
                    <strong>
                      {leave.student}
                    </strong>
                  </td>

                  <td>
                    {leave.className}
                  </td>

                  <td>
                    {leave.date}
                  </td>

                  <td>
                    {leave.reason}
                  </td>

                  <td>

                    <span
                      className={`leave-status ${leave.status.toLowerCase()}`}
                    >
                      {leave.status}
                    </span>

                  </td>

                  <td>

                    {leave.status ===
                      "Pending" && (

                      <div className="leave-actions">

                        <button
                          className="approve-button"
                          onClick={() =>
                            updateLeave(
                              leave.id,
                              "Approved"
                            )
                          }
                        >
                          Approve
                        </button>

                        <button
                          className="reject-button"
                          onClick={() =>
                            updateLeave(
                              leave.id,
                              "Rejected"
                            )
                          }
                        >
                          Reject
                        </button>

                      </div>

                    )}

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


/* =====================================================
   TEACHER NOTICES
===================================================== */

function TeacherNotices() {

  const [showForm, setShowForm] =
    useState(false);

  const [notices, setNotices] =
    useState([
      {
        title:
          "Internal Exam Schedule",
        className:
          "BCA 1st Semester",
        date: "28 Aug 2026",
        description:
          "Internal examinations will begin from 5 September.",
      },
      {
        title:
          "Assignment Submission Reminder",
        className:
          "BCA 2nd Semester",
        date: "27 Aug 2026",
        description:
          "Please submit your Java assignment before the deadline.",
      },
    ]);

  const [newNotice, setNewNotice] =
    useState({
      title: "",
      className: "All Classes",
      description: "",
    });

  const createNotice = (e) => {

    e.preventDefault();

    setNotices([
      {
        ...newNotice,
        date: "29 Aug 2026",
      },
      ...notices,
    ]);

    setNewNotice({
      title: "",
      className: "All Classes",
      description: "",
    });

    setShowForm(false);
  };

  return (
    <>
      <div className="teacher-page-heading">

        <div>

          <h1>Notices</h1>

          <p>
            Create announcements for your students.
          </p>

        </div>

        <button
          className="primary-action-button"
          onClick={() =>
            setShowForm(!showForm)
          }
        >
          + Create Notice
        </button>

      </div>


      {showForm && (

        <section className="teacher-panel notice-form">

          <h2>
            Create Notice
          </h2>

          <form onSubmit={createNotice}>

            <label>
              Notice Title
            </label>

            <input
              type="text"
              placeholder="Enter notice title"
              value={newNotice.title}
              onChange={(e) =>
                setNewNotice({
                  ...newNotice,
                  title: e.target.value,
                })
              }
              required
            />

            <label>
              Class
            </label>

            <select
              value={newNotice.className}
              onChange={(e) =>
                setNewNotice({
                  ...newNotice,
                  className:
                    e.target.value,
                })
              }
            >
              <option>All Classes</option>
              <option>BCA 1st Semester</option>
              <option>BCA 2nd Semester</option>
              <option>BCA 3rd Semester</option>
            </select>

            <label>
              Notice
            </label>

            <textarea
              placeholder="Write your announcement..."
              value={newNotice.description}
              onChange={(e) =>
                setNewNotice({
                  ...newNotice,
                  description:
                    e.target.value,
                })
              }
              required
            />

            <div className="form-actions">

              <button
                type="button"
                className="cancel-button"
                onClick={() =>
                  setShowForm(false)
                }
              >
                Cancel
              </button>

              <button
                type="submit"
                className="save-button"
              >
                Publish Notice
              </button>

            </div>

          </form>

        </section>

      )}


      <div className="notice-page-grid">

        {notices.map((notice, index) => (

          <div
            className="teacher-notice-card"
            key={index}
          >

            <div className="notice-card-icon">
              ▱
            </div>

            <div>

              <span>
                {notice.className}
              </span>

              <h2>
                {notice.title}
              </h2>

              <p>
                {notice.description}
              </p>

              <small>
                {notice.date}
              </small>

            </div>

          </div>

        ))}

      </div>

    </>
  );
}


/* =========================
   MAIN APP
========================= */

function App() {

  const [userRole, setUserRole] = useState(null);

  if (!userRole) {
    return (
      <AuthPage
        onLogin={(role) => setUserRole(role)}
      />
    );
  }

  if (userRole === "Student") {
    return (
      <StudentPortal
        onLogout={() => setUserRole(null)}
      />
    );
  }

  if (userRole === "Teacher") {
    return (
      <TeacherPortal
        onLogout={() => setUserRole(null)}
      />
    );
  }

  if (userRole === "Admin") {
    return (
      <AdminDashboard
        onLogout={() => setUserRole(null)}
      />
    );
  }

  return null;
}

export default App;