import React from "react";
import { Link, useLocation } from "react-router-dom";

// icons
import overview from "./img/sideicons1.svg";
import reports from "./img/side-icons2.svg";
import servicesales from "./img/side-icons9.svg";
import expense from "./img/side-icons10.svg";
import schedulecar from "./img/side-icons11.svg";
import clientmaster from "./img/side-icons3.svg";
import servicemaster from "./img/side-icons4.svg";
import subscriptionmaster from "./img/side-icons5.svg";
import taxtnmaster from "./img/side-icons6.svg";
import staffnmaster from "./img/side-icons7.svg";
import useraccess from "./img/side-icons8.svg";
import logout from "./img/logout.png";



export default function Leftsidebar() {
  const location = useLocation();

  // ACTIVE helper
  const isActive = (path) =>
    location.pathname === path ||
    location.pathname.startsWith(path + "/");

  return (
    <nav className="panel-menu ps-0">
      <ul className="panel-menu ps-0">
        <li className="mb-3 ps-3">
          <Link to="/" className="fw-bold ">Dashboard</Link>
        </li>

        <li className={`d-flex parent-list-item ${isActive("/") ? "active" : ""}`}>
          <Link to="/" className="menu-link">
            <img src={overview} alt="Overview" />
            Overview
          </Link>
        </li>

        <li className={`d-flex parent-list-item ${isActive("/reports") ? "active" : ""}`}>
          <Link to="/reports" className="menu-link">
            <img src={reports} alt="Reports" />
            Reports
          </Link>
        </li>

        <li className={`d-flex parent-list-item ${isActive("/service-sales") ? "active" : ""}`}>
          <Link to="/service-sales" className="menu-link">
            <img src={servicesales} alt="Service Sales" />
            Service Sales
          </Link>
        </li>

        <li className={`d-flex parent-list-item ${isActive("/add-expense") ? "active" : ""}`}>
          <Link to="/add-expense" className="menu-link">
            <img src={expense} alt="Expense" />
            Expense
          </Link>
        </li>

        <li className={`d-flex parent-list-item ${isActive("/scheduled-car") ? "active" : ""}`}>
          <Link to="/scheduled-car" className="menu-link">
            <img src={schedulecar} alt="Schedule Car" />
            Schedule Car
          </Link>
        </li>

        <li className={`d-flex parent-list-item ${isActive("/client-master") ? "active" : ""}`}>
          <Link to="/client-master" className="menu-link">
            <img src={clientmaster} alt="Client Master" />
            Client Master
          </Link>
        </li>

        <li className={`d-flex parent-list-item ${isActive("/service-master") ? "active" : ""}`}>
          <Link to="/service-master" className="menu-link">
            <img src={servicemaster} alt="Service Master" />
            Service Master
          </Link>
        </li>

        <li className={`d-flex parent-list-item ${isActive("/subscription-master") ? "active" : ""}`}>
          <Link to="/subscription-master" className="menu-link">
            <img src={subscriptionmaster} alt="Subscription Master" />
            Subscription Master
          </Link>
        </li>

        <li className={`d-flex parent-list-item ${isActive("/tax-master") ? "active" : ""}`}>
          <Link to="/tax-master" className="menu-link">
            <img src={taxtnmaster} alt="Tax Master" />
            Tax Master
          </Link>
        </li>

        <li className={`d-flex parent-list-item ${isActive("/staff-master") ? "active" : ""}`}>
          <Link to="/staff-master" className="menu-link">
            <img src={staffnmaster} alt="Staff Master" />
            Staff Master
          </Link>
        </li>

        <li className={`d-flex parent-list-item ${isActive("/users") ? "active" : ""}`}>
          <Link to="/users" className="menu-link">
            <img src={useraccess} alt="User Access" />
            User Access
          </Link>
        </li>
        <li className={`d-flex parent-list-item ${isActive("/login") ? "active" : ""}`}>
          <Link to="/login" className="menu-link">
            <img src={logout} alt="User Access" />
            Logout
          </Link>
        </li>

      </ul>
    </nav>
  );
}
