import React from "react";
import { Link } from "react-router-dom";

export const Welcome = () => {
  return (
    <>
      <div className="login-container">
        <Link className="btn btn-login btn-primary" to="/login">Login</Link>
      </div>
      <div className="welcome-container">
        <h1 className="welcome">Welcome</h1>
      </div>
    </>
  );
};
