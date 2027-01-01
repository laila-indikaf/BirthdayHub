
import { useEffect, useState } from "react";
import axios from "axios";
import "./Birthdays.css";

function Birthdays() {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchEmployees();
  }, []);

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

  // Get next birthday date
  const getNextBirthday = (dob) => {
    const birthDate = new Date(dob);

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    let nextBirthday = new Date(
      today.getFullYear(),
      birthDate.getUTCMonth(),
      birthDate.getUTCDate()
    );

    if (nextBirthday < today) {
      nextBirthday.setFullYear(today.getFullYear() + 1);
    }

    return nextBirthday;
  };

  // Calculate days remaining
  const getDaysLeft = (dob) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const nextBirthday = getNextBirthday(dob);

    return Math.round(
      (nextBirthday - today) / (1000 * 60 * 60 * 24)
    );
  };

  // Format date
  const formatDate = (dob) => {
    return new Date(dob).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "long"
    });
  };

  // Today's birthdays
  const todayBirthdays = employees.filter((employee) => {
    if (!employee.dateOfBirth) return false;

    return getDaysLeft(employee.dateOfBirth) === 0;
  });

  // Upcoming birthdays (next 30 days)
  const upcomingBirthdays = employees
    .filter((employee) => {
      if (!employee.dateOfBirth) return false;

      const days = getDaysLeft(employee.dateOfBirth);
      return days > 0 && days <= 30;
    })
    .sort(
      (a, b) =>
        getDaysLeft(a.dateOfBirth) -
        getDaysLeft(b.dateOfBirth)
    );

  return (
    <div className="birthdays-page">

      <div className="birthday-welcome">
        <div>
          <span className="birthday-label">SPECIAL CELEBRATIONS</span>
          <h2>Birthday Celebrations 🎂</h2>
          <p>Never miss a special day of your team members!</p>
        </div>
        <div className="birthday-welcome-icon">🎉</div>
      </div>

      {loading ? (
        <p className="birthday-loading">Loading birthdays...</p>
      ) : (
        <>
          {/* Today's Birthdays */}
          <section className="birthday-section">
            <div className="birthday-section-heading">
              <div>
                <h3>🎂 Today's Birthdays</h3>
                <p>Celebrate their special day today!</p>
              </div>
              <span className="birthday-count">
                {todayBirthdays.length} Today
              </span>
            </div>

            {todayBirthdays.length > 0 ? (
              <div className="birthday-grid">
                {todayBirthdays.map((employee) => (
                  <div className="birthday-card today-card" key={employee._id}>
                    <div className="birthday-card-top">🎉 🎈 🎊</div>

                    <div className="birthday-avatar">
                      {employee.name?.charAt(0).toUpperCase()}
                    </div>

                    <h3>{employee.name}</h3>
                    <p>{employee.designation || "Team Member"}</p>

                    <div className="birthday-date">
                      🎂 {formatDate(employee.dateOfBirth)}
                    </div>

                    <div className="birthday-message">
                      Happy Birthday! 🥳
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="birthday-empty">
                <span>🎈</span>
                <h3>No Birthdays Today</h3>
                <p>There are no birthdays today. Check upcoming celebrations below!</p>
              </div>
            )}
          </section>

          {/* Upcoming Birthdays */}
          <section className="birthday-section">
            <div className="birthday-section-heading">
              <div>
                <h3>📅 Upcoming Birthdays</h3>
                <p>Birthdays coming in the next 30 days.</p>
              </div>
              <span className="birthday-count">
                {upcomingBirthdays.length} Upcoming
              </span>
            </div>

            {upcomingBirthdays.length > 0 ? (
              <div className="birthday-grid">
                {upcomingBirthdays.map((employee) => {
                  const daysLeft = getDaysLeft(employee.dateOfBirth);

                  return (
                    <div className="birthday-card" key={employee._id}>
                      <div className="birthday-avatar">
                        {employee.name?.charAt(0).toUpperCase()}
                      </div>

                      <h3>{employee.name}</h3>
                      <p>{employee.designation || "Team Member"}</p>

                      <div className="birthday-date">
                        🎂 {formatDate(employee.dateOfBirth)}
                      </div>

                      <div className="birthday-countdown">
                        {daysLeft === 1
                          ? "Tomorrow! 🎉"
                          : `${daysLeft} days left`}
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="birthday-empty">
                <span>🎁</span>
                <h3>No Upcoming Birthdays</h3>
                <p>No birthdays in the next 30 days.</p>
              </div>
            )}
          </section>
        </>
      )}
    </div>
  );
}

export default Birthdays;
