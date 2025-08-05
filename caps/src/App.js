import React from "react";
import { Tabs, Tab } from "@mui/material";
import Home from "./components/Home";
import PatientManagement from "./components/PatientManagement";
import LaboratoryDiagnostic from "./components/LaboratoryDiagnostic";
import ConsultationScheduling from "./components/ConsultationScheduling";
import Reporting from "./components/Reporting";
import Inventory from "./components/Inventory";
import FinancialManagement from "./components/FinancialManagement";

export default function ClinicUI() {
  const [tab, setTab] = React.useState(0);
  const handleTabChange = (e, newValue) => setTab(newValue);

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4 text-blue-800">Saint James Clinic System</h1>

      <Tabs value={tab} onChange={handleTabChange} variant="scrollable" scrollButtons="auto">
        <Tab label="Home" />
        <Tab label="Patient Management" />
        <Tab label="Laboratory Diagnostic" />
        <Tab label="Consultation Scheduling" />
        <Tab label="Reporting" />
        <Tab label="Inventory" />
        <Tab label="Financial Management" />
      </Tabs>

      {/* HOME */}
      {tab === 0 && <Home />}

      {/* PATIENT MANAGEMENT */}
      {tab === 1 && <PatientManagement />}

      {/* LABORATORY DIAGNOSTIC */}
      {tab === 2 && <LaboratoryDiagnostic />}

      {/* CONSULTATION SCHEDULING */}
      {tab === 3 && <ConsultationScheduling />}

      {/* REPORTING */}
      {tab === 4 && <Reporting />}

      {/* INVENTORY */}
      {tab === 5 && <Inventory />}

      {/* FINANCIAL MANAGEMENT */}
      {tab === 6 && <FinancialManagement/>}
    </div>
  );
}
