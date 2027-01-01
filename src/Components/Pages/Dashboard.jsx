
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import enableNotifications from "../../pushNotification";
import "./Dashboard.css";

function Dashboard() {

  const navigate = useNavigate();

  const [employees, setEmployees] = useState([]);
  const [todayBirthdays, setTodayBirthdays] = useState([]);
  const [upcomingBirthdays, setUpcomingBirthdays] = useState([]);

  // Test Notification
  const testNotification = async () => {
    try {
      const response = await axios.post(
        "http://localhost:5000/api/push/test"
      );

      alert(response.data.message);

    } catch (error) {
      console.log("Test Notification Error:", error);

      alert(
        error.response?.data?.message ||
        "Test notification failed!"
      );
    }
  };

  // Fetch Employees
  useEffect(() => {

    axios.get("http://localhost:5000/api/employees")

      .then((response) => {

        const employeeData = response.data;

        setEmployees(employeeData);

        const today = new Date();
        today.setHours(0, 0, 0, 0);

        // Today's Birthdays
        const birthdays = employeeData.filter((employee) => {

          const dob = new Date(employee.dateOfBirth);

          return (
            dob.getUTCDate() === today.getDate() &&
            dob.getUTCMonth() === today.getMonth()
          );

        });

        setTodayBirthdays(birthdays);

        // Upcoming Birthdays
        const upcoming = employeeData.map((employee) => {

          const dob = new Date(employee.dateOfBirth);

          let nextBirthday = new Date(
            today.getFullYear(),
            dob.getUTCMonth(),
            dob.getUTCDate()
          );

          if (nextBirthday <= today) {

            nextBirthday = new Date(
              today.getFullYear() + 1,
              dob.getUTCMonth(),
              dob.getUTCDate()
            );

          }

          return {
            ...employee,
            nextBirthday
          };

        })

        .filter((employee) => {

          const difference =
            employee.nextBirthday - today;

          const daysLeft = Math.ceil(
            difference / (1000 * 60 * 60 * 24)
          );

          return daysLeft >= 1 && daysLeft <= 7;

        })

        .sort((a, b) => {

          return a.nextBirthday - b.nextBirthday;

        });

        setUpcomingBirthdays(upcoming);

      })

      .catch((error) => {

        console.log("Error fetching employees:", error);

      });

  }, []);

  return (

    <div className="dashboard">

      {/* Welcome Section */}

      <div className="dashboard-welcome">

        <div>

          <span className="welcome-label">
            DASHBOARD OVERVIEW
          </span>

          <h2>Welcome to BirthdayHub 🎂</h2>

          <p>
            Manage your employees and birthday reminders.
          </p>

        </div>

        <div className="welcome-emoji">
          🎉
        </div>

      </div>


      {/* Notification Buttons */}

      <div className="notification-actions">

        <button
          className="enable-btn"
          onClick={enableNotifications}
        >
          🔔 Enable Birthday Notifications
        </button>

        <button
          className="test-btn"
          onClick={testNotification}
        >
          🧪 Test Notification
        </button>

      </div>


      {/* Dashboard Cards */}

      <div className="cards">

        {/* Total Employees */}

        <div
          className="card employee-card clickable-card"
          onClick={() => navigate("/employees")}
          role="link"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              navigate("/employees");
            }
          }}
        >

          <div className="card-top">

            <div className="card-icon purple-icon">
              👥
            </div>

            <span className="card-label">
              TEAM
            </span>

          </div>

          <h3>Total Employees</h3>

          <h1>{employees.length}</h1>

          <p>Registered employees</p>

        </div>


        {/* Today's Birthdays */}

        <div
          className="card today-card clickable-card"
          onClick={() => navigate("/birthdays")}
          role="link"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              navigate("/birthdays");
            }
          }}
        >

          <div className="card-top">

            <div className="card-icon pink-icon">
              🎂
            </div>

            <span className="card-label">
              TODAY
            </span>

          </div>

          <h3>Today's Birthdays</h3>

          <h1>{todayBirthdays.length}</h1>

        </div>


        {/* Upcoming Birthdays */}

        <div
          className="card upcoming-card clickable-card"
          onClick={() => navigate("/birthdays")}
          role="link"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              navigate("/birthdays");
            }
          }}
        >

          <div className="card-top">

            <div className="card-icon orange-icon">
              🎉
            </div>

            <span className="card-label">
              NEXT 7 DAYS
            </span>

          </div>

          <h3>Upcoming Birthdays</h3>

          <h1>{upcomingBirthdays.length}</h1>

        </div>

      </div>


      {/* Incoming Birthdays Box */}

      <div className="dashboard-bottom incoming-birthdays">

        <div className="incoming-header">

          <h3>🎂 Upcoming Birthdays</h3>

          <span>Coming Soon</span>

        </div>

        {upcomingBirthdays.length > 0 ? (

          upcomingBirthdays.map((employee) => (

            <div
              className="incoming-birthday-item"
              key={employee._id}
            >

              <div className="incoming-user">

                <div className="incoming-icon">
                  🎈
                </div>

                <div>

                  <h4>{employee.name}</h4>

                  <p>Upcoming Birthday</p>

                </div>

              </div>

              <span className="incoming-date">

                {employee.nextBirthday.toLocaleDateString("en-IN")}

              </span>

            </div>

          ))

        ) : (

          <p className="no-upcoming">
            No upcoming birthdays in the next 7 days.
          </p>

        )}

      </div>

    </div>

  );

}

export default Dashboard;
