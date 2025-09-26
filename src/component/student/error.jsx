import React from "react";
import { Link } from "react-router-dom";

const Error = () => {
  return (
    <div style={{ textAlign: "center", padding: "20rem" }}>
      <h1 style={{ color: "red", fontSize: "3rem" }}>404 Page Not Found</h1>
      <Link
        to="/login/student"
        style={{
          display: "inline-block",
          marginTop: "1rem",
          color: "white",
          backgroundColor: "blue",
          padding: "0.5rem 1rem",
          borderRadius: "8px",
          textDecoration: "none",
          fontSize: "1.2rem",
        }}
      >
        Go to Login
      </Link>
    </div>
  );
};

export default Error;
