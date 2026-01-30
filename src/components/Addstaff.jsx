import React, { useState } from "react";
import { Link } from "react-router-dom";
import Form from "react-bootstrap/Form";

import plusicon from "../img/plus-white.svg";

export default function Addstaff() {

    const [profilePhoto, setProfilePhoto] = useState("");
    const [aadhaar, setAadhaar] = useState("");
    const [pan, setPan] = useState("");
    const [addressProof, setAddressProof] = useState("");

    const [active, setActive] = useState(false);
    const [ceramic, setCeramic] = useState(false);
    const [amc, setAmc] = useState(false);

    return (
        <div className="card my-card border-0 shadow-sm">
            <div className="card-body p-4">
                <form className="form-style2">
                    {/* HEADER */}
                    <div className="row mb-3">
                        <div className="col-12 col-lg-4">
                            <h4>Add Staff</h4>
                            <nav aria-label="breadcrumb">
                                <ol className="breadcrumb">
                                    <li className="breadcrumb-item">
                                        <Link to="/">Masters</Link>
                                    </li>
                                    <li className="breadcrumb-item active">Staff</li>
                                </ol>
                            </nav>
                        </div>
                        <div className="col-12 col-lg-8 text-end">
                            <div className="d-flex justify-content-lg-end flex-wrap">
                                <Link href="/client-master" className="btn-border me-3">Back</Link>
                                <button className="btn btn-dark"><img src={plusicon} alt="" className="me-2" /> Add Staff</button>
                            </div>
                        </div>
                    </div>

                    {/* BASIC DETAILS */}
                    <div className="row">
                        <div className="col-12 col-lg-8">
                            <div className="row">
                                <div className="col-12 col-lg-6 mb-4">
                                    <input type="text" className="form-control" placeholder="Staff Name" />
                                </div>
                                <div className="col-12 col-lg-6 mb-4">
                                    <input type="text" className="form-control" placeholder="Contact Number" />
                                </div>
                                {/* Profile Photo */}
                                <div className="col-12 mb-0 mt-3">
                                    <label htmlFor="profilePhoto" className="custom-file-upload">
                                        <span className="upload-btn">Upload Profile Photo</span>
                                        <span className="ms-2">{profilePhoto}</span>
                                    </label>
                                    <input
                                        id="profilePhoto"
                                        type="file"
                                        hidden
                                        onChange={(e) => setProfilePhoto(e.target.files[0]?.name)}
                                    />
                                </div>

                            </div>
                        </div>
                        <div className="col-12 col-lg-4 mb-3">
                            <textarea name="" placeholder="Address" rows="4"></textarea>
                        </div>
                    </div>

                    {/* FILE UPLOADS */}
                    <div className="row">
                        {/* Aadhaar */}
                        <div className="col-12 col-lg-6 mb-3">
                            <label htmlFor="aadhaar" className="custom-file-upload">
                                <span className="upload-btn">Upload Aadhaar Card</span>
                                <span className="ms-2">{aadhaar}</span>
                            </label>
                            <input
                                id="aadhaar"
                                type="file"
                                hidden
                                onChange={(e) => setAadhaar(e.target.files[0]?.name)}
                            />
                        </div>

                        {/* PAN */}
                        <div className="col-12 col-lg-6 mb-3">
                            <label htmlFor="pan" className="custom-file-upload">
                                <span className="upload-btn">Upload PAN Card</span>
                                <span className="ms-2">{pan}</span>
                            </label>
                            <input
                                id="pan"
                                type="file"
                                hidden
                                onChange={(e) => setPan(e.target.files[0]?.name)}
                            />
                        </div>

                        {/* Address Proof */}
                        <div className="col-12 col-lg-6 mb-3">
                            <label htmlFor="addressProof" className="custom-file-upload">
                                <span className="upload-btn">Upload Address Proof</span>
                                <span className="ms-2">{addressProof}</span>
                            </label>
                            <input
                                id="addressProof"
                                type="file"
                                hidden
                                onChange={(e) => setAddressProof(e.target.files[0]?.name)}
                            />
                        </div>

                    </div>

                    {/* SERVICES */}
                    <h6 className="mt-4 mb-3">Services</h6>

                    

                    <div className="row">
                        <div className="col-12 col-lg-4 mb-3">
                            <div className='switchparent p-2'>
                                {/* Toggle */}
                                <label className="switch">
                                    <input
                                        type="checkbox"
                                        checked={active}
                                        onChange={() => setActive(!active)}
                                    />
                                    <span className='switchcheckbox round'></span>
                                </label>
                                <span>Denting & Painting</span>
                            </div>
                        </div>
                        <div className="col-12 col-lg-4 mb-3">
                            <div className='switchparent p-2'>
                                {/* Toggle */}
                                <label className="switch">
                                    <input
                                        type="checkbox"
                                        checked={ceramic}
                                        onChange={() => setCeramic(!ceramic)}
                                    />
                                    <span className='switchcheckbox round'></span>
                                </label>
                                <span>Ceramic Coating</span>
                            </div>
                        </div>
                        <div className="col-12 col-lg-4 mb-3">
                            <div className='switchparent p-2'>
                                {/* Toggle */}
                                <label className="switch">
                                    <input
                                        type="checkbox"
                                        checked={amc}
                                        onChange={() => setAmc(!amc)}
                                    />
                                    <span className='switchcheckbox round'></span>
                                </label>
                                <span>AMC Contracts</span>
                            </div>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    );
}
