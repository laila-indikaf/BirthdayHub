
import { useState } from "react";
import "./Settings.css";

function Settings() {
  const [notifications, setNotifications] = useState(true);
  const [emailNotifications, setEmailNotifications] = useState(false);
  const [reminderDays, setReminderDays] = useState("1");

  return (
    <div className="settings-page">

      <div className="settings-welcome">
        <div>
          <span>ACCOUNT PREFERENCES</span>
          <h2>Settings ⚙️</h2>
          <p>Manage your BirthdayHub preferences.</p>
        </div>
        <div className="settings-icon">⚙️</div>
      </div>

      {/* Profile Settings */}
      <div className="settings-card">
        <div className="settings-heading">
          <span>👤</span>
          <div>
            <h3>Profile Settings</h3>
            <p>Manage your administrator information.</p>
          </div>
        </div>

        <div className="settings-form">
          <div className="settings-field">
            <label>Admin Name</label>
            <input type="text" defaultValue="Admin" />
          </div>

          <div className="settings-field">
            <label>Email Address</label>
            <input type="email" placeholder="Enter your email" />
          </div>
        </div>
      </div>

      {/* Notification Settings */}
      <div className="settings-card">
        <div className="settings-heading">
          <span>🔔</span>
          <div>
            <h3>Notification Settings</h3>
            <p>Control your birthday notifications.</p>
          </div>
        </div>

        <div className="setting-option">
          <div>
            <h4>Push Notifications</h4>
            <p>Receive birthday reminders on your device.</p>
          </div>
          <label className="switch">
            <input
              type="checkbox"
              checked={notifications}
              onChange={(e) => setNotifications(e.target.checked)}
            />
            <span className="switch-slider"></span>
          </label>
        </div>

        <div className="setting-option">
          <div>
            <h4>Email Notifications</h4>
            <p>Receive birthday reminders through email.</p>
          </div>
          <label className="switch">
            <input
              type="checkbox"
              checked={emailNotifications}
              onChange={(e) => setEmailNotifications(e.target.checked)}
            />
            <span className="switch-slider"></span>
          </label>
        </div>
      </div>

      {/* Reminder Settings */}
      <div className="settings-card">
        <div className="settings-heading">
          <span>🎂</span>
          <div>
            <h3>Birthday Reminder</h3>
            <p>Choose when you want to receive reminders.</p>
          </div>
        </div>

        <div className="settings-field reminder-field">
          <label>Remind me before birthday</label>
          <select
            value={reminderDays}
            onChange={(e) => setReminderDays(e.target.value)}
          >
            <option value="1">1 Day Before</option>
            <option value="2">2 Days Before</option>
            <option value="3">3 Days Before</option>
            <option value="7">7 Days Before</option>
          </select>
        </div>
      </div>

      {/* App Information */}
      <div className="settings-card app-info-card">
        <div className="settings-heading">
          <span>ℹ️</span>
          <div>
            <h3>About BirthdayHub</h3>
            <p>BirthdayHub - Employee Birthday Reminder System</p>
            <small>Version 1.0.0</small>
          </div>
        </div>
      </div>

      <button
        className="settings-save-btn"
        onClick={() => alert("Settings UI updated successfully!")}
      >
        💾 Save Changes
      </button>

    </div>
  );
}

export default Settings;
