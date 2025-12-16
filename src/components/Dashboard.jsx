import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Table from "react-bootstrap/Table";
import Dropdown from "react-bootstrap/Dropdown";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { BsSearch } from "react-icons/bs";

import { Tablesearch } from "../components/Tablesearch";
import { Pagination } from "../components/Pagination";


// icons
import dots3 from "../img/dots3.png";
import editicon from "../img/edit.svg";
import deleteicon from "../img/delete.svg";
import calendericon from "../img/export_notes.svg";

export default function Dashboard() {

  const tableData = [
    {
      id: 1,
      name: "Naisha Chakrabarti",
      service: "Ceramic Coating",
      saleType: "One Time",
      staff: "Namrata Parmer",
      delivery: "15 Days",
      status: "Full Paid",
      statusClass: "green-btn",
      payment: "Card",
      date: new Date("2025-12-15"),
    },
    {
      id: 2,
      name: "Test User",
      service: "Detailing",
      saleType: "Subscription",
      staff: "Manish",
      delivery: "5 Days",
      status: "Unpaid",
      statusClass: "red-btn",
      payment: "UPI",
      date: new Date("2025-12-01"),
    },
    {
      id: 3,
      name: "Naisha Chakrabarti",
      service: "Ceramic Coating",
      saleType: "One Time",
      staff: "Namrata Parmer",
      delivery: "15 Days",
      status: "Half Paid",
      statusClass: "green-btn",
      payment: "Online",
      date: new Date("2025-12-02"),
    },
    {
      id: 4,
      name: "Test User",
      service: "Detailing",
      saleType: "Subscription",
      staff: "Manish",
      delivery: "5 Days",
      status: "Full Paid",
      statusClass: "green-btn",
      payment: "Cash",
      date: new Date("2025-12-03"),
    },
    {
      id: 5,
      name: "Test User",
      service: "Detailing",
      saleType: "Subscription",
      staff: "Manish",
      delivery: "5 Days",
      status: "Full Paid",
      statusClass: "green-btn",
      payment: "Cash",
      date: new Date("2025-12-04"),
    },
    {
      id: 6,
      name: "Test User",
      service: "Detailing",
      saleType: "Subscription",
      staff: "Manish",
      delivery: "5 Days",
      status: "Full Paid",
      statusClass: "green-btn",
      payment: "Cash",
      date: new Date("2025-12-05"),
    },
    {
      id: 7,
      name: "Test User",
      service: "Detailing",
      saleType: "Subscription",
      staff: "Manish",
      delivery: "5 Days",
      status: "Full Paid",
      statusClass: "green-btn",
      payment: "Cash",
      date: new Date("2025-12-06"),
    },
    {
      id: 8,
      name: "Test User",
      service: "Detailing",
      saleType: "Subscription",
      staff: "Manish",
      delivery: "5 Days",
      status: "Full Paid",
      statusClass: "green-btn",
      payment: "Cash",
      date: new Date("2025-12-07"),
    },
    {
      id: 9,
      name: "Test User",
      service: "Detailing",
      saleType: "Subscription",
      staff: "Manish",
      delivery: "5 Days",
      status: "Full Paid",
      statusClass: "green-btn",
      payment: "Cash",
      date: new Date("2025-12-08"),
    },
    {
      id: 10,
      name: "Test User",
      service: "Detailing",
      saleType: "Subscription",
      staff: "Manish",
      delivery: "5 Days",
      status: "Full Paid",
      statusClass: "green-btn",
      payment: "Cash",
      date: new Date("2025-12-09"),
    },
    {
      id: 11,
      name: "Test User",
      service: "Detailing",
      saleType: "Subscription",
      staff: "Manish",
      delivery: "6 Days",
      status: "Full Paid",
      statusClass: "green-btn",
      payment: "UPI",
      date: new Date("2025-12-10"),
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
      item.saleType.toLowerCase().includes(search) ||
      item.staff.toLowerCase().includes(search) ||
      item.delivery.toLowerCase().includes(search) ||
      item.status.toLowerCase().includes(search) ||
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

    <div className="">
      <div className="row">
        <div className="col-md-4">
          <h2>Overview</h2>
          <nav aria-label="breadcrumb">
            <ol className="breadcrumb">
              <li className="breadcrumb-item">
                <Link to="/">Dashboard</Link>
              </li>
              <li className="breadcrumb-item active">Overview</li>
            </ol>
          </nav>
        </div>
        <div className="col-md-8 text-end ">
          {/* FILTER BAR */}
          <div className="d-flex justify-content-end align-items-center mb-4">
            <span className="me-2">Filter</span>
            <DatePicker
              selected={startDate}
              onChange={(date) => setStartDate(date)}
              selectsStart
              startDate={startDate}
              endDate={endDate}
              placeholderText="Start Date"
              dateFormat="dd/MM/yyyy"
              isClearable
              className="me-2"
              popperPlacement="bottom-start"
            />
            <span className="px-3">-</span>
            <DatePicker
              selected={endDate}
              onChange={(date) => setEndDate(date)}
              selectsEnd
              startDate={startDate}
              endDate={endDate}
              minDate={startDate}
              placeholderText="End Date"
              dateFormat="dd/MM/yyyy"
              isClearable
              className="me-2"
            />

            <button className="btn-border ms-3">
              <img src={calendericon} alt="" className="me-2" />
              Export Excel
            </button>
          </div>
        </div>
      </div>
      <hr className="mt-0" />
      <div className="row mb-4 mt-4 align-items-end">
        <div className="col-12 col-lg-3">
          <div className="over-badge">For July 24</div>
          <div className="overview-col">
            <h4 className="sales">Sales</h4>
            <h3 className="text-black fw-bold">₹181,000.00</h3>
          </div>
        </div>
        <div className="col-12 col-lg-3">
          <div className="over-badge">For Today (19 July 24)</div>
          <div className="overview-col">
            <h4 className="sales">Sales</h4>
            <h3 className="text-black fw-bold">₹45,000.00</h3>
          </div>
        </div>
        <div className="col-12 col-lg-6">
          <div className="overview-col col2 ">
            <p className="sales text-white">Payments Received Today (19 July 24)</p>
            <h3 className="text-white fw-bold mb-0 mt-1">₹102,000.00</h3>
          </div>
        </div>
      </div>
      <div className="row mb-4  align-items-end">
        <div className="col-12 col-lg-3">
          <div className="overview-col">
            <h4 className="sales bg-red">Expense</h4>
            <h3 className="text-black fw-bold">₹181,000.00</h3>
          </div>
        </div>
        <div className="col-12 col-lg-3">
          <div className="overview-col">
            <h4 className="sales bg-red">Expense</h4>
            <h3 className="text-black fw-bold">₹45,000.00</h3>
          </div>
        </div>
        <div className="col-12 col-lg-6">
          <div className="overview-col col2 bg-red border-red">
            <p className="sales text-white bg-red">Total Unpaid Amount</p>
            <h3 className="text-white fw-bold mb-0 mt-1">₹126,000.00</h3>
          </div>
        </div>
      </div>
      <div className="row mb-5 mt-4 align-items-end">
        <div className="col-12 col-lg-3">
          <div className="overview-col">
            <h4 className="sales">Profits</h4>
            <h3 className="text-black fw-bold">₹432,000.00</h3>
          </div>
        </div>
        <div className="col-12 col-lg-3">
          <div className="overview-col">
            <h4 className="sales">Profits</h4>
            <h3 className="text-black fw-bold">₹46,000.00</h3>
          </div>
        </div>
        <div className="col-12 col-lg-6">
          <div className="overview-col col2 bg-orange border-orange">
            <p className="sales text-white bg-orange">Pickup Reminders</p>
            <h3 className="text-white fw-bold mb-0 mt-1">12 Pickups</h3>
          </div>
        </div>
      </div>
      <hr className="mt-0" />
      {/* SEARCH */}
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h3 className="mb-0 pb-0">Sales List</h3>
        {/* <div className="position-relative">
          <input
            type="text"
            className="form-control"
            placeholder="Search"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <BsSearch className="position-absolute top-50 end-0 translate-middle-y me-3" />
        </div> */}
        <Tablesearch
          value={searchTerm}
          onChange={setSearchTerm}
        />

      </div>

      {/* TABLE */}
      <div className="card my-card  border-0 shadow-sm">
        <div className="card-body ">
          <Table  className="border-top-0">
            <thead className="border-top-0">
              <tr>
                <th>#</th>
                <th>Client</th>
                <th>Service</th>
                <th>Sales Type</th>
                <th>Staff</th>
                <th>Delivery Time</th>
                <th>Status</th>
                <th>Payment Method</th>
              </tr>
            </thead>
            <tbody>
              {currentItems.length ? (
                currentItems.map((item) => (
                  <tr key={item.id}>
                    <td>{item.id}</td>
                    <td>{item.name}</td>
                    <td>{item.service}</td>
                    <td>{item.saleType}</td>                    
                    <td>{item.staff}</td>
                    <td>{item.delivery}</td>
                    <td>
                      <span className={item.statusClass}>{item.status}</span>
                    </td>
                    <td>
                      <Dropdown className="d-flex align-items-center justify-content-between position-relative">
                        <span>{item.payment}</span>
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
                  <td colSpan="6" className="text-center">
                    No records found
                  </td>
                </tr>
              )}
            </tbody>
          </Table>

          {/* PAGINATION */}
          {totalPages > 1 && (
            // <div className="d-flex gap-2 pagination mt-3">
            //   <button
            //     className="btn"
            //     disabled={currentPage === 1}
            //     onClick={() => setCurrentPage((p) => p - 1)}
            //   >
            //     Prev
            //   </button>

            //   {Array.from({ length: totalPages }, (_, i) => (
            //     <button
            //       className="btn"
            //       key={i}
            //       className={currentPage === i + 1 ? "active pagenav" : "pagenav"}
            //       onClick={() => setCurrentPage(i + 1)}
            //     >
            //       {i + 1}
            //     </button>
            //   ))}

            //   <button
            //     className="btn"
            //     disabled={currentPage === totalPages}
            //     onClick={() => setCurrentPage((p) => p + 1)}
            //   >
            //     Next
            //   </button>
            // </div>

            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
            />
          )}

        </div>
      </div>
    </div>
  );
}
