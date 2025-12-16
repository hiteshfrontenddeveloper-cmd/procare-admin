import React from "react";
import { Link } from "react-router-dom";

// Left menu icons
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



export default function Leftsidebar() {
  return (
    <nav className="panel-menu ps-0 d-flex flex-column gap-2">
      <ul className="panel-menu ps-0">
        <li className="d-flex parent-list-item"> <Link to="/" className="fw-bold">Dashboard</Link></li>
        <li className="d-flex parent-list-item">
          <Link to="/">
            <img src={overview} alt="Overview" />
            Overview
          </Link>
        </li>
        <li className="d-flex parent-list-item">
          <Link to="/expense">
            <img src={reports} alt="reports" />
            Reports
          </Link>
        </li>
        <li className="d-flex parent-list-item">
          <Link to="/service-sales">
            <img src={servicesales} alt="Service Sales" />
            Service Sales
          </Link>
        </li>
        <li className="d-flex parent-list-item">
          <Link to="/add-expense">
            <img src={expense} alt="Expense" />
            Expense
          </Link>
        </li>
        <li className="d-flex parent-list-item">
          <Link to="/scheduled-car">
            <img src={schedulecar} alt="Schedule Car" />
            Schedule Car
          </Link>
        </li>
        <li className="d-flex parent-list-item">
          <Link to="/client-master">
            <img src={clientmaster} alt="Client Master" />
            Client Master
          </Link>
        </li>
        <li className="d-flex parent-list-item">
          <Link to="/service-master">
            <img src={servicemaster} alt="Service Master" />
            Service Master
          </Link>
        </li>
         <li className="d-flex parent-list-item">
          <Link to="/subscription-master">
            <img src={subscriptionmaster} alt="Subscription Master" />
            Subscription Master
          </Link>
        </li>
        <li className="d-flex parent-list-item">
          <Link to="/tax-master">
            <img src={taxtnmaster} alt="Tax Master" />
            Tax Master
          </Link>
        </li>
        <li className="d-flex parent-list-item">
          <Link to="/staff-master">
            <img src={staffnmaster} alt="Staff Master" />
            Staff Master
          </Link>
        </li>
         <li className="d-flex parent-list-item">
          <Link to="/users">
            <img src={useraccess} alt="User Access" />
            User Access
          </Link>
        </li> 
      </ul>
    </nav>
  );
}
