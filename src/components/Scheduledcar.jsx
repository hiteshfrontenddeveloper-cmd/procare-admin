import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Table from "react-bootstrap/Table";
import Dropdown from "react-bootstrap/Dropdown";
import "react-datepicker/dist/react-datepicker.css";
// import { BsSearch } from "react-icons/bs";

import { Tablesearch } from "../components/Tablesearch";
import { Pagination } from "../components/Pagination";


// icons
import dots3 from "../img/dots3.png";
import editicon from "../img/edit.svg";
import deleteicon from "../img/delete.svg";
import calendericon from "../img/export_notes.svg";
import plusicon from "../img/plus-white.svg";

export default function Scheduledcar() {

  const tableData = [
    {
      id: 1,
      clientname: "Naisha Chakrabarti	",
      service: "Ceramic Coating",
      subscription: "Yes",
      schedule: "Pickup",
      dueon: new Date("2025-12-01"),
      contact: "+91 98765 43210",
      paymentstatus: "Delayed",
    },
    {
      id: 2,
      clientname: "Naisha Chakrabarti	",
      service: "Ceramic Coating",
      subscription: "Yes",
      schedule: "Pickup",
      dueon: new Date("2025-12-10"),
      contact: "+91 98765 43210",
      paymentstatus: "On Time",
    },
    {
      id: 3,
      clientname: "Naisha Chakrabarti	",
      service: "Ceramic Coating",
      subscription: "Yes",
      schedule: "Pickup",
      dueon: new Date("2025-12-15"),
      contact: "+91 98765 43210",
      paymentstatus: "On Time",

    },
    {
      id: 4,
      clientname: "Naisha Chakrabarti	",
      service: "Ceramic Coating",
      subscription: "Yes",
      schedule: "Pickup",
      dueon: new Date("2025-12-09"),
      contact: "+91 98765 43210",
      paymentstatus: "On Time",

    },
    {
      id: 5,
      clientname: "Naisha Chakrabarti	",
      service: "Ceramic Coating",
      subscription: "Yes",
      schedule: "Pickup",
      dueon: new Date("2025-12-22"),
      contact: "+91 98765 43210",
      paymentstatus: "Delayed",

    },
    {
      id: 6,
      clientname: "Naisha Chakrabarti	",
      service: "Ceramic Coating",
      subscription: "Yes",
      schedule: "Pickup",
      dueon: new Date("2025-12-24"),
      contact: "+91 98765 43210",
      paymentstatus: "On Time",

    },
  ];


  // SEARCH
  const [searchTerm, setSearchTerm] = useState("");



  // PAGINATION
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  // FILTER LOGIC (SEARCH + DATE)
  const filteredData = tableData.filter((item) => {
    const search = searchTerm.toLowerCase();
    const formattedDate = new Date(item.dueon)
      .toISOString()
      .split("T")[0];

    const matchesSearch =
      item.id.toString().includes(search) ||
      item.clientname.toLowerCase().includes(search) ||
      item.service.toLowerCase().includes(search) ||
      item.subscription.toLowerCase().includes(search) ||
      item.schedule.toLowerCase().includes(search) ||
      formattedDate.toLowerCase().includes(search) ||
      item.paymentstatus.toLowerCase().includes(search) ||
      item.contact.toLowerCase().includes(search);
    return matchesSearch;
  });

  // PAGINATION CALC
  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const indexOfLast = currentPage * itemsPerPage;
  const indexOfFirst = indexOfLast - itemsPerPage;
  const currentItems = filteredData.slice(indexOfFirst, indexOfLast);

  // RESET PAGE ON FILTER
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm]);

  return (
    <>
      <div className="row">
        <div className="col-md-4">
          <h2>Scheduled Car Pick Up & Drop</h2>
          <nav aria-label="breadcrumb">
            <ol className="breadcrumb">
              <li className="breadcrumb-item">
                <Link to="/">Dashboard</Link>
              </li>
              <li className="breadcrumb-item active">Schedule</li>
            </ol>
          </nav>
        </div>
        <div className="col-md-8 text-end ">
          {/* FILTER BAR */}
          <div className="d-flex justify-content-end align-items-center mb-4 ">
            <Tablesearch
              value={searchTerm}
              onChange={setSearchTerm}
              style={{ "marginLeft": "20px" }}
            />
            <button className="btn-border mx-3">
              <img src={calendericon} alt="" className="me-3" />
              Export Excel
            </button>
            <Link className="btn btn-primary d-flex align-items-center" to="/scheduled-car/add">
              <img alt="plusicon" className="me-2" src={plusicon} /> Add Schedule
            </Link>
          </div>
        </div>
      </div>
      <hr />


      <div className="card my-card  border-0 shadow-sm">
        <div className="card-body ">
          <Table className="border-top-0">
            <thead className="border-top-0">
              <tr>
                <th>#</th>
                <th>Client Name</th>
                <th>Service</th>
                <th>Subscription Applicable</th>
                <th>Schedule For</th>
                <th>Due On</th>
                <th>Contact Number</th>
                <th>Status</th>
              </tr>
            </thead>



            <tbody>
              {currentItems.length ? (
                currentItems.map((item) => (
                  <tr key={item.id}>
                    <td>{item.id}</td>
                    <td>{item.clientname}</td>
                    <td>{item.service}</td>
                    <td>{item.subscription}</td>
                    <td>{item.schedule}</td>
                    <td>{item.dueon.toLocaleDateString("en-GB")}</td>
                    <td>{item.contact} </td>
                    <td>
                      <Dropdown className="d-flex align-items-center justify-content-between position-relative">
                        <span className={
                          ["On Time"].includes(item.paymentstatus)
                            ? "green-btn"
                            : ["Delayed"].includes(item.paymentstatus)
                              ? "red-btn"
                              : ""
                        }>
                          {item.paymentstatus}
                        </span>
                        <Dropdown.Toggle className="border-0 bg-transparent dropdown dots3">
                          <img src={dots3} alt="" />
                        </Dropdown.Toggle>
                        <Dropdown.Menu>
                          <Dropdown.Item>
                            <Link  to="/add-schedule?id">
                              <img src={editicon} alt="" /> Edit
                            </Link>
                          </Dropdown.Item>
                          <Dropdown.Item><img src={deleteicon} alt="" /> Delete</Dropdown.Item>
                        </Dropdown.Menu>
                      </Dropdown>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="8" className="text-center">
                    No records found
                  </td>
                </tr>
              )}
            </tbody>
          </Table>

          {/* PAGINATION */}
          {totalPages > 1 && (

            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
            />
          )}

        </div>
      </div>
    </>
  )
}

