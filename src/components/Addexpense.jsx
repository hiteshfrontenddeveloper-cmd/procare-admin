import React, { useState, useEffect } from "react";
import Table from "react-bootstrap/Table";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import DateRangePicker from "../components/DateRangePicker";

import { Pagination } from "../components/Pagination";
import { Link } from "react-router-dom";
import calendericon from "../img/export_notes.svg";

export default function Addexpense() {

  const tableData = [
    {
      id: 1,
      particulars: "Naisha Chakrabarti",
      expense: "Ceramic Coating",
      date: new Date("2025-12-23"),
    },
    {
      id: 2,
      particulars: "Naisha Chakrabarti",
      expense: "Ceramic Coating",
      date: new Date("2025-12-15"),
    },
    {
      id: 3,
      particulars: "Naisha Chakrabarti",
      expense: "Ceramic Coating",
      date: new Date("2025-12-15"),
    },
    {
      id: 4,
      particulars: "Naisha Chakrabarti",
      expense: "Ceramic Coating",
      date: new Date("2025-12-15"),
    },
  ];

  // DATE RANGE
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);

  // PAGINATION
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  // FILTER LOGIC (SEARCH + DATE)
  const filteredData = tableData.filter((item) => {

    const matchesDate =
      (!startDate || item.date >= startDate) &&
      (!endDate || item.date <= endDate);

    return matchesDate;
  });


  // PAGINATION CALC
  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const indexOfLast = currentPage * itemsPerPage;
  const indexOfFirst = indexOfLast - itemsPerPage;
  const currentItems = filteredData.slice(indexOfFirst, indexOfLast);

  // RESET PAGE ON FILTER
  useEffect(() => {
    setCurrentPage(1);
  }, [startDate, endDate]);

  const currentDate = new Date().toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

  return (
    <>
      <div className="card my-card p-4 border-0 shadow-sm">
        <div className="card-body">
          <div className="row align-items-end">
            <div className="col-12 col-lg-12 col-xl-12 col-xxl-2">
              <h2>Expense</h2>
              <nav aria-label="breadcrumb">
                <ol className="breadcrumb">
                  <li className="breadcrumb-item"><Link to="/">Sales</Link></li>
                  <li className="breadcrumb-item active" >Expense</li>
                </ol>
              </nav>
            </div>
            <div className="col-12 col-lg-12 col-xl-12 col-xxl-10 text-end ">
              <div className="d-flex justify-content-end flex-wrap align-items-start">
                <div className="w-40 d-flex align-items-center mb-2">
                  <DateRangePicker
                    startDate={startDate}
                    endDate={endDate}
                    setStartDate={setStartDate}
                    setEndDate={setEndDate}
                  />
                </div>
                <div className="d-flex position-relative serach mx-2 mb-2">
                  <button type="submit"
                    className="rounded-0 position-absolute border-0 bg-transparent"><i
                      className="fa-solid fa-magnifying-glass text-secondary"></i></button>
                </div>
                <Link to="" className="btn-border me-4 mb-2">
                  <img src={calendericon} alt="" className="me-3" /> Export Excel
                </Link>
                <div className="text-start mb-2">
                  <h2 className="mb-0">₹25000</h2>
                  <span className="text-gray2">Today's Total Expense</span>
                </div>
              </div>
            </div>
          </div>
          <hr />
          <div className="row">
            <div className="col-12 col-lg-12 col-xl-4 col-xxl-4">
              <form action="" className="form-style2 mt-4">
                <div className="row">
                  <div className="col-12 mb-4">
                    <div className="position-relative calendar-icon">
                      <input type="text" placeholder={currentDate} disabled />
                      <img src="img/calendar2.svg" alt="" className="position-absolute calender-icon" />
                    </div>
                  </div>
                  <div className="col-12 mb-4">
                    <input type="text" placeholder="Particulars" />
                  </div>
                  <div className="col-12 mb-4">
                    <input type="text" placeholder="Expense Amount" />
                  </div>
                  <div className="col-12 mb-0">
                    <button className="btn w-100">Add Expense</button>
                  </div>
                </div>
              </form>
            </div>
            <div className="col-12 col-lg-12 col-xl-8 col-xxl-8 ps-3 ps-sm-3 ps-md-3 ps-lg-3 ps-xl-5 ">
              <Table className="table" >
                <thead className="border-top-0 table">
                  <tr>
                    <th width="10%">#</th>
                    <th width="25%">Date </th>
                    <th width="25%">Particulars</th>
                    <th width="40%">Expense</th>
                  </tr>
                </thead>
                <tbody>
                  {currentItems.length ? (
                    currentItems.map((item) => (
                      <tr key={item.id}>
                        <td>{item.id}</td>
                        <td>{item.date.toLocaleDateString("en-GB")}</td>
                        <td>{item.particulars}</td>
                        <td>{item.expense}</td>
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

        </div>
      </div>
    </>
  )
}
