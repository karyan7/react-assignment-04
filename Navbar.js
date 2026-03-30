import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
    return (
        <nav style={{ background: "#007acc", padding: "10px" }}>
            <Link to="/dashboard" style={{ margin: "10px", color: "white" }}>Dashboard</Link>
            <Link to="/employees" style={{ margin: "10px", color: "white" }}>Employees</Link>
            <Link to="/departments" style={{ margin: "10px", color: "white" }}>Departments</Link>
            <Link to="/profile/101" style={{ margin: "10px", color: "white" }}>Profile</Link>
        </nav>
    );
}

export default Navbar;