import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Table from "react-bootstrap/Table";
import Dropdown from "react-bootstrap/Dropdown";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import DateRangePicker from "../components/DateRangePicker";

// import { BsSearch } from "react-icons/bs";

import { Tablesearch } from "../components/Tablesearch";
import { Pagination } from "../components/Pagination";


// icons
import dots3 from "../img/dots3.png";
import calendericon from "../img/export_notes.svg";
import plusicon from "../img/plus-white.svg";

export default function Servicesales() {

  const tableData = [
    {
      id: 1,
      clientname: "Naisha Chakrabarti	",
      invoicenumber: "PROCAR-C-0001",
      service: "Ceramic Coating",
      saletype: "New",
      staff: "Namrata Parmer",
      deliverytime: "15",
      paymentstatus: "Cash",
      payment: "GST Billing",
      date: new Date("2025-12-15"),
    },
    {
      id: 2,
      clientname: "Naisha Chakrabarti	",
      invoicenumber: "PROCAR-C-0001",
      service: "Ceramic Coating",
      saletype: "New",
      staff: "Namrata Parmer",
      deliverytime: "15",
      paymentstatus: "Subscription",
      payment: "Card",
      date: new Date("2025-12-15"),
    },
    {
      id: 3,
      clientname: "Naisha Chakrabarti	",
      invoicenumber: "PROCAR-C-0001",
      service: "Ceramic Coating",
      saletype: "New",
      staff: "Namrata Parmer",
      deliverytime: "15",
      paymentstatus: "Partly Paid",
      payment: "Cash Billing",
      date: new Date("2025-12-15"),
    },
    {
      id: 4,
      clientname: "Naisha Chakrabarti	",
      invoicenumber: "PROCAR-C-0001",
      service: "Ceramic Coating",
      saletype: "New",
      staff: "Namrata Parmer",
      deliverytime: "15",
      paymentstatus: "Full Paid",
      payment: "Cash Billing",
      date: new Date("2025-12-15"),
    },
    {
      id: 5,
      clientname: "Naisha Chakrabarti	",
      invoicenumber: "PROCAR-C-0001",
      service: "Ceramic Coating",
      saletype: "New",
      staff: "Namrata Parmer",
      deliverytime: "13",
      paymentstatus: "Unpaid",
      payment: "Cash Billing",
      date: new Date("2025-12-15"),
    },
    {
      id: 6,
      clientname: "Naisha Chakrabarti	",
      invoicenumber: "PROCAR-C-0001",
      service: "Ceramic Coating",
      saletype: "New",
      staff: "Namrata Parmer",
      deliverytime: "15",
      paymentstatus: "Unpaid",
      payment: "Cash Billing",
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
      item.clientname.toLowerCase().includes(search) ||
      item.invoicenumber.toLowerCase().includes(search) ||
      item.service.toLowerCase().includes(search) ||
      item.saletype.toLowerCase().includes(search) ||
      item.staff.toLowerCase().includes(search) ||
      item.deliverytime.toLowerCase().includes(search) ||
      item.paymentstatus.toLowerCase().includes(search) ||
      item.payment.toLowerCase().includes(search);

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
          <h2>Sales</h2>
          <nav aria-label="breadcrumb">
            <ol className="breadcrumb">
              <li className="breadcrumb-item">
                <Link to="/">Dashboard</Link>
              </li>
              <li className="breadcrumb-item active">Service Sales</li>
            </ol>
          </nav>
        </div>
        <div className="col-md-8 text-end ">
          {/* FILTER BAR */}
          <div className="d-flex justify-content-end align-items-center mb-4 ">
            <DateRangePicker
              startDate={startDate}
              endDate={endDate}
              setStartDate={setStartDate}
              setEndDate={setEndDate}
            />
            <button className="btn-border ms-3">
              <img src={calendericon} alt="" className="me-2" />
              Export Excel
            </button>
          </div>
        </div>
      </div>
      <hr />
      <div class="row align-items-center mb-3">
        <div class="col-12 text-end ">
          <div class="d-flex justify-content-end  align-items-center flex-wrap">
            <Tablesearch
              value={searchTerm}
              onChange={setSearchTerm}
              style={{ "marginLeft": "20px" }}
            />
            <div class="text-start mx-4 mb-2 lh-1">
              <h2 class="mb-0">₹25000</h2>
              <span class="text-gray">Today's Total Sale</span>
            </div>
            <Link className="btn btn-primary d-flex align-items-center" to="/service-sales/add">
              <img alt="plusicon" className="me-2" src={plusicon} /> Add Sales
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
                <th>Client Name</th>
                <th>Invoice Number</th>
                <th>Service</th>
                <th>Sales Type</th>
                <th>Staff</th>
                <th>Delivery Time</th>
                <th>Payment Status</th>
                <th>Payment</th>
              </tr>
            </thead>
            <tbody>
              {currentItems.length ? (
                currentItems.map((item) => (
                  <tr key={item.id}>
                    <td>{item.id}</td>
                    <td>{item.clientname}</td>
                    <td>{item.invoicenumber}</td>
                    <td>{item.service}</td>
                    <td>{item.saletype}</td>
                    <td>{item.staff}</td>
                    <td>{item.deliverytime} Days</td>
                    <td>
                      <span className={
                        ["Cash", "Subscription", "Partly Paid", "Full Paid"].includes(item.paymentstatus)
                          ? "green-btn"
                          : ["Unpaid", "Pending"].includes(item.paymentstatus)
                            ? "red-btn"
                            : ""
                      }>
                        {item.paymentstatus}
                      </span>
                    </td>
                    <td>
                      <Dropdown className="d-flex align-items-center justify-content-between position-relative">
                        {item.payment}
                        <Dropdown.Toggle className="border-0 bg-transparent dropdown dots3">
                          <img src={dots3} alt="" />
                        </Dropdown.Toggle>
                        <Dropdown.Menu>
                          <Dropdown.Item>View Invoice</Dropdown.Item>
                          <Dropdown.Item>Email Invoice</Dropdown.Item>
                          <Dropdown.Item>WhatsApp Invoice</Dropdown.Item>
                          <Dropdown.Item>Edit</Dropdown.Item>
                          <Dropdown.Item>Delete</Dropdown.Item>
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

