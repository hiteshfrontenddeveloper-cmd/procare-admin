import React, { useState } from 'react'
import { Link } from "react-router-dom";
import { Table } from "react-bootstrap";
import Form from 'react-bootstrap/Form';

import plusicon from "../img/plus-white.svg";

export default function Addusers() {
    const [carimg, setCarimg] = useState(null);
    return (
        <div className="card my-card  border-0 shadow-sm">
            <div className="card-body ">
                <div className="p-2">
                    <form className="form-style2">
                        <div className="row ">
                            <div className=" col-12 col-lg-4 mb-0">
                                <h4>Add User</h4>
                                <nav aria-label="breadcrumb">
                                    <ol className="breadcrumb">
                                        <li className="breadcrumb-item"><Link to="/">Masters</Link></li>
                                        <li className="breadcrumb-item active" aria-current="page">User</li>
                                    </ol>
                                </nav>
                            </div>
                        </div>
                        <div className="row">
                            <div className="col-12  col-lg-4">
                                <input type="text" placeholder="User Name" />
                            </div>
                            <div className="col-12 col-lg-4">
                                <input type="text" placeholder="Phone Number" />
                            </div>
                            <div className="col-12 col-lg-4">
                                <input type="email" placeholder="Email " />
                            </div>
                            <div className="col-12 col-lg-4">
                                <input type="password" placeholder="Password " />
                            </div>
                            <div className="col-12 col-lg-5">
                                <label for="fileupload1" className="custom-file-upload">
                                    <span className="upload-btn"> Upload User Image</span><span id="filename1">{carimg} </span>
                                </label>
                                <input id="fileupload1" type="file" value={carimg} onChange={(e) => setCarimg(e.target.value)} />
                            </div>
                            <div className="col-12 col-lg-3 text-lg-end  mb-3">
                                <div className="d-flex justify-content-lg-end flex-wrap">
                                    <button type="submit" className="btn "><img src={plusicon} alt="" className="me-2" /> Add User</button>
                                </div>
                            </div>
                        </div>
                        <Table variant="table pb-0 mb-0">
                            <thead >
                                <tr>
                                    <th scope="col" class="" width="5%">#</th>
                                    <th scope="col" class="" width="35%">Features  </th>
                                    <th scope="col" class="" width="15%">View</th>
                                    <th scope="col" class="" width="15%">Add</th>
                                    <th scope="col" class="" width="15%">Edit</th>
                                    <th scope="col" class="" width="15%">Delete</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td scope="row">1</td>
                                    <td>Dashboard</td>
                                    <td>
                                        <label class="checkparent">
                                            <Form.Check aria-label="option 1" name="view"/>
                                        </label>
                                    </td>
                                    <td>
                                        <label class="checkparent">
                                            <Form.Check aria-label="option 1" name="add"/>
                                        </label>
                                    </td>
                                    <td>
                                         <label class="checkparent">
                                            <Form.Check aria-label="option 1" name="edit"/>
                                        </label>
                                    </td>
                                    <td>
                                        <label class="checkparent">
                                            <Form.Check aria-label="option 1" name="delete"/>
                                        </label>
                                    </td>
                                </tr>
                                <tr>
                                    <td scope="row">2</td>
                                    <td>Sales</td>
                                    <td>
                                        <label class="checkparent">
                                            <Form.Check aria-label="option 1" name="view"/>
                                        </label>
                                    </td>
                                    <td>
                                        <label class="checkparent">
                                            <Form.Check aria-label="option 1" name="add"/>
                                        </label>
                                    </td>
                                    <td>
                                         <label class="checkparent">
                                            <Form.Check aria-label="option 1" name="edit"/>
                                        </label>
                                    </td>
                                    <td>
                                        <label class="checkparent">
                                            <Form.Check aria-label="option 1" name="delete"/>
                                        </label>
                                    </td>
                                </tr>
                                <tr>
                                    <td scope="row">3</td>
                                    <td>Masters</td>
                                    <td>
                                        <label class="checkparent">
                                            <Form.Check aria-label="option 1" name="view"/>
                                        </label>
                                    </td>
                                    <td>
                                        <label class="checkparent">
                                            <Form.Check aria-label="option 1" name="add"/>
                                        </label>
                                    </td>
                                    <td>
                                         <label class="checkparent">
                                            <Form.Check aria-label="option 1" name="edit"/>
                                        </label>
                                    </td>
                                    <td>
                                        <label class="checkparent">
                                            <Form.Check aria-label="option 1" name="delete"/>
                                        </label>
                                    </td>
                                </tr>
                                <tr>
                                    <td scope="row">4</td>
                                    <td>User Access</td>
                                    <td>
                                        <label class="checkparent">
                                            <Form.Check aria-label="option 1" name="view"/>
                                        </label>
                                    </td>
                                    <td>
                                        <label class="checkparent">
                                            <Form.Check aria-label="option 1" name="add"/>
                                        </label>
                                    </td>
                                    <td>
                                         <label class="checkparent">
                                            <Form.Check aria-label="option 1" name="edit"/>
                                        </label>
                                    </td>
                                    <td>
                                        <label class="checkparent">
                                            <Form.Check aria-label="option 1" name="delete"/>
                                        </label>
                                    </td>
                                </tr>
                            </tbody>
                        </Table>
                    </form>
                </div>
            </div>
        </div>
    )
}
