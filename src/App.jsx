import { useState, useEffect } from "react";
import { Routes, Route, useNavigate } from "react-router-dom";

import Sidebar from "./components/Sidebar/sidebar";
import Header from "./components/Header/header";
import Home from "./components/Home/home";
import Dashboard from "./components/Dashboard/dashboard";
import TimeSheet from "./components/Timesheet/timesheet";
import ScreenShot from "./components/ScreenShot/screenshot";
import Projects from "./components/Projects/projects";
import ProjectList from "./components/Projects/ProjectList";
import Teams from "./components/Teams/teams";
import Reports from "./components/Report/report";
import TimeOff from "./components/TimeOff/timeoff";
import Chat from "./components/Chat/chat";
import Notification from "./components/Notifications/notification";
import Billing from "./components/Billing/billing";
import Attendence from "./components/Report/attendence";
import TaskProcess from "./components/taskProcess";
import Timeline from "./components/Report/Timeline";
import Tasklog from "./components/Report/Tasklog";
import Leave from "./components/TimeOff/Leave";
import Holiday from "./components/TimeOff/Holiday";
import Member from "./components/Teams/Member";
import Profile from "./components/Profile/profile";


import LoginPage from "./components/Login/LoginPage";
import RegisterPage from "./components/Registration/RegisterPage"; // ✅ Add this

import "./App.css";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    return sessionStorage.getItem("isLoggedIn") === "true";
    
  });

  const [activeView, setActiveView] = useState(() => {
    return sessionStorage.getItem("activeView") || "home";
  });

  useEffect(() => {
    sessionStorage.setItem("activeView", activeView);
  }, [activeView]);

  const navigate = useNavigate();

  const handleLoginSuccess = () => {
    sessionStorage.setItem("isLoggedIn", "true");
    setIsLoggedIn(true);
    navigate("/"); // Redirect to home after login
  };

  const renderContent = () => {
    switch (activeView) {
      case "home": return <Home />;
      case "dashboard": return <Dashboard />;
      case "timesheet": return <TimeSheet />;
      case "screenshot": return <ScreenShot />;
      case "projects": return <Projects />;
      case "projectList": return (<><Projects /><ProjectList /></>);
      case "taskProcess": return (<><Projects /><TaskProcess /></>);
      case "teams": return <Teams />;
      case "member": return <Member />;
      case "teamsSub": return <Teams />;
      case "reports":
      case "attendance": return <Attendence />;
      case "timeline": return <Timeline />;
      case "taskLog": return <Tasklog />;
      case "timeoff":
      case "leave": return <Leave />;
      case "holiday": return <Holiday />;
      case "chat": return <Chat />;
      case "notifications": return <Notification />;
      case "billing": return <Billing />;
      default: return <Home />;
    }
  };

  return (
    <Routes>
      <Route
        path="/"
        element={
          isLoggedIn ? (
            <div className="app-layout">
              <Sidebar setActiveView={setActiveView} activeView={activeView} />
              <div className="main-content">
                <Header activeView={activeView} />
                <div className="content-body">{renderContent()}</div>
              </div>
            </div>
          ) : (
            <LoginPage onLoginSuccess={handleLoginSuccess} />
          )
        }
      />
      <Route path="/register" element={<RegisterPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/members" element={<Member />} /> 👈 Route add
          <Route path="/profile" element={<Profile />} />
    </Routes>
    
  );
}

export default App;
