import React from "react";
import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <div className="page notfound-page">
      <h2 className="page-title">404 - Page Not Found</h2>
      <p className="page-description">
        Sorry, the page you are looking for does not exist.
      </p>
      <Link className="btn back-home-btn" to="/">
        Go to Home
      </Link>
    </div>
  );
};

export default NotFound;
