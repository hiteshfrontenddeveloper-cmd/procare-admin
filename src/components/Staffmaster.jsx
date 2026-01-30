import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Table from "react-bootstrap/Table";
import Dropdown from "react-bootstrap/Dropdown";
import DatePicker from "react-datepicker";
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

export default function Staffmaster() {

  const tableData = [
    {
      id: 1,
      name: "Namrata Parmer",
      service: "Denting & Painting, Ceramic Coating, AMC Contracts",
      contact: "+91 98765 43210",
      date: new Date("2025-12-15"),
      userimg: "https://randomuser.me/api/portraits/women/20.jpg"
    },
    {
      id: 2,
      name: "Namrata Parmer",
      service: "Denting & Painting, Ceramic Coating, AMC Contracts",
      contact: "+91 98765 43210",
      date: new Date("2025-12-15"),
      userimg: "https://randomuser.me/api/portraits/men/75.jpg"
    },
    {
      id: 3,
      name: "Namrata Parmer",
      service: "Denting & Painting, Ceramic Coating, AMC Contracts",
      contact: "+91 98765 43210",
      date: new Date("2025-12-15"),
      userimg: "https://randomuser.me/api/portraits/women/78.jpg"
    },
  ];


  // SEARCH
  const [searchTerm, setSearchTerm] = useState("");

  // DATE RANGE
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);

  // PAGINATION
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  // FILTER LOGIC (SEARCH + DATE)
  const filteredData = tableData.filter((item) => {
    const search = searchTerm.toLowerCase();

    const matchesSearch =
      item.id.toString().includes(search) ||
      item.name.toLowerCase().includes(search) ||
      item.service.toLowerCase().includes(search) ||
      item.contact.toLowerCase().includes(search);

    const matchesDate =
      (!startDate || item.date >= startDate) &&
      (!endDate || item.date <= endDate);

    return matchesSearch && matchesDate;
  });


  // PAGINATION CALC
  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const indexOfLast = currentPage * itemsPerPage;
  const indexOfFirst = indexOfLast - itemsPerPage;
  const currentItems = filteredData.slice(indexOfFirst, indexOfLast);

  // RESET PAGE ON FILTER
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, startDate, endDate]);

  return (
    <>
      <div className="row">
        <div className="col-md-4">
          <h2>Staff</h2>
          <nav aria-label="breadcrumb">
            <ol className="breadcrumb">
              <li className="breadcrumb-item">
                <Link to="/">Dashboard</Link>
              </li>
              <li className="breadcrumb-item active">Staff</li>
            </ol>
          </nav>
        </div>
        <div className="col-md-8 text-end ">
          {/* FILTER BAR */}
          <div className="d-flex justify-content-end align-items-center mb-4">
            <Tablesearch
              value={searchTerm}
              onChange={setSearchTerm}
            />

            <button className="btn-border mx-3">
              <img src={calendericon} alt="" className="me-2" />
              Export Excel
            </button>
            <Link className="btn btn-primary d-flex align-items-center" to="/staff-master/add">
              <img alt="plusicon" className="me-2" src={plusicon} /> Add Staff
            </Link>
          </div>
        </div>
      </div>



      <div className="card my-card  border-0 shadow-sm">
        <div className="card-body ">
          <Table className="border-top-0">
            <thead className="border-top-0">
              <tr>
                <th>#</th>
                <th>Staff</th>
                <th>Contact Number</th>
                <th>Services</th>
              </tr>
            </thead>
            <tbody>
              {currentItems.length ? (
                currentItems.map((item) => (
                  <tr key={item.id}>
                    <td>{item.id}</td>
                    <td>
                      <div className="d-flex align-items-center">
                        <img src={item.userimg} className="rounded-circle me-3" width="35" height="35" alt="" />
                        <span className="fw-medium">{item.name}</span>
                      </div>
                    </td>
                    <td>{item.contact}</td>
                    <td>
                      <Dropdown className="d-flex align-items-center justify-content-between position-relative">
                        {item.service}
                        <Dropdown.Toggle className="border-0 bg-transparent dropdown dots3">
                          <img src={dots3} alt="" />
                        </Dropdown.Toggle>
                        <Dropdown.Menu>
                          <Dropdown.Item>
                            <img src={editicon} alt="" /> Edit
                          </Dropdown.Item>
                          <Dropdown.Item>
                            <img src={deleteicon} alt="" /> Delete
                          </Dropdown.Item>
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
