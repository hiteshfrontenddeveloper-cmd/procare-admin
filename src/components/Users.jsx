import React from 'react'
import Dropdown from "react-bootstrap/Dropdown";
import Table from "react-bootstrap/Table";

// icons
import dots3 from "../img/dots3.png";
import editicon from "../img/edit.svg";
import deleteicon from "../img/delete.svg";

export default function Users() {
  return (
    <>
      <div className="row">
        <div className="col-md-4">
          <h2>User Access</h2>
          <nav aria-label="breadcrumb">
            <ol className="breadcrumb">
              <li className="breadcrumb-item"><a href="#">Masters</a></li>
              <li className="breadcrumb-item active" aria-current="page">User Access</li>
            </ol>
          </nav>
        </div>
        <div className="col-md-8 text-end ">
          <div className="d-flex justify-content-end flex-wrap">
            <div className="d-flex position-relative serach mx-3">
              <input type="text" className="form-control py-2" placeholder="Search" />
              <button type="submit" className="rounded-0 position-absolute border-0 bg-transparent"><i
                className="fa-solid fa-magnifying-glass text-secondary"></i></button>
            </div>
            <a href="#" className="btn-border me-3">
              <img src="img/export_notes.svg" alt="" className="me-2" /> Export Excel</a>
            <a href="add-user.php" className="btn ">
              <img src="img/plus-white.svg" alt="" className="me-2" /> Add User</a>
          </div>

        </div>
      </div>
      <div className="card my-card  border-0 shadow-sm">
        <div className="card-body ">
          <div className="">

            <Table className="table ">
              <thead className="">
                <tr>
                  <td scope="col" className="" width="5%">#</td>
                  <td scope="col" className="" width="25%">User  </td>
                  <td scope="col" className="" width="25%">Contact Number</td>
                  <td scope="col" className="" width="45%">Email
                  </td>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td scope="row">1</td>
                  <td>
                    <div className="info-box">
                      <img src="img/user1.jpg" alt="user" />
                      <span>Namrata Parmer</span>
                    </div>
                  </td>
                  <td>+91 98765 43210</td>
                  <td>
                    <div className="d-flex align-items-start">
                      <span>namrata@gmail.com </span>
                      <div className="dropdown position-absolute dots3">
                        <button className="dropdown-toggle border-0 " type="button"
                          data-bs-toggle="dropdown" aria-expanded="false">
                          <img src={dots3} alt="user" />
                        </button>
                        <ul className="dropdown-menu">
                          <li><a className="dropdown-item" href="#"><img src={editicon} alt="edit" /> Edit</a>
                          </li>
                        <li><a className="dropdown-item" href="#"><img src={deleteicon} alt="delete" /> Delete</a></li>
                    </ul>
                  </div>
                </div>
              </td>
            </tr>
          </tbody>
        </Table>


      </div>




    </div >
                    </div >
    </>
  )
}
