import React, { useState, useEffect } from 'react';
import { Link } from "react-router-dom";
import AlertMessage from "./AlertMessage";

export default function Profile() {

    const [username, setUsername] = useState("John Doe");
    const [phone, setPhone] = useState("8268845485");
    const [email, setEmail] = useState("test@gmail.com");
    const [password, setPassword] = useState("125@#");

    const [carimg, setCarimg] = useState(null);
    const [preview, setPreview] = useState(null);

    const [msg, setMsg] = useState("");
    const [msgType, setMsgType] = useState("");

    // ================= IMAGE CHANGE =================
    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setCarimg(file);
            setPreview(URL.createObjectURL(file));
        }
    };

    // ================= REMOVE IMAGE =================
    const removeImage = () => {
        setCarimg(null);
        setPreview(null);
        document.getElementById("fileupload1").value = "";
    };

    // ================= FORM SUBMIT =================
    const handleSubmit = (e) => {
        e.preventDefault();

        if (!username || !phone || !email || !password) {
            setMsg("All fields are required");
            setMsgType("danger");
            return;
        }

        if (!carimg) {
            setMsg("Please upload user image");
            setMsgType("danger");
            return;
        }

        setMsg("Profile updated successfully");
        setMsgType("success");
    };

    // ================= CLEANUP OBJECT URL =================
    useEffect(() => {
        return () => {
            if (preview) {
                URL.revokeObjectURL(preview);
            }
        };
    }, [preview]);

    return (
        <div className="card my-card border-0 shadow-sm">
            <div className="card-body">

                <form className="form-style2" onSubmit={handleSubmit}>

                    {/* HEADER */}
                    <div className="row mb-3">
                        <div className="col-12 col-lg-4">
                            <h2>Profile</h2>
                            <nav aria-label="breadcrumb">
                                <ol className="breadcrumb">
                                    <li className="breadcrumb-item">
                                        <Link to="/">Masters</Link>
                                    </li>
                                    <li className="breadcrumb-item active">
                                        Profile
                                    </li>
                                </ol>
                            </nav>
                        </div>
                    </div>

                    {/* FORM FIELDS */}
                    <div className="row g-3">

                        <div className="col-12 col-lg-4">
                            <input
                                type="text"
                                placeholder="User Name"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                            />
                        </div>

                        <div className="col-12 col-lg-4">
                            <input
                                type="text"
                                placeholder="Phone Number"
                                value={phone}
                                onChange={(e) => setPhone(e.target.value)}
                            />
                        </div>

                        <div className="col-12 col-lg-4">
                            <input
                                type="email"
                                placeholder="Email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                            />
                        </div>

                        <div className="col-12 col-lg-4">
                            <input
                                type="text"
                                placeholder="Password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                            />
                        </div>

                        {/* IMAGE UPLOAD */}
                        <div className="col-12 col-lg-5">
                            <label htmlFor="fileupload1" className="custom-file-upload">
                                <span className="upload-btn">Upload User Image</span>
                            </label>

                            <input
                                id="fileupload1"
                                type="file"
                                accept="image/*"
                                onChange={handleImageChange}
                            />

                            {preview && (
                                <div className='position-relative' style={{ marginTop: "10px" }}>
                                    <img
                                        src={preview}
                                        alt="Preview"
                                        style={{
                                            width: "120px",
                                            borderRadius: "8px",
                                            display: "block",
                                            marginBottom: "6px"
                                        }}
                                    />

                                    <button
                                        type="button"
                                        className="btn btn-sm btn-danger position-absolute top-0 end-0"
                                        onClick={removeImage}
                                    >
                                       X
                                    </button>
                                </div>
                            )}
                        </div>

                        {/* SUBMIT */}
                        <div className="col-12 col-lg-3 text-lg-end">
                            <button type="submit" className="btn btn-primary">
                                Update
                            </button>
                        </div>

                    </div>

                    {/* MESSAGE */}
                    <AlertMessage type={msgType} message={msg} />

                </form>

            </div>
        </div>
    );
}
