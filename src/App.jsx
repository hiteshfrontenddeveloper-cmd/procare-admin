import React from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  useLocation
} from "react-router-dom";

// Pages
import Login from "./Login";
import Dashboard from "./components/Dashboard";
import Reports from "./components/Reports";
import Servicesales from "./components/Servicesales";
import Addsales from "./components/Addsales";
import Profile from "./components/Profile";
import Addexpense from "./components/Addexpense";
import Scheduledcar from "./components/Scheduledcar";
import Clientmaster from "./components/Clientmaster";
import Addclient from "./components/Addclient";
import Servicemaster from "./components/Servicemaster";
import Addervicemaster from "./components/Addervicemaster";
import Subscriptionmaster from "./components/Subscriptionmaster";
import Addsubscription from "./components/Addsubscription";
import Taxmaster from "./components/Taxmaster";
import Staffmaster from "./components/Staffmaster";
import Addstaff from "./components/Addstaff";
import Users from "./components/Users";
import Addusers from "./components/Addusers";
import Addschedule from "./components/Addschedule";

// Layout
import Header from "./components/Header";
import Leftsidebar from "./Leftsidebar";

// Bootstrap
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";

import "./App.css";

function Layout({ children }) {
  const location = useLocation();
  const isLogin = location.pathname === "/login";

  if (isLogin) return children;

  return (
    <>
      <Header />
      <Container fluid>
        <Row>
          <Col md={2} className="left-menu">
            <Leftsidebar /> 
            
          </Col>

          <Col md={10} className="right-content bg-body-tertiary p-5">
            {children}
          </Col>
        </Row>
      </Container>
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          {/* LOGIN */}
          <Route path="/login" element={<Login />} />          

          {/* DASHBOARD */}
          <Route path="/" element={<Dashboard />} />
          <Route path="/dashboard" element={<Dashboard />} />

          {/* REPORTS */}
          <Route path="/reports" element={<Reports />} />

          {/* SERVICE SALES */}
          <Route path="/service-sales" element={<Servicesales />} />
          <Route path="/service-sales/add" element={<Addsales />} />

          {/* EXPENSE */}
          <Route path="/add-expense" element={<Addexpense />} />

          {/* SCHEDULE */}
          <Route path="/scheduled-car" element={<Scheduledcar />} />
          <Route path="/scheduled-car/add" element={<Addschedule />} />

          {/* CLIENT */}
          <Route path="/client-master" element={<Clientmaster />} />
          <Route path="/client-master/add" element={<Addclient />} />

          {/* SERVICE MASTER */}
          <Route path="/service-master" element={<Servicemaster />} />
          <Route path="/service-master/add" element={<Addervicemaster />} />

          {/* SUBSCRIPTION */}
          <Route path="/subscription-master" element={<Subscriptionmaster />} />
          <Route path="/subscription-master/add" element={<Addsubscription />} />

          {/* TAX */}
          <Route path="/tax-master" element={<Taxmaster />} />

          {/* STAFF */}
          <Route path="/staff-master" element={<Staffmaster />} />
          <Route path="/staff-master/add" element={<Addstaff />} />

          {/* USERS */}
          <Route path="/users" element={<Users />} />
          <Route path="/users/add" element={<Addusers />} />

          {/* PROFILE */}
          <Route path="/profile" element={<Profile />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;
