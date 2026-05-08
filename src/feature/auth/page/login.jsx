import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export const Login = () => {

  const navigate = useNavigate();
  let [userName, setUserName] = useState("");
  let [password, setPassword] = useState("");

  const accesLogin = (e) => {
    e.preventDefault();
  };
  
    const data = JSON.parse(localStorage.getItem("user"));

    if (data.userName === userName && data.password === password) {
      alert("Bienvenido");
      navigate("/home");
    } else {
      alert("Usuario o contraseña incorrectos");
    }


  return (
    <>
      <div className="container-login">
        <h1 className="login-title">Login</h1>
        <form className="form-login" onSubmit={accesLogin}>
          <div className="mb-3">
            <label htmlFor="email" className="form-label">
              User
            </label>
            <input onChange={(e) =>{setUserName(e.target.value);}} type="text" className="form-control" />
          </div>
          <div className="mb-3">
            <label htmlFor="password" className="form-label">
              Password
            </label>
            <input onChange={(e) =>{setPassword(e.target.value);}} type="text" className="form-control" />
          </div>
          <button type="submit" className="btn btn-primary">
            Submit
          </button>
        </form>
      </div>
    </>
  );
};
