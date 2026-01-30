import React from 'react'
import { Link } from "react-router-dom";

import logo from '../img/logoipsum-325.svg'
import clientIcon from '../img/nav-icons1.svg'
import settingIcon from '../img/settings.svg'
import salesIcon from '../img/nav-icons2.svg'
import expenseIcon from '../img/nav-icons3.svg'
import userImg from '../img/user1.jpg'

export default function Header() {
    return (
        <>
            <nav className="navbar navbar-expand-lg  top-bar bg-white">
                <div className="container-fluid">
                    <Link className="navbar-brand" to="/"> <img src={logo} alt="" className="img-fluid" /></Link>                    
                    <div className="collapse navbar-collapse d-flex justify-content-end" id="navbarSupportedContent">
                        <ul className="navbar-nav mb-2 mb-lg-0">
                            <li className="nav-item">
                                <Link className=""  to="/profile">
                                    <img src={settingIcon} alt="Setting Icon" />
                                </Link>
                            </li>
                            <li className="nav-item">
                                <Link className=" btn " to="/client-master/add">
                                    <img src={clientIcon} alt="Client Icon" />
                                        Add Client
                                </Link>
                            </li>
                            <li className="nav-item">
                                <Link to="/service-sales/add" className="btn ">
                                    <img src={salesIcon} alt="" />
                                        Add Sales
                                </Link>
                            </li>
                            <li className="nav-item">
                                <Link to="/add-expense" className="btn ">
                                    <img src={expenseIcon} alt="" />
                                        Add Expense
                                </Link>
                            </li>
                        </ul>
                        <div className="spacer"></div>
                        <Link className="d-flex justify-content-center align-items-center text-white"  to="/profile">
                            <img src={userImg} alt="User Image" className="h-fit-content rounded-circle" style={{width:'44px'}} />
                                <div className="lh-sm ps-3">
                                    <p className="mb-0 text-black fw-bold">Jane Doe</p>
                                    <small className="text-gray ">LMC First Ave. Car Wash & Lube</small>
                                </div>
                        </Link>
                    </div>
                </div>
            </nav>
        </>
    )
}
