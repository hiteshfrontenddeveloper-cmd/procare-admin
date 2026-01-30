import React, { useState } from "react";
import { Link } from "react-router-dom";

export default function Addsubscription() {

  // 🔹 Services list
  const servicesList = [
    { id: 1, name: "Denting & Painting" },
    { id: 2, name: "AMC Contracts" },
    { id: 3, name: "Ceramic Coating" },
    { id: 4, name: "Wheel Alignment" },
    { id: 5, name: "Car Wash" },
    { id: 6, name: "Interior Cleaning" },
  ];

  // 🔹 State
  const [services, setServices] = useState(
    servicesList.map(item => ({
      ...item,
      enabled: false,
      qty: 1,
    }))
  );

  // 🔹 Toggle handler
  const toggleService = (id) => {
    setServices(prev =>
      prev.map(item =>
        item.id === id
          ? { ...item, enabled: !item.enabled }
          : item
      )
    );
  };

  // 🔹 Quantity handler
  const updateQty = (id, type) => {
    setServices(prev =>
      prev.map(item =>
        item.id === id
          ? {
            ...item,
            qty:
              type === "plus"
                ? item.qty + 1
                : Math.max(1, item.qty - 1),
          }
          : item
      )
    );
  };

  // 🔹 Submit
  const handleSubmit = (e) => {
    e.preventDefault();
    const selectedServices = services.filter(s => s.enabled);
    console.log("Final Payload:", selectedServices);
  };

  return (
    <div className="card my-card border-0 shadow-sm">
      <div className="card-body">
        <div className="p-4">
          <form className="form-style2" onSubmit={handleSubmit}>
            {/* 🔹 Header */}
            <div className="row">
              <div className="col-12 col-lg-4">
                <h2>Add Subscription</h2>
                <nav aria-label="breadcrumb">
                  <ol className="breadcrumb pb-0 mb-0">
                    <li className="breadcrumb-item">
                      <Link to="/">Masters</Link>
                    </li>
                    <li className="breadcrumb-item active">
                      Subscription
                    </li>
                  </ol>
                </nav>
              </div>
              <div className="col-12 col-lg-8 text-lg-end  mb-3">
                <div className="d-flex justify-content-lg-end flex-wrap">
                  <Link to="/" className="btn-border me-3">Back</Link>
                  <button type="submit" className="btn "> Add Subscription</button>
                </div>
              </div>
            </div>
            <hr />
            {/* 🔹 Inputs */}
            <div className="row mt-4">
              <div className="col-12 col-lg-4 mb-3">
                <input
                  type="text"
                  className="form-control"
                  placeholder="Subscription Name"
                />
              </div>

              <div className="col-12 col-lg-4 mb-3">
                <input
                  type="number"
                  className="form-control"
                  placeholder="Price"
                />
              </div>

              <div className="col-12 col-lg-4 mb-3">
                <select className="form-control">
                  <option value="">Tax</option>
                  <option>GST 5%</option>
                  <option>GST 12%</option>
                  <option>GST 18%</option>
                </select>
              </div>

              <div className="col-12 col-lg-4 mb-3">
                <select className="form-control">
                  <option value="">Validity</option>
                  <option>1 Month</option>
                  <option>3 Months</option>
                  <option>6 Months</option>
                  <option>12 Months</option>
                </select>
              </div>
            </div>

            {/* 🔹 Services */}
            <div className="col-12 mt-3">
              <h4 className="text-gray2">Services</h4>
              <hr className="mt-0 mb-4" />
            </div>

            <div className="row">
              {services.map(item => (
                <div className="col-12 col-lg-4 mb-3 " key={item.id}>

                  {/* ✅ EXACT HTML STRUCTURE */}
                  <div className="switchparent style2">

                    <label className="switch">
                      <input
                        type="checkbox"
                        checked={item.enabled}
                        onChange={() => toggleService(item.id)}
                      />
                      <span className="switchcheckbox round"></span>
                    </label>

                    <span>{item.name}</span>

                    <span className="same2 d-flex px-0">
                      <span>Quantity</span>

                      <div className="d-flex">
                        <div className="counter1">

                          <button
                            type="button"
                            className="counterminus"
                            onClick={() => updateQty(item.id, "minus")}
                            disabled={!item.enabled}
                          >
                            -
                          </button>

                          <input
                            type="text"
                            value={item.qty}
                            className="counterinput"
                            readOnly
                          />

                          <button
                            type="button"
                            className="counterplus"
                            onClick={() => updateQty(item.id, "plus")}
                            disabled={!item.enabled}
                          >
                            +
                          </button>

                        </div>
                      </div>
                    </span>

                  </div>

                </div>
              ))}
            </div>

          </form>

        </div>
      </div>
    </div>
  );
}
