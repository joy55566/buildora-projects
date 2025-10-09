import React from "react";
import TradingApp from "../TradingApp/TradingApp";
import { Link } from "react-router";

const TradingApps = ({ tradingApps =[]}) => {
  return (
    <div className="gap-4 py-16 bg-[#d9d9d9]">
      <h3 className="text-[#001931] text-4xl font-bold text-center">Trending Apps</h3>
      <p className="text-[#627382] text-[16px] mb-8 text-center">
        Explore All Trending Apps on the Market developed by us
      </p>
      <div className="w-full max-w-[1200px] mx-auto">
        <div className="grid lg:grid-cols-4 grid-cols-2 gap-3 lg:gap-10 px-5 lg:px-0">
          {Array.isArray(tradingApps) && tradingApps.map((app) => (
            <TradingApp key={app.id} app={app}></TradingApp>
          ))}
        </div>
      </div>
      <Link className="flex justify-center items-center" to="allApps"><button className="py-2 px-4 mt-10 text-white rounded-[5px] bg-[linear-gradient(125.07deg,_rgba(99,46,227,1),_rgba(159,98,242,1)_100%)]">
        Show All Apps
      </button></Link>
    </div>
  );
};

export default TradingApps;
