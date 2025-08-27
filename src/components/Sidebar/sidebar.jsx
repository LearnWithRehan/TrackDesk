import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import "./sidebar.css";
import { useState } from "react";
import { GrProjects } from "react-icons/gr";
import { TbReportSearch } from "react-icons/tb";

const menuItems = [
  { name: "home", label: "Home", iconClass: "bi bi-house-door-fill" },
  { name: "dashboard", label: "Dashboard", iconClass: "bi bi-speedometer2" },
  { name: "timesheet", label: "TimeSheet", iconClass: "bi bi-table" },
  { name: "screenshot", label: "ScreenShot", iconClass: "bi bi-window-fullscreen" },
  {
    name: "projects",
    label: "Projects",
    iconComponent: GrProjects,
    submenu: [
      { name: "projectList", label: "Project List" },
      { name: "taskProcess", label: "Task Process" },
    ],
  },
  {
    name: "teams",
    label: "Teams",
    iconClass: "bi bi-microsoft-teams",
    submenu: [
      { name: "member", label: "Member" },
      { name: "teamsSub", label: "Teams" },
    ],
  },
  {
    name: "reports",
    label: "Report",
    iconComponent: TbReportSearch,
    submenu: [
      { name: "attendance", label: "Attendance" },
      { name: "timeline", label: "Timeline" },
      { name: "taskLog", label: "Task log" },
    ],
  },
  {
    name: "timeoff",
    label: "TimeOff",
    iconClass: "bi bi-clock-history",
    submenu: [
      { name: "leave", label: "Leave" },
      { name: "holiday", label: "Holiday" },
    ],
  },
  { name: "chat", label: "Chat (beta)", iconClass: "bi bi-chat-dots-fill" },
  { name: "notifications", label: "Notification", iconClass: "bi bi-bell-slash-fill" },
  { name: "billing", label: "Billing", iconClass: "bi bi-receipt-cutoff" },
  
];

const Sidebar = ({ setActiveView, activeView }) => {
  const [openSubmenus, setOpenSubmenus] = useState({});

  const toggleSubmenu = (name) =>
    setOpenSubmenus((prev) => ({ ...prev, [name]: !prev[name] }));

  const isSubmenuActive = (submenu) =>
    submenu?.some(({ name }) => name === activeView);

  const renderMenuItem = ({ name, label, iconClass, iconComponent: IconComp, submenu }) => {
    const isActive = activeView === name || isSubmenuActive(submenu);
    const submenuOpen = openSubmenus[name] || false;

    if (submenu) {
      return (
        <li key={name}>
          <a
            href="#"
            className={`nav-link d-flex justify-content-between align-items-center ${
              isActive || submenuOpen ? "active" : "link-body-emphasis"
            }`}
            onClick={(e) => {
              e.preventDefault();
              toggleSubmenu(name);
              setActiveView(name);
            }}
          >
            <div className="d-flex align-items-center">
              {IconComp ? <IconComp style={{ marginRight: 10 }} /> : <i className={`${iconClass} me-2`} />}
              {label}
            </div>
            <i className={`bi ${submenuOpen ? "bi-caret-down-fill" : "bi-caret-right-fill"}`}></i>
          </a>
          {submenuOpen && (
            <ul className="nav flex-column ms-4">
              {submenu.map(({ name: subName, label: subLabel }) => (
                <li key={subName}>
                  <a
                    href="#"
                    className={`nav-link ${activeView === subName ? "active" : "link-body-emphasis"}`}
                    onClick={() => setActiveView(subName)}
                  >
                    {subLabel}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </li>
      );
    }

    return (
      <li key={name}>
        <a
          href="#"
          className={`nav-link ${isActive ? "active" : "link-body-emphasis"}`}
          onClick={() => setActiveView(name)}
        >
          {IconComp ? <IconComp style={{ marginRight: 10 }} /> : <i className={`${iconClass} me-2`} />}
          {label}
        </a>
      </li>
    );
  };

  return (
    <div
      className="d-flex flex-column flex-shrink-0 p-3 custom-sidebar"
      style={{ width: 280, height: "100vh", fontSize: 20, backgroundColor: "#fff" }}
    >
      <a
        href="#"
        className="d-flex align-items-center mb-3 mb-md-0 me-md-auto link-body-emphasis text-decoration-none"
        onClick={() => setActiveView("home")}
      >
        <img src="./images/petals.jpeg" alt="Logo" width={50} height={43} className="me-2" />
        <span className="fs-4">Petals Tech</span>
      </a>

      <hr />

      <ul className="nav nav-pills flex-column mb-auto">
        {menuItems.map(renderMenuItem)}
      </ul>

      <hr />

     
    </div>
  );
};

export default Sidebar;
