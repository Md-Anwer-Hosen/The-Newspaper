import React from "react";
import Navbar from "../components/Navbar";
import { Outlet } from "react-router";

const AuthLayout = () => {
  return (
    <div className="max-w-11/12 mx-auto bg-base-200 min-h-screen p-3">
      <Navbar />
      <Outlet></Outlet>
    </div>
  );
};

export default AuthLayout;
