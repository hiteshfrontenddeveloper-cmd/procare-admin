import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate('/');
  };

  return (
    <div className="login d-flex align-items-center justify-content-center">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-md-8 col-lg-6">
            <form onSubmit={handleSubmit} className="rounded shadow p-4">

              <div className="text-center mb-4">
                <h2 className="welcome text-white">Login</h2>
                <p className="text-white">Please sign in to your account</p>
              </div>

              {/* Email */}
              <div className="mb-3">
                <label className="form-label">Email Address</label>
                <input
                  type="email"
                  className="form-control"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              {/* Password */}
              <div className="mb-3 position-relative">
                <label className="form-label">Password</label>
                <input
                  type={showPassword ? 'text' : 'password'}
                  className="form-control pe-5"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />

                {/* Eye Icon */}
                <span
                  className="position-absolute top-50 end-0 me-3"
                  style={{ cursor: 'pointer',filter:'brightness(100)' }}
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? (
                    <AiOutlineEyeInvisible size={20} />
                  ) : (
                    <AiOutlineEye size={20} />
                  )}
                </span>
              </div>

              <div className="mb-3 form-check ps-2">
                <input type="checkbox" className="form-check-input me-3" />
                <label className="form-check-label">Remember me</label>
              </div>

              <button type="submit" className="btn-white w-100 fw-bold py-3">
                Sign In
              </button>

              {/* <div className="text-center mt-3">
                <a href="#" className="text-decoration-none">
                  Forgot your password?
                </a>
              </div> */}

            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
