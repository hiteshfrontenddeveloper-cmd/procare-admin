import React from 'react'
import { Link } from "react-router-dom";
export default function Taxmaster() {
  return (
    <>
      <div class="card my-card  border-0 shadow-sm">
        <div class="card-body ">
          <div class="p-2">
            <form action="" class="form-style2">
              <div class="row ">
                <div class=" col-12 col-lg-4 mb-0">
                  <h4>Update Tax  </h4>
                  <nav aria-label="breadcrumb">
                    <ol class="breadcrumb">
                      <li class="breadcrumb-item"><Link to="/">Masters</Link></li>
                      <li class="breadcrumb-item active" aria-current="page">Tax</li>
                    </ol>
                  </nav>
                </div>
                <div class="col-12 col-lg-8 text-lg-end  mb-3">
                  <div class="d-flex justify-content-lg-end flex-wrap">
                    <Link to="/" class="btn-border me-3">Back</Link>
                    <button class="btn ">Update</button>
                  </div>
                </div>
              </div>
              <hr class="mt-0 mb-4" />
              <div class="row">
                <div class="col-12  col-lg-4">
                  <label for="">Goods & Service Tax</label>
                  <input type="text" placeholder="6%" />
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  )
}
