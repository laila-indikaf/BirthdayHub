
import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Sidebar from "./Components/Sidebar";
import Navbar from "./Components/Navbar";

import Dashboard from "./Components/Pages/Dashboard";
import Employees from "./Components/Pages/Employees";
import AddEmployee from "./Components/Pages/AddEmployee";
import EditEmployee from "./Components/Pages/EditEmployee";

import Calendar from "./Components/Calendar";
import Birthdays from "./Components/Pages/Birthdays";
import Settings from "./Components/Pages/Settings";

import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <div style={{ display: "flex", minHeight: "100vh" }}>

        <Sidebar />

        <div style={{ flex: 1 }}>
          <Navbar />

          <Routes>

            {/* Dashboard */}
            <Route path="/" element={<Dashboard />} />

            {/* Employees */}
            <Route path="/employees" element={<Employees />} />

            {/* Add Employee */}
            <Route path="/add-employee" element={<AddEmployee />} />

            {/* Edit Employee */}
            <Route
              path="/edit-employee/:id"
              element={<EditEmployee />}
            />

            {/* Birthdays */}
           <Route path="/birthdays" element={<Birthdays />} />

            {/* Calendar */}
            <Route
              path="/calendar"
              element={<Calendar />}
            />

            {/* Settings */}
            <Route path="/settings" element={<Settings />} />

          </Routes>

        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;
