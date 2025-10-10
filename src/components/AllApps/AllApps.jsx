import React, { useState, useEffect } from "react";
import { Navigate, useLoaderData, useLocation } from "react-router";
import App from "../App/App";
import { IoSearchOutline } from "react-icons/io5";
import { CircleLoader, ClipLoader, DotLoader, FadeLoader, MoonLoader, PuffLoader, RingLoader, RotateLoader } from "react-spinners";
import notFountImg from "../../assets/App-Error.png";

const AllApps = () => {

  const allApps = useLoaderData();
  const location = useLocation();
  const [searchQuery, setSearchQuery] = useState("");
  const [filteredApps, setFilteredApps] = useState(allApps);
  const [isSearching, setIsSearching] = useState(false);

  useEffect(() => {
    setSearchQuery("");
    setFilteredApps(allApps);
    setIsSearching(false);
  }, [location.key, allApps]);

  useEffect(() => {
    if (searchQuery.trim() === "") {
      setFilteredApps(allApps);
      setIsSearching(false);
      return;
    }

    setIsSearching(true);
    const timer = setTimeout(() => {
      const filtered = allApps.filter((app) =>
        app.title.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setFilteredApps(filtered);
      setIsSearching(false);
    }, 500);
    

    return () => clearTimeout(timer);
  }, [searchQuery, allApps]);

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
  };
  const [backHome,setBackHome]=useState(false);
  if(backHome){
    return <Navigate to="/allApps"></Navigate>
  }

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
            ({filteredApps.length}) Apps Found
          </p>
          <div className="flex items-center lg:w-64 w-40 bg-white border border-gray-300 rounded-md px-3 py-2 shadow-sm hover:shadow-md focus-within:ring-2 focus-within:ring-indigo-400 transition-all duration-200">
            <IoSearchOutline className="font-bold size-6" />
            <input
              type="text"
              placeholder="search Apps"
              value={searchQuery}
              onChange={handleSearchChange}
              className="w-full text-gray-700 ml-2 placeholder-gray-400 focus:outline-none"
            />
          </div>
        </div>

        {isSearching ? (
          <div className="flex justify-center items-center min-h-[400px]">
            <RingLoader color="#9f62f2" speedMultiplier={1.8} size={200} />
          </div>
        ) : (
          <div className="max-w-[1200px] lg:mx-auto grid lg:grid-cols-4 md:grid-cols-2 grid-cols-2 gap-5 p-2 mx-2">
            {Array.isArray(filteredApps) && filteredApps.length > 0 ? (
              filteredApps.map((app) => <App key={app.id} app={app}></App>)
            ) : (
              <div className="col-span-full text-black text-center py-16 flex flex-col justify-center items-center gap-5">
                <img src={notFountImg} alt="" />
                <p className="text-[#001931] text-2xl font-semibold">
                  Opps!! apps not found matching "{searchQuery}"
                </p>
                <p>
                  The App you are requesting is not found on our system. please
                  try another apps
                </p>
                <button
                  onClick={() => setBackHome(true)}
                  className="py-2 px-4 text-white rounded-[5px] bg-[linear-gradient(125.07deg,_rgba(99,46,227,1),_rgba(159,98,242,1)_100%)]"
                >
                  Go Back!
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default AllApps;
