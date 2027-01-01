
import { useState, useEffect } from "react";
import axios from "axios";
import "./Calendar.css";

// import "./index.css"; // Import the CSS file for styling

function Calendar() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const monthName = currentDate.toLocaleString("en-US", {
    month: "long"
  });

  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDay = new Date(year, month, 1).getDay();

  const today = new Date();

  // Fetch employees from MongoDB
  useEffect(() => {
    const fetchEmployees = async () => {
      try {
        const response = await axios.get(
          "http://localhost:5000/api/employees"
        );

        setEmployees(response.data);
      } catch (error) {
        console.log("Error fetching employees:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchEmployees();
  }, []);

  const previousMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1));
  };

  const nextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1));
  };

  const goToToday = () => {
    setCurrentDate(new Date());
  };

  // Get birthdays for a particular date
  const getBirthdays = (day) => {
    return employees.filter((employee) => {
      if (!employee.dateOfBirth) return false;

      const dob = new Date(employee.dateOfBirth);

      return (
        dob.getUTCDate() === day &&
        dob.getUTCMonth() === month
      );
    });
  };

  return (
    <div className="calendar-page">

      <div className="calendar-title">
        <div>
          <h2>Birthday Calendar 🎂</h2>
          <p>Keep track of all your team birthdays</p>
        </div>

        <button className="today-btn" onClick={goToToday}>
          Today
        </button>
      </div>

      <div className="calendar-card">

        <div className="calendar-header">
          <div>
            <h3>{monthName}</h3>
            <span>{year}</span>
          </div>

          <div className="calendar-navigation">
            <button onClick={previousMonth}>‹</button>
            <button onClick={nextMonth}>›</button>
          </div>
        </div>

        {loading ? (
          <p>Loading birthdays...</p>
        ) : (
          <div className="calendar-grid">

            {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map(
              (day) => (
                <div className="calendar-weekday" key={day}>
                  {day}
                </div>
              )
            )}

            {Array.from({ length: firstDay }).map((_, index) => (
              <div
                className="calendar-date empty"
                key={`empty-${index}`}
              ></div>
            ))}

            {Array.from({ length: daysInMonth }).map((_, index) => {
              const day = index + 1;

              const isToday =
                today.getDate() === day &&
                today.getMonth() === month &&
                today.getFullYear() === year;

              const birthdays = getBirthdays(day);

              return (
                <div
                  className={`calendar-date ${isToday ? "today" : ""} ${
                    birthdays.length > 0 ? "has-birthday" : ""
                  }`}
                  key={day}
                >
                  <span className="calendar-day-number">{day}</span>

                  {birthdays.length > 0 && (
                    <div className="calendar-birthday-list">
                      {birthdays.map((employee) => (
                        <div
                          className="calendar-birthday-name"
                          key={employee._id}
                          title={employee.name}
                        >
                          🎂 {employee.name}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}

          </div>
        )}

        <div className="calendar-legend">
          <span className="legend-dot today-dot"></span>
          <span>Today</span>
          <span className="legend-dot birthday-dot"></span>
          <span>Birthday</span>
        </div>

      </div>
    </div>
  );
}

export default Calendar;
