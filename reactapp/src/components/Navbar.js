import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav>
      <Link to="/">Book List</Link> |{" "}
      <Link to="/add">Add Book</Link>
    </nav>
  );
};

export default Navbar;
