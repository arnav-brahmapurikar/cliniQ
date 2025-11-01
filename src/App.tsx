import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { PatientProvider } from "./context/usePatient";

// Pages
import SelectPatient from "./pages/SelectPatient";
import  Dashboard  from "./components/Dashboard";
import  UploadFiles  from "./pages/UploadDiagnose";
import  Reports  from "./pages/Reports";
import Chatbot  from "./pages/Chatbot";
import  SignIn  from "./pages/SingIn";
import  SignUp  from "./pages/SignUp";

// Layout
import { SidebarLayout } from "./layout/SidebarLayout";

const App: React.FC = () => {
  return (
    <Router>
      <PatientProvider>
        <Routes>
          {/* Auth Routes */}
          <Route path="/signin" element={<SignIn />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="select-patient" element={<SelectPatient/>} />, 
          {/* Main App Routes (under sidebar layout) */}
          <Route element={<SidebarLayout />}>
            <Route path="/" element={<SelectPatient />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/reports" element={<Reports />} />
            <Route path="/chatbot" element={<Chatbot />} />
            <Route path="/upload" element={<UploadFiles />} />
          </Route>
        </Routes>
      </PatientProvider>
    </Router>
  );
};

export default App;
