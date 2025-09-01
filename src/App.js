import "./App.css"
import theme from './theme/theme';
import { ThemeProvider } from '@emotion/react';
import { CssBaseline } from '@mui/material';
import Main from './Pages/main';
import { Route, Routes } from "react-router-dom";
import PatientSignup from "./Pages/patient.signup";
import DoctorSignup from "./Pages/doctor.signup";
import DoctorLogin from "./Pages/doctor.login";
import PatientLogin from "./Pages/patient.login";
import DoctorDashboard from "./Pages/doctor.dashboard";

function App() {
  return (
    <>
      <ThemeProvider theme={theme}>
        <CssBaseline />
          <Routes>
          <Route path="/" element={<Main />} />
          <Route path="/patient-signup" element={<PatientSignup />} />
          <Route path="/patient-login" element={<PatientLogin />} />
          <Route path="/doctor-signup" element={<DoctorSignup />} />
          <Route path="/doctor-login" element={<DoctorLogin />} />
          {/* <Route path="/patient-dashboard" element={<PatientDashboard />} /> */}
          <Route path="/doctor-dashboard" element={<DoctorDashboard />} />
        </Routes>
        <Main />
      </ThemeProvider>
    </>
  );
}

export default App;
