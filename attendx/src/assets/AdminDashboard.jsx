import React, { useState } from "react";
import "./AdminDashboard.css";

function AdminDashboard() {
  const [activePage, setActivePage] = useState("Dashboard");
  const [showProfile, setShowProfile] = useState(false);

  const menuGroups = [
    {
      title: "OVERVIEW",
      items: ["Dashboard"],
    },
    {
      title: "MANAGEMENT",
      items: ["Students", "Teachers", "Classes", "Users"],
    },
    {
      title: "ACADEMICS",
      items: ["Attendance", "Leave Management", "Reports"],
    },
    {
      title: "COMMUNICATION",
      items: ["Announcements"],
    },
    {
      title: "SYSTEM",
      items: ["Settings", "Activity Log"],
    },
  ];

  const leaveRequests = [
    {
      name: "Sita Karki",
      type: "Sick Leave",
      duration: "2 Days",
      avatar: "SK",
    },
    {
      name: "Prabin Magar",
      type: "Personal Leave",
      duration: "1 Day",
      avatar: "PM",
    },
    {
      name: "Nabin Chaudhary",
      type: "Family Function",
      duration: "3 Days",
      avatar: "NC",
    },
    {
      name: "Arjun Singh",
      type: "Medical Leave",
      duration: "2 Days",
      avatar: "AS",
    },
  ];

  const activities = [
    {
      title: "New student registered",
      description: "Ram Bahadur",
      time: "10 min ago",
      icon: "👤",
    },
    {
      title: "Leave approved",
      description: "Sita Karki",
      time: "30 min ago",
      icon: "✓",
    },
    {
      title: "Attendance report generated",
      description: "BCA 1st Sem",
      time: "1 hour ago",
      icon: "▣",
    },
    {
      title: "New announcement posted",
      description: "System",
      time: "2 hours ago",
      icon: "◈",
    },
  ];

  const handleNavigation = (page) => {
    setActivePage(page);
  };

  return (
    <div className="admin-layout">

      {/* ================= SIDEBAR ================= */}
      <aside className="admin-sidebar">

        <div className="admin-logo">
          <div className="admin-logo-box">A</div>
          <span>Attend<span>X</span></span>
        </div>

        <div className="sidebar-content">

          {menuGroups.map((group) => (
            <div className="sidebar-group" key={group.title}>

              <div className="sidebar-group-title">
                {group.title}
              </div>

              {group.items.map((item) => (
                <button
                  key={item}
                  className={`sidebar-item ${
                    activePage === item ? "active" : ""
                  }`}
                  onClick={() => handleNavigation(item)}
                >
                  <span className="sidebar-icon">
                    {item === "Dashboard" && "▦"}
                    {item === "Students" && "♙"}
                    {item === "Teachers" && "♟"}
                    {item === "Classes" && "▤"}
                    {item === "Users" && "♧"}
                    {item === "Attendance" && "✓"}
                    {item === "Leave Management" && "◷"}
                    {item === "Reports" && "▥"}
                    {item === "Announcements" && "◇"}
                    {item === "Settings" && "⚙"}
                    {item === "Activity Log" && "◌"}
                  </span>

                  <span>{item}</span>

                  {item === "Leave Management" && (
                    <span className="leave-count">12</span>
                  )}
                </button>
              ))}

            </div>
          ))}

        </div>

        <button
          className="logout-button"
          onClick={() => handleNavigation("Logout")}
        >
          <span>↪</span>
          Logout
        </button>

      </aside>

      {/* ================= MAIN ================= */}
      <main className="admin-main">

        {/* TOPBAR */}
        <header className="admin-topbar">

          <div className="mobile-menu">
            ☰
          </div>

          <div className="topbar-page-name">
            {activePage}
          </div>

          <div className="topbar-right">

            <div className="search-box">
              <span>⌕</span>
              <input
                type="text"
                placeholder="Search..."
              />
            </div>

            <button className="notification-button">
              ♧
              <span className="notification-dot"></span>
            </button>

            <div
              className="profile-container"
              onClick={() => setShowProfile(!showProfile)}
            >
              <div className="profile-avatar">
                AU
              </div>

              <div className="profile-info">
                <strong>Admin User</strong>
                <span>Administrator</span>
              </div>

              <span className="profile-arrow">⌄</span>

              {showProfile && (
                <div className="profile-dropdown">
                  <div>My Profile</div>
                  <div>Settings</div>
                  <div className="dropdown-logout">Logout</div>
                </div>
              )}
            </div>

          </div>
        </header>

        {/* ================= DASHBOARD CONTENT ================= */}
        <div className="admin-content">

          {activePage === "Dashboard" ? (
            <>
              {/* PAGE HEADER */}
              <section className="dashboard-heading">
                <div>
                  <h1>Admin Dashboard <span>👋</span></h1>
                  <p>
                    Welcome back, Admin. Here's what's happening today.
                  </p>
                </div>
              </section>

              {/* ================= STAT CARDS ================= */}
              <section className="stats-grid">

                <div className="stat-card">
                  <div className="stat-icon green">
                    ♙
                  </div>

                  <div className="stat-content">
                    <span>Students</span>
                    <strong>484</strong>
                    <small className="positive">
                      ↑ 12 this month
                    </small>
                  </div>
                </div>

                <div className="stat-card">
                  <div className="stat-icon purple">
                    ♟
                  </div>

                  <div className="stat-content">
                    <span>Teachers</span>
                    <strong>28</strong>
                    <small className="positive">
                      ↑ 2 this month
                    </small>
                  </div>
                </div>

                <div className="stat-card">
                  <div className="stat-icon blue">
                    ▤
                  </div>

                  <div className="stat-content">
                    <span>Active Classes</span>
                    <strong>36</strong>
                    <small className="positive">
                      ↑ 3 this month
                    </small>
                  </div>
                </div>

                <div className="stat-card">
                  <div className="stat-icon orange">
                    ◷
                  </div>

                  <div className="stat-content">
                    <span>Pending Leaves</span>
                    <strong>12</strong>
                    <small className="attention">
                      Requires attention
                    </small>
                  </div>
                </div>

              </section>

              {/* ================= MIDDLE ROW ================= */}
              <section className="dashboard-grid">

                {/* ATTENDANCE */}
                <div className="dashboard-card attendance-card">

                  <div className="card-header">
                    <div>
                      <h2>Attendance Overview</h2>
                      <p>Overall attendance performance</p>
                    </div>

                    <select defaultValue="This Month">
                      <option>This Month</option>
                      <option>Last Month</option>
                      <option>This Year</option>
                    </select>
                  </div>

                  <div className="attendance-summary">
                    <div>
                      <strong>87%</strong>
                      <span>Average attendance</span>
                    </div>

                    <div className="trend">
                      ↑ 4.2%
                      <span>vs last month</span>
                    </div>
                  </div>

                  <div className="chart">

                    <div className="chart-y">
                      <span>100%</span>
                      <span>75%</span>
                      <span>50%</span>
                      <span>25%</span>
                      <span>0%</span>
                    </div>

                    <div className="chart-area">

                      <div className="chart-lines">
                        <div></div>
                        <div></div>
                        <div></div>
                        <div></div>
                        <div></div>
                      </div>

                      <svg
                        className="attendance-line"
                        viewBox="0 0 600 220"
                        preserveAspectRatio="none"
                      >
                        <polyline
                          points="
                            10,145
                            100,165
                            190,115
                            280,145
                            370,95
                            460,120
                            550,70
                          "
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="4"
                        />

                        <circle cx="10" cy="145" r="5" />
                        <circle cx="100" cy="165" r="5" />
                        <circle cx="190" cy="115" r="5" />
                        <circle cx="280" cy="145" r="5" />
                        <circle cx="370" cy="95" r="5" />
                        <circle cx="460" cy="120" r="5" />
                        <circle cx="550" cy="70" r="5" />
                      </svg>

                      <div className="chart-months">
                        <span>Jan</span>
                        <span>Feb</span>
                        <span>Mar</span>
                        <span>Apr</span>
                        <span>May</span>
                        <span>Jun</span>
                        <span>Jul</span>
                      </div>

                    </div>

                  </div>

                </div>

                {/* LEAVE REQUESTS */}
                <div className="dashboard-card leave-card">

                  <div className="card-header">
                    <div>
                      <h2>Leave Requests</h2>
                      <p>Requests waiting for approval</p>
                    </div>

                    <button className="view-all">
                      View All →
                    </button>
                  </div>

                  <div className="leave-list">

                    {leaveRequests.map((request) => (
                      <div className="leave-row" key={request.name}>

                        <div className="leave-user">

                          <div className="small-avatar">
                            {request.avatar}
                          </div>

                          <div>
                            <strong>{request.name}</strong>
                            <span>{request.type}</span>
                          </div>

                        </div>

                        <span className="leave-duration">
                          {request.duration}
                        </span>

                        <div className="leave-actions">
                          <button className="approve">
                            ✓
                          </button>

                          <button className="reject">
                            ×
                          </button>
                        </div>

                      </div>
                    ))}

                  </div>

                </div>

              </section>

              {/* ================= BOTTOM ROW ================= */}
              <section className="dashboard-grid bottom-grid">

                {/* RECENT ACTIVITY */}
                <div className="dashboard-card activity-card">

                  <div className="card-header">
                    <div>
                      <h2>Recent Activity</h2>
                      <p>Latest actions across AttendX</p>
                    </div>

                    <button className="view-all">
                      View All →
                    </button>
                  </div>

                  <div className="activity-list">

                    {activities.map((activity) => (
                      <div
                        className="activity-row"
                        key={activity.title}
                      >

                        <div className="activity-icon">
                          {activity.icon}
                        </div>

                        <div className="activity-text">
                          <strong>{activity.title}</strong>
                          <span>{activity.description}</span>
                        </div>

                        <time>{activity.time}</time>

                      </div>
                    ))}

                  </div>

                </div>

                {/* SYSTEM STATUS */}
                <div className="dashboard-card system-card">

                  <div className="card-header">
                    <div>
                      <h2>System Status</h2>
                      <p>Current system health</p>
                    </div>

                    <span className="system-online">
                      ● All systems operational
                    </span>
                  </div>

                  <div className="system-list">

                    <div className="system-row">
                      <div>
                        <span className="system-symbol green-symbol">
                          ◉
                        </span>
                        <strong>Database</strong>
                      </div>

                      <span className="online">
                        Online
                      </span>
                    </div>

                    <div className="system-row">
                      <div>
                        <span className="system-symbol blue-symbol">
                          ◉
                        </span>
                        <strong>Server</strong>
                      </div>

                      <span className="online">
                        Online
                      </span>
                    </div>

                    <div className="system-row">
                      <div>
                        <span className="system-symbol purple-symbol">
                          ◉
                        </span>
                        <strong>Storage</strong>
                      </div>

                      <div className="storage-status">
                        <div className="storage-bar">
                          <span></span>
                        </div>
                        <small>63%</small>
                      </div>
                    </div>

                    <div className="system-row">
                      <div>
                        <span className="system-symbol orange-symbol">
                          ◉
                        </span>
                        <strong>Users Online</strong>
                      </div>

                      <strong>42</strong>
                    </div>

                  </div>

                </div>

              </section>

              {/* ================= QUICK ACTIONS ================= */}
              <section className="quick-actions">

                <div className="quick-title">
                  <h2>Quick Actions</h2>
                  <p>Common administrative tasks</p>
                </div>

                <button>
                  <span>＋</span>
                  Add Student
                </button>

                <button>
                  <span>＋</span>
                  Add Teacher
                </button>

                <button>
                  <span>▥</span>
                  Generate Report
                </button>

                <button>
                  <span>◇</span>
                  Create Announcement
                </button>

              </section>

            </>
          ) : (

            /* ================= OTHER PAGES ================= */
            <div className="placeholder-page">

              <div className="placeholder-icon">
                {activePage === "Students" && "♙"}
                {activePage === "Teachers" && "♟"}
                {activePage === "Classes" && "▤"}
                {activePage === "Users" && "♧"}
                {activePage === "Attendance" && "✓"}
                {activePage === "Leave Management" && "◷"}
                {activePage === "Reports" && "▥"}
                {activePage === "Announcements" && "◇"}
                {activePage === "Settings" && "⚙"}
                {activePage === "Activity Log" && "◌"}
              </div>

              <h1>{activePage}</h1>

              <p>
                {activePage} management will be added in the next stage.
              </p>

              <button
                onClick={() => setActivePage("Dashboard")}
              >
                ← Back to Dashboard
              </button>

            </div>

          )}

        </div>

      </main>

    </div>
  );
}

export default AdminDashboard;