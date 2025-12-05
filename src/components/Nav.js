import React from "react";
import { Link, NavLink } from "react-router-dom";
const styleLink = ({ isActive }) => ({
  color: isActive ? "white" : "#333",
  //   textDecoration: isActive ? "none" : "underline",
  fontWeight: isActive ? "bold" : "normal",
  backgroundColor: isActive ? "blue" : "transparent",
  padding: "5px 10px",
});
const Nav = () => {
  return (
    <div className="nav-outer">
      <div className="navs">
        <NavLink to="/app" style={styleLink}>
          Home
        </NavLink>

        <NavLink to="/practice" style={styleLink}>
          Practice
        </NavLink>

        <NavLink to="/about" style={styleLink}>
          About
        </NavLink>
        <NavLink to="/course" style={styleLink}>
          Course
        </NavLink>

        <NavLink to="/gallery" style={styleLink}>
          Gallery
        </NavLink>

        <NavLink to="/contact" style={styleLink}>
          Contact
        </NavLink>
      </div>
    </div>
  );
};

export default Nav;
