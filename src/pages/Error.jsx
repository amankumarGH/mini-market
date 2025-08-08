import React from "react";
import Navbar from "../components/Navbar";

const Error = () => {
  return (
    <>
      <Navbar />
      <div className="flex items-center place-content-center">
        <div className="p-10">
          <h1>Page not found...</h1>
        </div>
      </div>
    </>
  );
};

export default Error;
