import React from "react";
import Table from "react-bootstrap/Table";




export default function Addexpense() {
  return (
    <>
      <div className="card my-card p-4 border-0 shadow-sm">
        <div className="card-body">
          <div className="row align-items-end">
            <div class="col-12 col-lg-12 col-xl-12 col-xxl-2">
              <h2>Expense</h2>
              <nav aria-label="breadcrumb">
                <ol class="breadcrumb">
                  <li class="breadcrumb-item"><a href="#">Sales</a></li>
                  <li class="breadcrumb-item active" aria-current="page">Expense</li>
                </ol>
              </nav>
            </div>
            <div class="col-12 col-lg-12 col-xl-12 col-xxl-10 text-end ">
              <div class="d-flex justify-content-end flex-wrap align-items-start">
                <div class="w-40 d-flex align-items-center mb-2">
                  <div class="calendar input-group date mx-2" id="datepicker">
                    <input type="text" class="form-control bg-transparent" id="date"
                      placeholder="dd.mm.yy " />
                    <span class="input-group-append calend-img">
                      <span class="input-group-text bg-transparent d-block">
                        <img src="img/calendar.svg" alt="" />
                      </span>
                    </span>
                  </div>
                  <span>-</span>
                  <div class="calendar input-group date mx-2" id="datepicker2">
                    <input type="text" class="form-control bg-transparent" id="date2"
                      placeholder="dd.mm.yy " />
                    <span class="input-group-append calend-img">
                      <span class="input-group-text bg-transparent d-block">
                        <img src="img/calendar.svg" alt="" />
                      </span>
                    </span>
                  </div>
                </div>
                <div class="d-flex position-relative serach mx-2 mb-2">                 
                  <button type="submit"
                    class="rounded-0 position-absolute border-0 bg-transparent"><i
                      class="fa-solid fa-magnifying-glass text-secondary"></i></button>
                </div>
                <a href="#" class="btn-border me-4 mb-2">
                  <img src="img/export_notes.svg" alt="" class="me-2" /> Export Excel
                </a>
                <div class="text-start mb-2">
                  <h2 class="mb-0">₹25000</h2>
                  <span class="text-gray2">Today's Total Expense</span>
                </div>
              </div>
            </div>
          </div>
          <hr />
          <div class="row">
            <div class="col-12 col-lg-12 col-xl-4 col-xxl-4">
              <form action="" class="form-style2 mt-4">
                <div class="row">
                  <div class="col-12 mb-4">
                    <div class="position-relative calendar-icon">
                      <input type="text" placeholder="12 June 2024" disabled />
                        <img src="img/calendar2.svg" alt="" class="position-absolute calender-icon" />
                        </div>
                    </div>
                    <div class="col-12 mb-4">
                      <input type="text" placeholder="Particulars" />
                    </div>
                    <div class="col-12 mb-4">
                      <input type="text" placeholder="Expense Amount" />
                    </div>
                    <div class="col-12 mb-0">
                      <button class="btn w-100">Add Expense</button>
                    </div>
                  </div>
              </form>
            </div>
            <div class="col-12 col-lg-12 col-xl-8 col-xxl-8 ps-3 ps-sm-3 ps-md-3 ps-lg-3 ps-xl-5 ">
              <Table class="table  table-alternate-color " >
                <thead class="border-top-0 table">
                  <tr>
                    <th class="" width="10%">#</th>
                    <th class="" width="25%">Date </th>
                    <th width="25%">Particulars</th>
                    <th class="" width="40%">Expense</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td scope="row">1</td>
                    <td>12 June 2024</td>
                    <td>Paint Purchase</td>
                    <td>₹5000</td>
                  </tr>
                  <tr>
                    <td scope="row">1</td>
                    <td>12 June 2024</td>
                    <td>Paint Purchase</td>
                    <td>₹5000</td>
                  </tr>
                  <tr>
                    <td scope="row">1</td>
                    <td>12 June 2024</td>
                    <td>Paint Purchase</td>
                    <td>₹5000</td>
                  </tr>
                  <tr>
                    <td scope="row">1</td>
                    <td>12 June 2024</td>
                    <td>Paint Purchase</td>
                    <td>₹5000</td>
                  </tr>
                  <tr>
                    <td scope="row">1</td>
                    <td>12 June 2024</td>
                    <td>Paint Purchase</td>
                    <td>₹5000</td>
                  </tr>
                  <tr>
                    <td scope="row">1</td>
                    <td>12 June 2024</td>
                    <td>Paint Purchase</td>
                    <td>₹5000</td>
                  </tr>
                </tbody>
              </Table>
            </div>
          </div>

        </div>
      </div>
    </>
  )
}
