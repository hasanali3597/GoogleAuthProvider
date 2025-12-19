import React from "react";
import { Outlet } from "react-router";
import Header from "../componests/Header";

const root = () => {
  return (
    <div>
      <Header />
      <Outlet />
    </div>
  );
};

export default root;
