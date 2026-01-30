import React from 'react'
import { Link } from "react-router-dom";
import plusicon from "../img/plus-white.svg";

export default function Addervicemaster() {
    return (
        <>
                <div className="card my-card  border-0 shadow-sm">
                    <div className="card-body ">
                        <div className="p-2">
                            <div className="row ">
                                <div className=" col-12 col-lg-4 mb-0">
                                    <h4>Add Services</h4>
                                    <nav aria-label="breadcrumb">
                                        <ol className="breadcrumb">
                                            <li className="breadcrumb-item"><Link to="/">Masters</Link></li>
                                            <li className="breadcrumb-item active" aria-current="page">Services</li>
                                        </ol>
                                    </nav>
                                </div>
                                <div className="col-12 col-lg-8 text-lg-end  mb-3">
                                    <div className="d-flex justify-content-lg-end flex-wrap">
                                        <Link to="/" className="btn-border me-3">Back</Link>
                                        <button type="submit" className="btn "><img src={plusicon} alt="" className="me-2" /> Add Services</button>
                                    </div>
                                </div>
                            </div>
                            <hr className="mt-0 mb-4" />
                            <form action="" className='form-style2'>
                                <div className="row">
                                   <div className="col-12  col-lg-4">
                                        <input type="text" placeholder="Service Name"  />
                                    </div>
                                    <div className="col-12 col-lg-4">
                                        <select name="" id="">
                                            <option select>Car Type</option>
                                        </select>
                                    </div>
                                   
                                    <div className="col-12  col-lg-4">
                                        <input type="text" placeholder="Duration"  />
                                    </div>
                                    <div className="col-12  col-lg-4">
                                        <input type="text" placeholder="Price" />
                                    </div>
                                     <div className="col-12 col-lg-4">
                                        <select name="" id="">
                                            <option select>Tax</option>
                                        </select>
                                    </div>
                                     <div className="col-12 col-lg-4">
                                        <select name="" id="">
                                            <option select>Payment Collection</option>
                                        </select>
                                    </div>
                                </div>
                            </form>

                        </div>
                    </div>
                </div>
        </>
    )
}
