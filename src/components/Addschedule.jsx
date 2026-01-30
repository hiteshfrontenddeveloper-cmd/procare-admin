import React, { useState } from 'react'
import { Link } from "react-router-dom";
import Form from 'react-bootstrap/Form';

export default function Addschedule() {
    const [active, setActive] = useState(false);
    return (
        <div className="card my-card  border-0 shadow-sm">
            <div className="card-body ">
                <div className="p-4">
                    <form className="form-style2">
                        <div className="row align-items-start">
                            <div className="col-12 col-lg-6 col-xl-5 col-xxl-5  mb-0">
                                <h2>Add Schedule Car Pick Up & Drop</h2>
                                <nav aria-label="breadcrumb">
                                    <ol className="breadcrumb">
                                        <li className="breadcrumb-item"><Link to="/scheduled-car">Sales</Link></li>
                                        <li className="breadcrumb-item active" aria-current="page">Schedule</li>
                                    </ol>
                                </nav>
                            </div>
                            <div class="col-12 col-lg-6 col-xl-7 col-xxl-7 text-end ">
                                <div class="d-flex justify-content-end flex-wrap align-items-start">
                                    <Link href="/" class="btn-border me-3 ">
                                        Back
                                    </Link>
                                    <button class="btn me-2 " type="submit">
                                        Add Schedule
                                    </button>
                                </div>
                            </div>
                        </div>
                        <hr />
                        <div className="row">
                            <div className="col-12  col-lg-4">
                                <input value="Naisha Chakrabarti" type="text" placeholder="Name" disabled />
                            </div>
                            <div className="col-12 col-lg-4">
                                <input type="text" placeholder="Phone Number" value="+91 98765 43210" disabled />
                            </div>
                            <div className="col-12 col-lg-4">
                                <select name="" id="">
                                    <option>Service</option>
                                </select>
                            </div>
                            <div className="col-12 col-lg-4">
                                <input type="password" placeholder="Password " />
                            </div>
                            <div className="col-12 col-lg-4">
                                <select name="" id="">
                                    <option>Schedule For</option>
                                    <option value="Pickup">Pickup</option>
                                    <option value="Drop">Drop</option>
                                </select>
                            </div>
                            <div className="col-12 col-lg-4  mb-3">
                                <div className="border-1">
                                    <div className='switchparent border-0'>
                                        {/* Toggle */}
                                        <label className="switch">
                                            <input
                                                type="checkbox"
                                                checked={active}
                                                onChange={() => setActive(!active)}
                                            />
                                            <span className='switchcheckbox round'></span>
                                        </label>
                                        <span>Subscription</span>                                        
                                    </div>
                                    {/* Dropdown – only when active */}
                                        {active && (
                                            <select className='mt-3'>
                                                <option value="">Subscription Name</option>
                                                <option value="basic">Basic</option>
                                                <option value="pro">Pro</option>
                                                <option value="premium">Premium</option>
                                            </select>
                                        )}
                                </div>
                            </div>
                        </div>

                    </form>
                </div>
            </div>
        </div>
    )
}
