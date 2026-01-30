import React, { useState, useEffect } from "react";
import Table from "react-bootstrap/Table";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import DateRangePicker from "../components/DateRangePicker";
import { Tablesearch } from "./Tablesearch";
import { Pagination } from "./Pagination";
import calendericon from "../img/export_notes.svg";

export default function Reports() {
  const tableData = [
    { id: 1, particulars: "Paint Purchase", expense: "30000", date: new Date("2025-12-15") },
    { id: 2, particulars: "Paint Purchase", expense: "500", date: new Date("2025-12-15") },
    { id: 3, particulars: "Paint Purchase", expense: "200", date: new Date("2025-12-15") },
    { id: 4, particulars: "Paint Purchase", expense: "800", date: new Date("2025-12-15") },
    { id: 5, particulars: "Paint Purchase", expense: "5000", date: new Date("2025-12-15") },
  ];

  const tableData2 = [
    { id2: 1, particulars: "Paint Purchase", expense: "1000", date: new Date("2025-12-15") },
    { id2: 2, particulars: "Table Purchase", expense: "250", date: new Date("2025-12-15") },
    { id2: 3, particulars: "Paint Purchase", expense: "1200", date: new Date("2025-12-15") },
    { id2: 4, particulars: "Paint Purchase", expense: "1800", date: new Date("2025-12-15") },
    { id2: 5, particulars: "Paint Purchase", expense: "15000", date: new Date("2025-12-15") },
  ];

  const [searchTerm, setSearchTerm] = useState("");
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);

  // --- SEPARATE PAGINATION STATES ---
  const [currentPage1, setCurrentPage1] = useState(1);
  const [currentPage2, setCurrentPage2] = useState(1);
  const itemsPerPage = 10;

  // --- FILTER LOGIC TABLE 1 ---
  const filteredData = tableData.filter((item) => {
    const search = searchTerm.toLowerCase();
    const formattedDate = item.date.toISOString().split("T")[0];
    const matchesSearch =
      item.id.toString().includes(search) ||
      item.particulars.toLowerCase().includes(search) ||
      item.expense.toLowerCase().includes(search) ||
      formattedDate.includes(search);

    const matchesDate =
      (!startDate || item.date >= startDate) &&
      (!endDate || item.date <= endDate);

    return matchesSearch && matchesDate;
  });

  // --- FILTER LOGIC TABLE 2 ---
  const filteredData2 = tableData2.filter((item2) => {
    const search2 = searchTerm.toLowerCase();
    const formattedDate2 = item2.date.toISOString().split("T")[0];
    const matchesSearch2 =
      item2.id2.toString().includes(search2) ||
      item2.particulars.toLowerCase().includes(search2) ||
      item2.expense.toLowerCase().includes(search2) ||
      formattedDate2.includes(search2);

    const matchesDate2 =
      (!startDate || item2.date >= startDate) &&
      (!endDate || item2.date <= endDate);

    return matchesSearch2 && matchesDate2;
  });

  // --- PAGINATION CALCULATION TABLE 1 ---
  const indexOfLast1 = currentPage1 * itemsPerPage;
  const indexOfFirst1 = indexOfLast1 - itemsPerPage;
  const currentItems1 = filteredData.slice(indexOfFirst1, indexOfLast1);
  const totalPages1 = Math.ceil(filteredData.length / itemsPerPage);

  const totalExpense1 = filteredData.reduce((sum, item) => sum + Number(item.expense), 0);
  const finalTotalExpense1 = totalExpense1.toLocaleString("en-IN");

  // --- PAGINATION CALCULATION TABLE 2 ---
  const indexOfLast2 = currentPage2 * itemsPerPage;
  const indexOfFirst2 = indexOfLast2 - itemsPerPage;
  const currentItems2 = filteredData2.slice(indexOfFirst2, indexOfLast2); // Fixed data source
  const totalPages2 = Math.ceil(filteredData2.length / itemsPerPage);

  const totalExpense2 = filteredData2.reduce((sum, item) => sum + Number(item.expense), 0);
 const finalTotalExpense2 = totalExpense2.toLocaleString("en-IN");
  // RESET BOTH PAGES ON FILTER CHANGE
  useEffect(() => {
    setCurrentPage1(1);
    setCurrentPage2(1);
  }, [searchTerm, startDate, endDate]);

  return (
    <div className="container-fluid mt-4">
      <div className="d-flex justify-content-between flex-wrap align-items-center mb-4">
        <h3 className="ps-3" style={{ borderLeft: "4px solid #000" }}>19 July 2024</h3>
        <div className="d-flex align-items-center">
          <span className="me-2 fw-semibold">Filter</span>
          <DateRangePicker
                        startDate={startDate}
                        endDate={endDate}
                        setStartDate={setStartDate}
                        setEndDate={setEndDate}
                      />
          <button className="btn btn-outline-dark mx-3 d-flex align-items-center">
            <img src={calendericon} alt="" className="me-2" width="16" />
            Export Excel
          </button>
          <Tablesearch value={searchTerm} onChange={setSearchTerm} />
        </div>
      </div>

      <div className="card border-0 shadow-sm">
        <div className="card-body">
          {/* Summary Section */}
          <div className="p-3">
            <div className="row align-items-end">
              <div className="col-12 col-lg-12 col-xl-6 col-xxl-6 text-end ">
                <div className="d-flex justify-content-between flex-wrap align-items-start">
                  <div className="first-bg-green text-start">
                    <h2 className="mb-0 text-white">₹{(totalExpense1 - totalExpense2).toLocaleString("en-IN")}</h2>
                    <span className="text-white fw-semibold">Today’s Profits</span>
                  </div>
                  <div className="text-start mb-2">
                    <h2 className="mb-0">₹{finalTotalExpense1}</h2>
                    <span className="text-gray2 fw-semibold">Today's Total Sales</span>
                  </div>
                </div>
              </div>
              <div className="col-12 col-lg-12 col-xl-6 col-xxl-6 text-end ">
                <div className="d-flex justify-content-end flex-wrap align-items-start">
                  <div className="text-end mb-2">                    
                    <h2 className="mb-0">₹{finalTotalExpense2}</h2>
                    <span className="text-gray2 fw-semibold">Today's Total Expense</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <hr />

          <div className="row">
            {/* TABLE 1 SECTION */}
            <div className="col-xl-6 border-end">
              <Table className="table">
                <thead className="table-light">
                  <tr>
                    <th>#</th>
                    <th>Date</th>
                    <th>Particulars</th>
                    <th>Expense</th>
                  </tr>
                </thead>
                <tbody>
                  {currentItems1.length > 0 ? (
                    currentItems1.map((item) => (
                      <tr key={item.id}>
                        <td>{item.id}</td>
                        <td>{item.date.toLocaleDateString("en-GB")}</td>
                        <td>{item.particulars}</td>
                        <td>₹{item.expense}</td>
                      </tr>
                    ))
                  ) : (
                    <tr><td colSpan="4" className="text-center py-4 text-muted">No records found</td></tr>
                  )}
                </tbody>
              </Table>
              {totalPages1 > 1 && (
                <div className="mt-3">
                  <Pagination
                    currentPage={currentPage1}
                    totalPages={totalPages1}
                    onPageChange={setCurrentPage1}
                  />
                </div>
              )}
            </div>

            {/* TABLE 2 SECTION */}
            <div className="col-xl-6">
              <Table className="table">
                <thead className="table-light">
                  <tr>
                    <th>#</th>
                    <th>Date</th>
                    <th>Particulars</th>
                    <th>Expense</th>
                  </tr>
                </thead>
                <tbody>
                  {currentItems2.length > 0 ? (
                    currentItems2.map((item) => (
                      <tr key={item.id2}>
                        <td>{item.id2}</td>
                        <td>{item.date.toLocaleDateString("en-GB")}</td>
                        <td>{item.particulars}</td>
                        <td>₹{item.expense}</td>
                      </tr>
                    ))
                  ) : (
                    <tr><td colSpan="4" className="text-center py-4 text-muted">No records found</td></tr>
                  )}
                </tbody>
              </Table>
              {totalPages2 > 1 && (
                <div className="mt-3">
                  <Pagination
                    currentPage={currentPage2}
                    totalPages={totalPages2}
                    onPageChange={setCurrentPage2}
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}