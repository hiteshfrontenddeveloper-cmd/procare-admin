import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Table from "react-bootstrap/Table";
import Dropdown from "react-bootstrap/Dropdown";
import Modal from 'react-bootstrap/Modal';
import "react-datepicker/dist/react-datepicker.css";
import { FaRegCircleCheck } from "react-icons/fa6";
import { Tablesearch } from "../components/Tablesearch";
import { Pagination } from "../components/Pagination";

// icons
import dots3 from "../img/dots3.png";
import calendericon from "../img/export_notes.svg";
import plusicon from "../img/plus-white.svg";

export default function Clientmaster() {

  const tableData = [
    {
      id: 1,
      clientname: "Naisha Chakrabarti	",
      carmake: "Hyundai Venue",
      contact: "+91 98765 43210",
      email: "nisha@gmail.com",
      carnumber: "MH 02 BM 0525",
      nextservice: "Ceramic Coating",
      nextservicedueon: new Date("2025-12-01"),
      pendingpayment: "5000",
      pendingpaymentdueon: new Date("2025-01-10"),
      reminderdates: {
        reminderdate1: new Date("2025-01-01"),
        reminderdate2: new Date("2025-01-02"),
        reminderdate3: new Date("2025-01-03"),
      },
    },
    {
      id: 2,
      clientname: "Naisha Chakrabarti	",
      carmake: "Hyundai Venue",
      contact: "+91 98765 43210",
      email: "nisha@gmail.com",
      carnumber: "MH 02 BM 0525",
      nextservice: "Ceramic Coating",
      nextservicedueon: new Date("2025-12-01"),
      pendingpayment: "2000",
      pendingpaymentdueon: new Date("2025-01-10"),
      reminderdates: {
        reminderdate1: new Date("2025-01-01"),
        reminderdate2: new Date("2025-01-02"),
        reminderdate3: new Date("2025-01-03"),
      },
    },
    {
      id: 3,
      clientname: "Naisha Chakrabarti	",
      carmake: "Hyundai Venue",
      contact: "+91 98765 43210",
      email: "nisha@gmail.com",
      carnumber: "MH 02 BM 0525",
      nextservice: "Ceramic Coating",
      nextservicedueon: new Date("2025-12-01"),
      pendingpayment: "4000",
      pendingpaymentdueon: new Date("2025-01-10"),
      reminderdates: {
        reminderdate1: new Date("2025-01-01"),
        reminderdate2: new Date("2025-01-02"),
        reminderdate3: new Date("2025-01-03"),
      },
    },
    {
      id: 4,
      clientname: "Naisha Chakrabarti	",
      carmake: "Hyundai Venue",
      contact: "+91 98765 43210",
      email: "nisha@gmail.com",
      carnumber: "MH 02 BM 0525",
      nextservice: "Ceramic Coating",
      nextservicedueon: new Date("2025-12-01"),
      pendingpayment: "500",
      pendingpaymentdueon: new Date("2025-01-10"),
      reminderdates: {
        reminderdate1: new Date("2025-01-01"),
        reminderdate2: new Date("2025-01-02"),
        reminderdate3: new Date("2025-01-03"),
      },
    },


  ];

  // Modal
  const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  // SEARCH
  const [searchTerm, setSearchTerm] = useState("");
  // PAGINATION
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  // FILTER LOGIC (SEARCH + DATE)
  const filteredData = tableData.filter((item) => {
    const search = searchTerm.toLowerCase();
    const formattedDate = new Date(item.nextservicedueon)
      .toISOString()
      .split("T")[0];
    const nextservicedueonDate = new Date(item.pendingpaymentdueon)
      .toISOString()
      .split("T")[0];

    const reminderdates1 = new Date(item.reminderdates.reminderdate1)
      .toISOString()
      .split("T")[0];
    const reminderdates2 = new Date(item.reminderdates.reminderdate2)
      .toISOString()
      .split("T")[0];
    const reminderdates3 = new Date(item.reminderdates.reminderdate3)
      .toISOString()
      .split("T")[0];

    const matchesSearch =
      item.id.toString().includes(search) ||
      item.clientname.toLowerCase().includes(search) ||
      item.carmake.toLowerCase().includes(search) ||
      item.contact.toLowerCase().includes(search) ||
      item.email.toLowerCase().includes(search) ||
      formattedDate.toLowerCase().includes(search) ||
      item.carnumber.toLowerCase().includes(search) ||
      item.nextservice.toLowerCase().includes(search) ||
      item.pendingpayment.toLowerCase().includes(search) ||
      nextservicedueonDate.toLowerCase().includes(search) ||
      reminderdates1.toLowerCase().includes(search) ||
      reminderdates2.toLowerCase().includes(search)
    // reminderdates3.toLowerCase().includes(search)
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
          <h2>Clients</h2>
          <nav aria-label="breadcrumb">
            <ol className="breadcrumb">
              <li className="breadcrumb-item">
                <Link to="/">Dashboard</Link>
              </li>
              <li className="breadcrumb-item active">Clients</li>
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
              Add New Enquiry
            </button>
            <Link className="btn btn-primary d-flex align-items-center" to="/client-master/add">
              <img alt="plusicon" className="me-2" src={plusicon} /> Add Clients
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
                <th>Car Make</th>
                <th>Contact Number</th>
                <th>Email </th>
                <th>Car Number</th>
                <th>Last 5 Services</th>
                <th>Next Service Due</th>
                <th>Pending Payments</th>
                <th>Reminder Dates</th>
              </tr>
            </thead>
            <tbody>
              {currentItems.length ? (
                currentItems.map((item) => (
                  <tr key={item.id}>
                    <td>{item.id}</td>
                    <td>{item.clientname}</td>
                    <td>{item.carmake}</td>
                    <td>{item.contact} </td>
                    <td>{item.email}</td>
                    <td>{item.carnumber}</td>
                    <td><Link className="badge" to="/add-client">View Services</Link></td>
                    <td>{item.nextservice}  <br />
                      <span className="text-danger">Due On {item.nextservicedueon.toLocaleDateString("en-GB")} </span></td>
                    <td>
                      ₹{item.pendingpayment} <br />
                      <span className="text-danger">Due On {item.pendingpaymentdueon.toLocaleDateString("en-GB")} </span>
                    </td>
                    <td>
                      <Dropdown className="d-flex align-items-center justify-content-between position-relative">
                        <div>
                          <span className="text-green">{item.reminderdates.reminderdate1.toLocaleDateString("en-GB")}</span> <br />
                          <span className="text-green">{item.reminderdates.reminderdate2.toLocaleDateString("en-GB")}</span> <br />
                          <span className="text-gray">{item.reminderdates.reminderdate3.toLocaleDateString("en-GB")} </span>
                        </div>
                        <Dropdown.Toggle className="border-0 bg-transparent dropdown dots3">
                          <img src={dots3} alt="" />
                        </Dropdown.Toggle>
                        <Dropdown.Menu>
                          <Dropdown.Item><Link onClick={handleShow}>View Subscription</Link></Dropdown.Item>
                          <Dropdown.Item><Link to="/add-schedule?id">View Subscription</Link></Dropdown.Item>
                          <Dropdown.Item><Link to="/add-schedule?id">Edit</Link></Dropdown.Item>
                          <Dropdown.Item><Link to="/add-schedule?id">Delete</Link></Dropdown.Item>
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

      <Modal show={show} onHide={handleClose} className="tablemodal">
        <Table className="table">
          <thead className="">
            <tr>
              <th scope="col" class="" width="5%">#</th>
              <th scope="col" class="" width="8%">
                Subscription Name </th>
              <th scope="col" class="" width="8%">Price
              </th>

              <th scope="col" class="" width="8%">Tax
              </th>
              <th scope="col" class="" width="13%">
                Validity
              </th>
              <th scope="col" class="" width="17%">
                Services & Quantity
              </th>
              <th width="44%"> Applicable Services &
                Quantity Applicable</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>1</td>
              <td>Full Clean Service</td>
              <td>₹4500</td>
              <td>₹550</td>
              <td>
                180 Days <br />
                <span
                  className="fw-bold d-block mt-2">Purchased
                  on</span>
                <span>12 June 2024 <br /></span>
                <span
                  className="fw-bold d-block mt-2">Expiring
                  on</span>
                <span>12 November 2024</span>

              </td>
              <td>Clean Service (4) </td>
              <td>
                <div className="d-flex align-items-start">
                  <ul className="ticklist">
                    <li className="green">Done on 12
                      June 2024</li>
                    <li className="green">Done on 12
                      June 2024</li>
                    <li className="green">Done on 12
                      June 2024</li>
                    <li>Done on 12 June 2024</li>
                    <li>Done on 12 June 2024</li>
                  </ul>
                  <a href="#" target="_blank"
                    className="btn">View Invoice</a>
                </div>

              </td>
            </tr>
            <tr>
              <td>2</td>
              <td>Full Clean Service</td>
              <td>₹4500</td>
              <td>₹550</td>
              <td>
                180 Days <br />
                <span
                  className="fw-bold d-block mt-2">Purchased
                  on</span>
                <span>12 June 2024 <br /></span>
                <span
                  className="fw-bold d-block mt-2">Expiring
                  on</span>
                <span>12 November 2024</span>

              </td>
              <td>Clean Service (4) </td>
              <td>
                <div className="d-flex align-items-start">
                  <ul className="ticklist">
                    <li className="green">Done on 12
                      June 2024</li>
                    <li className="green">Done on 12
                      June 2024</li>
                    <li className="green">Done on 12
                      June 2024</li>
                    <li>Done on 12 June 2024</li>
                    <li>Done on 12 June 2024</li>
                  </ul>
                  <a href="#" target="_blank"
                    className="btn">View Invoice</a>
                </div>

              </td>
            </tr>
            <tr>
              <td>3</td>
              <td>Full Clean Service</td>
              <td>₹4500</td>
              <td>₹550</td>
              <td>
                180 Days <br />
                <span
                  className="fw-bold d-block mt-2">Purchased
                  on</span>
                <span>12 June 2024 <br /></span>
                <span
                  className="fw-bold d-block mt-2">Expiring
                  on</span>
                <span>12 November 2024</span>

              </td>
              <td>Clean Service (4) </td>
              <td>
                <div className="d-flex align-items-start">
                  <ul className="ticklist">
                    <li className="green">Done on 12
                      June 2024</li>
                    <li className="green">Done on 12
                      June 2024</li>
                    <li className="green">Done on 12
                      June 2024</li>
                    <li>Done on 12 June 2024</li>
                    <li>Done on 12 June 2024</li>
                  </ul>
                  <a href="#" target="_blank"
                    className="btn">View Invoice</a>
                </div>

              </td>
            </tr>
            <tr>
              <td>4</td>
              <td>Full Clean Service</td>
              <td>₹4500</td>
              <td>₹550</td>
              <td>
                180 Days <br />
                <span
                  className="fw-bold d-block mt-2">Purchased
                  on</span>
                <span>12 June 2024 <br /></span>
                <span
                  className="fw-bold d-block mt-2">Expiring
                  on</span>
                <span>12 November 2024</span>

              </td>
              <td>Clean Service (4) </td>
              <td>
                <div className="d-flex align-items-start">
                  <ul className="ticklist">
                    <li className="green">Done on 12
                      June 2024</li>
                    <li className="green">Done on 12
                      June 2024</li>
                    <li className="green">Done on 12
                      June 2024</li>
                    <li>Done on 12 June 2024</li>
                    <li>Done on 12 June 2024</li>
                  </ul>
                  <a href="#" target="_blank"
                    className="btn">View Invoice</a>
                </div>
              </td>
            </tr>
          </tbody>
        </Table>
      </Modal>

    </>
  )
}

