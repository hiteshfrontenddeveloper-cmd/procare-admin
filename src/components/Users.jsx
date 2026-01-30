import React, { useState, useEffect } from "react";
import { Dropdown, Table } from "react-bootstrap";
import { Link } from "react-router-dom";

// Icons
import dots3 from "../img/dots3.png";
import editicon from "../img/edit.svg";
import deleteicon from "../img/delete.svg";
import plusicon from "../img/plus-white.svg";

// Components
import { Tablesearch } from "../components/Tablesearch";
import { Pagination } from "../components/Pagination";

export default function Users() {
  // Static Data
  const tableData = [
    { id: 1, user: "Namrata Parmer", contact: "9876543210", email: "namrata@gmail.com", userimg: "https://randomuser.me/api/portraits/men/75.jpg" },
    { id: 2, user: "Hitesh Sahu", contact: "9074636414", email: "hitesh@gmail.com", userimg: "https://randomuser.me/api/portraits/men/75.jpg" },
    { id: 3, user: "Rahul Sharma", contact: "9988776655", email: "rahul@gmail.com", userimg: "https://randomuser.me/api/portraits/men/75.jpg" },
    { id: 4, user: "Priya Singh", contact: "8877665544", email: "priya@gmail.com", userimg: "https://randomuser.me/api/portraits/men/75.jpg" }
  ];

  // States
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  
  // Ek page par kitne users dikhane hain (Pagination test karne ke liye 2 rakha hai)
  const itemsPerPage = 10; 

  // 1. FILTER LOGIC: Sirf search filter rakha hai
  const filteredData = tableData.filter((item) => {
    const search = searchTerm.toLowerCase();
    return (
      item.user.toLowerCase().includes(search) ||
      item.email.toLowerCase().includes(search) ||
      item.contact.toString().includes(search)
    );
  });

  // 2. PAGINATION CALCULATION
  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const indexOfLast = currentPage * itemsPerPage;
  const indexOfFirst = indexOfLast - itemsPerPage;
  const currentItems = filteredData.slice(indexOfFirst, indexOfLast);

  // Search badalne par wapas pehle page par aa jayein
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm]);

  // const data = fetch('https://jsonplaceholder.typicode.com/posts')
  //            .then((response)=> response.json())
  //            .then((result)=>{
  //             console.log(result);
              
  //               for (const x in result) {                  
  //                 document.write(`<p> ${result[x].title} </p>`)
  //               }
  //            })
  //            .catch((err)=> console.log(err));  
  


  return (
    <div className="container-fluid p-4">
      {/* Header Section */}
      <div className="row mb-4 align-items-center">
        <div className="col-md-4">
          <h2 className="fw-bold">User Access</h2>
          <nav aria-label="breadcrumb">
            <ol className="breadcrumb">
              <li className="breadcrumb-item"><a href="#" className="text-decoration-none">Masters</a></li>
              <li className="breadcrumb-item active">User Access</li>
            </ol>
          </nav>
        </div>
        <div className="col-md-8 text-end">
          <div className="d-flex justify-content-end gap-3 align-items-center">
            <Tablesearch value={searchTerm} onChange={(val) => setSearchTerm(val)} />
            <Link className="btn btn-primary d-flex align-items-center" to="/users/add">
              <img src={plusicon} alt="" className="me-2" /> Add User
            </Link>            
          </div>
         
        </div>
      </div>

      {/* Table Card */}
      <div className="card border-0 shadow-sm overflow-hidden">
        <div className="card-body p-0">
          <Table className="mb-0 table">
            <thead className="bg-light">
              <tr>
                <th className="ps-4 py-3">#</th>
                <th className="py-3">User</th>
                <th className="py-3">Contact Number</th>
                <th className="py-3 pe-4">Email</th>
              </tr>
            </thead>
            <tbody>
              {currentItems.length > 0 ? (
                currentItems.map((item) => (
                  <tr key={item.id}>
                    <td className="ps-4">{item.id}</td>
                    <td>
                      <div className="d-flex align-items-center">
                        <img src={item.userimg} className="rounded-circle me-3" width="35" height="35" alt="" />
                        <span className="fw-medium">{item.user}</span>
                      </div>
                    </td>
                    <td>{item.contact}</td>
                    <td className="pe-4">
                      <div className="d-flex justify-content-between align-items-center dropdown position-relative">
                        <span>{item.email}</span>
                        <Dropdown  className="dots3 border-0 bg-transparent ">
                          <Dropdown.Toggle  className="p-0  border-0 no-caret">
                            <img src={dots3} alt="options" />
                          </Dropdown.Toggle>
                          <Dropdown.Menu className="shadow-sm border-0">
                            <Dropdown.Item href="#"><img src={editicon} className="me-2" /> Edit</Dropdown.Item>
                            <Dropdown.Item href="#" ><img src={deleteicon} className="me-2" /> Delete</Dropdown.Item>
                          </Dropdown.Menu>
                        </Dropdown>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="4" className="text-center py-5 text-muted">No users found.</td>
                </tr>
              )}
            </tbody>
          </Table>
        </div>

        {/* Footer / Pagination Section */}
        {totalPages > 1 && (
          <div className="card-footer bg-white border-top-0 py-3 px-4">
            <div className="d-flex justify-content-between align-items-center">
              <span className="text-muted small">
                Showing {indexOfFirst + 1} to {Math.min(indexOfLast, filteredData.length)} of {filteredData.length} entries
              </span>
              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={setCurrentPage}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}