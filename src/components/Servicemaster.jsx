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

export default function Servicemaster() {

  const tableData = [
    {
      id: 1,
      servicename: "Ceramic Coating",
      cartype: "Hatchbach",
      price: "4500",
      tax: "550",
      duration: "15",
      paymentcollection: "Full",
      paymentpending: "pending"
    },
    {
      id: 2,
      servicename: "Ceramic Coating",
      cartype: "Hatchbach",
      price: "4500",
      tax: "550",
      duration: "15",
      paymentcollection: "Full",
      paymentpending: "No Due"
    },
    {
      id: 3,
      servicename: "Ceramic Coating",
      cartype: "Hatchbach",
      price: "4500",
      tax: "550",
      duration: "15",
      paymentcollection: "Full",
      paymentpending: "No Due"

    },
    {
      id: 4,
      servicename: "Ceramic Coating",
      cartype: "Hatchbach",
      price: "4500",
      tax: "550",
      duration: "15",
      paymentcollection: "Full",
      paymentpending: "pending"

    },
    {
      id: 5,
      servicename: "Ceramic Coating",
      cartype: "Hatchbach",
      price: "4500",
      tax: "550",
      duration: "15",
      paymentcollection: "Full",
      paymentpending: "pending"

    },
    {
      id: 6,
      servicename: "Ceramic Coating",
      cartype: "Hatchbach",
      price: "4500",
      tax: "550",
      duration: "15",
      paymentcollection: "Full",
      paymentpending: "pending"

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
   
    const matchesSearch =
      item.id.toString().includes(search) ||
      item.servicename.toLowerCase().includes(search) ||
      item.cartype.toLowerCase().includes(search) ||
      item.price.toLowerCase().includes(search) ||
      item.tax.toLowerCase().includes(search) ||
      item.duration.toLowerCase().includes(search) ||
      item.paymentcollection.toLowerCase().includes(search) ||
      item.paymentpending.toLowerCase().includes(search) ;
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
          <h2>Services</h2>
          <nav aria-label="breadcrumb">
            <ol className="breadcrumb">
              <li className="breadcrumb-item">
                <Link to="/">Dashboard</Link>
              </li>
              <li className="breadcrumb-item active">Services</li>
            </ol>
          </nav>
        </div>
        <div className="col-md-8 text-end ">
          {/* FILTER BAR */}
          <div className="d-flex justify-content-end align-items-center mb-4 ">
            <Tablesearch
              value={searchTerm}
              onChange={setSearchTerm}
            />
            <button className="btn-border mx-3">
              <img src={calendericon} alt="" className="me-3" />
              Export Excel
            </button>
            <Link className="btn btn-primary d-flex align-items-center" to="/service-master/add">
              <img alt="plusicon" className="me-2" src={plusicon} /> Add Services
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
                <th>Service Name</th>
                <th>Car Type</th>
                <th>Price</th>
                <th>Tax</th>
                <th>Duration</th>
                <th>Payment Collection</th>
                <th>Pending Payments</th>
              </tr>
            </thead>
            <tbody>
              {currentItems.length ? (
                currentItems.map((item) => (
                  <tr key={item.id}>
                    <td>{item.id}</td>
                    <td>{item.servicename}</td>
                    <td>{item.cartype}</td>
                    <td>₹{item.price}</td>
                    <td>₹{item.tax}</td>
                    <td>{item.duration} Days</td>
                    <td>{item.paymentcollection} </td>
                    <td>
                      <Dropdown className="d-flex align-items-center justify-content-between position-relative">
                        <span className={
                          ["No Due"].includes(item.paymentpending)
                            ? "green-btn"
                            : ["Pending"].includes(item.paymentpending)
                              ? "Pending"
                              : ""
                        }>
                          {item.paymentpending}
                        </span>
                        <Dropdown.Toggle className="border-0 bg-transparent dropdown dots3">
                          <img src={dots3} alt="" />
                        </Dropdown.Toggle>
                        <Dropdown.Menu>
                          <Dropdown.Item> <img src={editicon} alt="" /> Edit</Dropdown.Item>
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

