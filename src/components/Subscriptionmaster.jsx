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

export default function Subscriptionmaster() {

  const tableData = [
    {
      id: 1,
      sname: "Full Clean Service",
      price: "4500",
      tax: "550",
      validity:"180",
      services:"Clean Service (4) | Mechanicals (1) | Denting & Painting (1)",
      date: new Date("2025-12-15"),
    },
    {
      id: 2,
      sname: "Full Clean Service",
      price: "6500",
      tax: "550",
      validity:"180",
      services:"Clean Service (4) | Mechanicals (1) | Denting & Painting (1)",
      date: new Date("2025-12-15"),
    },
    {
      id: 3,
      sname: "Full Clean Service",
      price: "7500",
      tax: "550",
      validity:"180",
      services:"Clean Service (4) | Mechanicals (1) | Denting & Painting (1)",
      date: new Date("2025-12-15"),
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
      item.sname.toLowerCase().includes(search) ||
      item.price.toLowerCase().includes(search) ||
      item.tax.toLowerCase().includes(search) ||
      item.validity.toLowerCase().includes(search) ||
      item.services.toLowerCase().includes(search) ;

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
          <h2>Subscription</h2>
          <nav aria-label="breadcrumb">
            <ol className="breadcrumb">
              <li className="breadcrumb-item">
                <Link to="/">Dashboard</Link>
              </li>
              <li className="breadcrumb-item active">Subscription</li>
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
            <Link className="btn btn-primary d-flex align-items-center" to="/subscription-master/add">
              <img alt="plusicon" className="me-2" src={plusicon} /> Add Subscription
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
                <th>Subscription Name </th>
                <th>Price</th>
                <th>Tax</th>
                <th>Validity</th>
                <th>Services & Quantity Applicable</th>
              </tr>
            </thead>
            <tbody>
              {currentItems.length ? (
                currentItems.map((item) => (
                  <tr key={item.id}>
                    <td>{item.id}</td>
                    <td>{item.sname}</td>
                    <td>{item.price}</td>
                    <td>{item.tax}</td>
                    <td>{item.validity}</td>
                    <td>
                      <Dropdown className="d-flex align-items-center justify-content-between position-relative">
                        {item.services}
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
