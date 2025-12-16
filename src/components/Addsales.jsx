import React from 'react'
import { Link } from "react-router-dom";
export default function Addsales() {
    return (
        <>
                <div className="card my-card  border-0 shadow-sm">
                    <div className="card-body ">
                        <div className="p-2">
                            <div className="row ">
                                <div className=" col-12 col-lg-4 mb-0">
                                    <h4>Add Sales</h4>
                                    <nav aria-label="breadcrumb">
                                        <ol className="breadcrumb">
                                            <li className="breadcrumb-item"><a href="#">Masters</a></li>
                                            <li className="breadcrumb-item active" aria-current="page">Sales</li>
                                        </ol>
                                    </nav>
                                </div>
                                <div className="col-12 col-lg-8 text-lg-end  mb-3">
                                    <div className="d-flex justify-content-lg-end flex-wrap">
                                        <Link to="/" className="btn-border me-3">Back</Link>
                                        <button type="submit" className="btn "> Add Sales</button>
                                    </div>
                                </div>
                            </div>
                            <hr className="mt-0 mb-4" />
                            <form action="" className='form-style2'>
                                <div className="row">
                                    <div className="col-12 col-lg-4">
                                        <select name="" id="">
                                            <option select>Client Name</option>
                                        </select>
                                    </div>
                                    <div className="col-12  col-lg-4">
                                        <input type="text" placeholder="Phone Number" disabled />
                                    </div>
                                    <div className="col-12  col-lg-4">
                                        <input type="text" placeholder="Car Number" disabled />
                                    </div>
                                    <div className="col-12  col-lg-4">
                                        <input type="text" placeholder="26 July 2024" disabled />
                                    </div>
                                    <div className="col-12  col-lg-4">
                                        <input type="text" placeholder="10:00 AM" disabled />
                                    </div>
                                </div>
                            </form>

                        </div>
                    </div>
                </div>
        </>
    )
}
