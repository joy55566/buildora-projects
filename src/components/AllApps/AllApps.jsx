import React from "react";
import { useLoaderData } from "react-router";
import App from "../App/App";
import { IoSearchOutline } from "react-icons/io5";

const AllApps = () => {
  const allApps=useLoaderData();
  return (
    <div className=" gap-4 py-16 bg-[#d9d9d9]">
      <h3 className="text-[#001931] text-4xl font-bold text-center mb-3">
        Our All Applications
      </h3>
      <p className="text-[#627382] text-[16px] mb-8 text-center">
        Explore All Apps on the Market developed by us. We code for Millions
      </p>
      <div>
        <div className="flex justify-between items-center max-w-[1200px] lg:mx-auto mx-3 mb-5 text-black">
          <p className="text-[#001931] text-2xl font-semibold">
            ({allApps.length}) Apps Found
          </p>
          <div className="flex items-center lg:w-64 w-40 bg-white border border-gray-300 rounded-md px-3 py-2 shadow-sm hover:shadow-md focus-within:ring-2 focus-within:ring-indigo-400 transition-all duration-200">
            <IoSearchOutline className="font-bold size-6" />
            <input
              type="text"
              placeholder="search Apps"
              className="w-full text-gray-700 ml-2 placeholder-gray-400 focus:outline-none"
            />
          </div>
        </div>
        <div className="max-w-[1200px] lg:mx-auto grid lg:grid-cols-4 md:grid-cols-2 grid-cols-2 gap-5 p-2 mx-2">
          {
            allApps.map(app=>
              <App key={app.id} app={app}></App>
            )
          }
          
        </div>
      </div>
    </div>
  );
};

export default AllApps;
