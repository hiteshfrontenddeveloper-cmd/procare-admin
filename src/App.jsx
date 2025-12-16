import React from "react";
import { BrowserRouter, Routes, Route } from "react-router";
import Expenseform from "./components/Expenseform";
import Addclient from "./components/Addclient";
import Addsales from "./components/Addsales";
import Addexpense from "./components/Addexpense";
import Setting from "./components/Setting";
import Servicesales from "./components/Servicesales";
import Scheduledcar from "./components/Scheduledcar";
import Clientmaster from "./components/Clientmaster";
import Servicemaster from "./components/Servicemaster";
import Subscriptionmaster from "./components/Subscriptionmaster";
import Taxmaster from "./components/Taxmaster";
import Staffmaster from "./components/Staffmaster";
import Users from "./components/Users";




import Header from "./components/Header";
import Leftsidebar from "./Leftsidebar";
import Dashboard from "./components/Dashboard";
import Overview from "./components/Overview";

import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";

import "./App.css";


function App() {
  return (
    <BrowserRouter>
      <Header />
      <Container fluid className="">
        <Row>
          {/* LEFT MENU */}
          <Col xs className="col-md-2 left-menu pt-4">
            <Leftsidebar />
          </Col>

          {/* RIGHT SIDE PAGE CONTENT */}
          <Col xs className="col-md-10 right ">
          <div className="bg-body-tertiary p-5">          
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/overview" element={<Overview />} />
              <Route path="/expense" element={<Expenseform />} />
              <Route path="/add-client" element={<Addclient />} />
              <Route path="/add-sales" element={<Addsales />} />
              <Route path="/add-expense" element={<Addexpense />} />
              <Route path="/setting" element={<Setting />} />   
              <Route path="/service-sales" element={<Servicesales />} />  
              <Route path="/scheduled-car" element={<Scheduledcar />} />      
              <Route path="/client-master" element={<Clientmaster />} />      
              <Route path="/service-master" element={<Servicemaster />} /> 
              <Route path="/subscription-master" element={<Subscriptionmaster />} />  
              <Route path="/tax-master" element={<Taxmaster />} />       
              <Route path="/staff-master" element={<Staffmaster />} />       
              <Route path="/users" element={<Users />} />       
                 
              

            </Routes>
            </div>
          </Col>
        </Row>
      </Container>
    </BrowserRouter>
  );
}

export default App;
