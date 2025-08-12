// src/App.js
import React, { useState } from "react";
import { Tabs, Tab } from "@mui/material";

import Home from "./components/Home";
import PatientManagement from "./components/PatientManagement";
import LaboratoryDiagnostic from "./components/LaboratoryDiagnostic";
import Reporting from "./components/Reporting";
import Inventory from "./components/Inventory";
import FinancialManagement from "./components/FinancialManagement";
import AddAppointment from "./components/AddAppointment";
import LoginPage from "./components/LoginPage";

export default function ClinicUI() {
  const [tab, setTab] = useState(0);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userRole, setUserRole] = useState(null);

  const handleLogin = (role) => {
    setUserRole(role);
    setIsLoggedIn(true);
    setTab(0);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUserRole(null);
    setTab(0);
  };

  // Tabs per role
  const tabs = {
    clinic: [
      { label: "Home", component: <Home /> },
      { label: "Patient Management", component: <PatientManagement /> },
      { label: "Laboratory Diagnostic", component: <LaboratoryDiagnostic /> },
      { label: "Reporting", component: <Reporting /> },
      { label: "Inventory", component: <Inventory /> },
      { label: "Financial Management", component: <FinancialManagement /> },
    ],
    hospital: [
      { label: "Home", component: <Home /> },
      { label: "Patient Management", component: <PatientManagement /> },
      { label: "Laboratory Diagnostic", component: <LaboratoryDiagnostic /> },
      { label: "Reporting", component: <Reporting /> },
      { label: "Inventory", component: <Inventory /> },
      { label: "Financial Management", component: <FinancialManagement /> },
    ],
    patient: [
      { label: "Home", component: <Home /> },
      { label: "Add Appointment", component: <AddAppointment /> },
    ],
  };

  const currentTabs = userRole ? tabs[userRole] : [];

  if (!isLoggedIn) {
    return <LoginPage onLogin={handleLogin} />;
  }

  return (
    <div className="p-4 relative">
      <button
        onClick={handleLogout}
        className="absolute top-4 right-4 bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
      >
        Logout ({userRole})
      </button>

      <h1 className="text-2xl font-bold mb-4 text-blue-800">Saint James Clinic System</h1>

      <Tabs
        value={tab}
        onChange={(e, newValue) => setTab(newValue)}
        variant="scrollable"
        scrollButtons="auto"
        className="mb-4"
      >
        {currentTabs.map((t, index) => (
          <Tab key={index} label={t.label} />
        ))}
      </Tabs>

      {/* Tab content */}
      {currentTabs[tab] && currentTabs[tab].component}
    </div>
  );
}
