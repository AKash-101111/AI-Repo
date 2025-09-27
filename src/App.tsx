import { useState } from "react";
import { Navigation } from "./components/Navigation";
import { LoginScreen } from "./components/LoginScreen";
import { MedicalReportScreen } from "./components/MedicalReportScreen";
import { PrescriptionScreen } from "./components/PrescriptionScreen";
import { DecisionSupportScreen } from "./components/DecisionSupportScreen";
import { PatientDashboard } from "./components/PatientDashboard";
import { DoctorIntegration } from "./components/DoctorIntegration";
import { MapsIntegration } from "./components/MapsIntegration";

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [activeScreen, setActiveScreen] = useState('dashboard');
  const [darkMode, setDarkMode] = useState(false);
  const [language, setLanguage] = useState('en');

  const handleLogin = () => {
    setIsLoggedIn(true);
  };

  if (!isLoggedIn) {
    return (
      <div className={darkMode ? 'dark' : ''}>
        <LoginScreen onLogin={handleLogin} language={language} />
      </div>
    );
  }

  const renderScreen = () => {
    switch (activeScreen) {
      case 'reports':
        return <MedicalReportScreen language={language} />;
      case 'prescriptions':
        return <PrescriptionScreen language={language} />;
      case 'decisions':
        return <DecisionSupportScreen language={language} />;
      case 'dashboard':
        return <PatientDashboard language={language} />;
      case 'doctor':
        return <DoctorIntegration language={language} />;
      case 'maps':
        return <MapsIntegration language={language} />;
      default:
        return <PatientDashboard language={language} />;
    }
  };

  return (
    <div className={darkMode ? 'dark' : ''}>
      <div className="min-h-screen bg-background">
        <Navigation 
          activeScreen={activeScreen}
          setActiveScreen={setActiveScreen}
          darkMode={darkMode}
          setDarkMode={setDarkMode}
          language={language}
          setLanguage={setLanguage}
        />
        <main>
          {renderScreen()}
        </main>
      </div>
    </div>
  );
}