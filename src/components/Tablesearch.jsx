import React from "react";
import { BsSearch } from "react-icons/bs";

export function Tablesearch({ value, onChange, placeholder = "Search" }) {
  return (
    <div className="position-relative">
      <input
        type="text"
        className="form-control search"
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
      <BsSearch className="position-absolute top-50 end-0 translate-middle-y me-3" />
    </div>
  );
}
