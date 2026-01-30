import React, { useState } from 'react'
import { Link } from "react-router-dom";

export default function Addclient() {
    const [carimg, setCarimg] = useState(null);
    
    return (
        <>
                <div className="card my-card  border-0 shadow-sm">
                    <div className="card-body ">
                        <div className="p-2">
                            <form className="form-style2">
                                <div className="row ">
                                    <div className=" col-12 col-lg-4 mb-0">
                                        <h4>Add Clients</h4>
                                        <nav aria-label="breadcrumb">
                                            <ol className="breadcrumb">
                                                <li className="breadcrumb-item"><Link to="/">Masters</Link></li>
                                                <li className="breadcrumb-item active" aria-current="page">Clients</li>
                                            </ol>
                                        </nav>
                                    </div>
                                    <div className="col-12 col-lg-8 text-lg-end  mb-3">
                                        <div className="d-flex justify-content-lg-end flex-wrap">
                                            <Link to="/" className="btn-border me-3">Back</Link>
                                            <button type="submit" className="btn "> Add Client</button>
                                        </div>
                                    </div>
                                </div>
                                <hr className="mt-0 mb-4" />
                                    <div className="row">
                                        <div className="col-12 col-lg-8">
                                            <div className="row">
                                                <div className="col-12  col-lg-6">
                                                    <input type="text" placeholder="Name" />
                                                </div>
                                                <div className="col-12 col-lg-6">
                                                    <input type="text" placeholder="Contact Number" />
                                                </div>
                                                <div className="col-12">
                                                    <input type="email" placeholder="Email " />
                                                </div>
                                            </div>

                                        </div>
                                        <div className="col-12 col-lg-4">
                                            <textarea name="" id="" placeholder="Address" rows="4"></textarea>
                                        </div>
                                    </div>
                                    <div className="row">
                                        <div className="col-12 mb-0">
                                            <h4 className="text-gray2">Car Details</h4>
                                            <hr className="mt-0 mb-4" />
                                        </div>
                                        <div className="col-12  col-lg-4">
                                            <input type="text" placeholder="Car Make" />
                                        </div>
                                        <div className="col-12 col-lg-4">
                                            <input type="text" placeholder="Car Number" />
                                        </div>
                                        <div className="col-12 col-lg-4">
                                            <label for="fileupload1" className="custom-file-upload">
                                                <span className="upload-btn"> Upload Car Image</span><span id="filename1">{carimg} </span>
                                            </label>
                                            <input id="fileupload1" type="file" value={carimg} onChange={(e)=>setCarimg(e.target.value) } />
                                        </div>

                                    </div>
                            </form>
                        </div>
                    </div>
                </div>
        </>
    )
}
