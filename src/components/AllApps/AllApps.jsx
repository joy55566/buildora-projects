import React from "react";
import forestImg from "../../assets/demo-app.webp";
import downloadIcon from "../../assets/icon-downloads.png";
import starIcon from "../../assets/icon-ratings.png";

const AllApps = () => {
  return (
    <div className="flex flex-col justify-center items-center gap-4 my-16">
      <h3 className="text-[#001931] text-4xl font-bold">
        Our All Applications
      </h3>
      <p className="text-[#627382] text-[16px] mb-8">
        Explore All Apps on the Market developed by us. We code for Millions
      </p>
      <div>
        <div className="flex justify-between items-center max-w-[1200px] mx-auto mb-5 text-black">
          <p className="text-[#001931] text-2xl font-semibold">
            (132) Apps Found
          </p>
          <div className="flex items-center w-64 bg-white border border-gray-300 rounded-md px-3 py-2 shadow-sm hover:shadow-md focus-within:ring-2 focus-within:ring-indigo-400 transition-all duration-200">
            <i className="fa-solid fa-magnifying-glass text-gray-400 mr-2"></i>
            <input
              type="text"
              placeholder="search Apps"
              className="w-full text-gray-700 placeholder-gray-400 focus:outline-none"
            />
          </div>
        </div>
        <div className="border border-black max-w-[1200px] mx-auto grid lg:grid-cols-4 md:grid-cols-2 grid-cols-1 gap-5 p-2">
          <div className="shadow-lg p-3 flex flex-col gap-3 justify-center">
            <img src={forestImg} alt="" />
            <h5 className="text-[#001931] font-medium text-[16px]">
              Forest: Focus for Productivity
            </h5>
            <div className="flex justify-between">
              <p className="px-2 rounded-[5px] text-green-600 flex gap-1 justify-center items-center bg-[#F1F5E8]">
                <img className="w-[15px] h-[15px]" src={downloadIcon}></img> 9M
              </p>
              <p className="px-2 rounded-[5px] text-[#FF8811] flex gap-1 justify-center items-center bg-[#FFF0E1]">
                <img className="w-[15px] h-[15px]" src={starIcon}></img> 5
              </p>
            </div>
          </div>
          <div className="shadow-lg p-3 flex flex-col gap-3 justify-center">
            <img src={forestImg} alt="" />
            <h5 className="text-[#001931] font-medium text-[16px]">
              Forest: Focus for Productivity
            </h5>
            <div className="flex justify-between">
              <p className="px-2 rounded-[5px] text-green-600 flex gap-1 justify-center items-center bg-[#F1F5E8]">
                <img className="w-[15px] h-[15px]" src={downloadIcon}></img> 9M
              </p>
              <p className="px-2 rounded-[5px] text-[#FF8811] flex gap-1 justify-center items-center bg-[#FFF0E1]">
                <img className="w-[15px] h-[15px]" src={starIcon}></img> 5
              </p>
            </div>
          </div>
          <div className="shadow-lg p-3 flex flex-col gap-3 justify-center">
            <img src={forestImg} alt="" />
            <h5 className="text-[#001931] font-medium text-[16px]">
              Forest: Focus for Productivity
            </h5>
            <div className="flex justify-between">
              <p className="px-2 rounded-[5px] text-green-600 flex gap-1 justify-center items-center bg-[#F1F5E8]">
                <img className="w-[15px] h-[15px]" src={downloadIcon}></img> 9M
              </p>
              <p className="px-2 rounded-[5px] text-[#FF8811] flex gap-1 justify-center items-center bg-[#FFF0E1]">
                <img className="w-[15px] h-[15px]" src={starIcon}></img> 5
              </p>
            </div>
          </div>
          <div className="shadow-lg p-3 flex flex-col gap-3 justify-center">
            <img src={forestImg} alt="" />
            <h5 className="text-[#001931] font-medium text-[16px]">
              Forest: Focus for Productivity
            </h5>
            <div className="flex justify-between">
              <p className="px-2 rounded-[5px] text-green-600 flex gap-1 justify-center items-center bg-[#F1F5E8]">
                <img className="w-[15px] h-[15px]" src={downloadIcon}></img> 9M
              </p>
              <p className="px-2 rounded-[5px] text-[#FF8811] flex gap-1 justify-center items-center bg-[#FFF0E1]">
                <img className="w-[15px] h-[15px]" src={starIcon}></img> 5
              </p>
            </div>
          </div>
          <div className="shadow-lg p-3 flex flex-col gap-3 justify-center">
            <img src={forestImg} alt="" />
            <h5 className="text-[#001931] font-medium text-[16px]">
              Forest: Focus for Productivity
            </h5>
            <div className="flex justify-between">
              <p className="px-2 rounded-[5px] text-green-600 flex gap-1 justify-center items-center bg-[#F1F5E8]">
                <img className="w-[15px] h-[15px]" src={downloadIcon}></img> 9M
              </p>
              <p className="px-2 rounded-[5px] text-[#FF8811] flex gap-1 justify-center items-center bg-[#FFF0E1]">
                <img className="w-[15px] h-[15px]" src={starIcon}></img> 5
              </p>
            </div>
          </div>
          <div className="shadow-lg p-3 flex flex-col gap-3 justify-center">
            <img src={forestImg} alt="" />
            <h5 className="text-[#001931] font-medium text-[16px]">
              Forest: Focus for Productivity
            </h5>
            <div className="flex justify-between">
              <p className="px-2 rounded-[5px] text-green-600 flex gap-1 justify-center items-center bg-[#F1F5E8]">
                <img className="w-[15px] h-[15px]" src={downloadIcon}></img> 9M
              </p>
              <p className="px-2 rounded-[5px] text-[#FF8811] flex gap-1 justify-center items-center bg-[#FFF0E1]">
                <img className="w-[15px] h-[15px]" src={starIcon}></img> 5
              </p>
            </div>
          </div>
          <div className="shadow-lg p-3 flex flex-col gap-3 justify-center">
            <img src={forestImg} alt="" />
            <h5 className="text-[#001931] font-medium text-[16px]">
              Forest: Focus for Productivity
            </h5>
            <div className="flex justify-between">
              <p className="px-2 rounded-[5px] text-green-600 flex gap-1 justify-center items-center bg-[#F1F5E8]">
                <img className="w-[15px] h-[15px]" src={downloadIcon}></img> 9M
              </p>
              <p className="px-2 rounded-[5px] text-[#FF8811] flex gap-1 justify-center items-center bg-[#FFF0E1]">
                <img className="w-[15px] h-[15px]" src={starIcon}></img> 5
              </p>
            </div>
          </div>
          <div className="shadow-lg p-3 flex flex-col gap-3 justify-center">
            <img src={forestImg} alt="" />
            <h5 className="text-[#001931] font-medium text-[16px]">
              Forest: Focus for Productivity
            </h5>
            <div className="flex justify-between">
              <p className="px-2 rounded-[5px] text-green-600 flex gap-1 justify-center items-center bg-[#F1F5E8]">
                <img className="w-[15px] h-[15px]" src={downloadIcon}></img> 9M
              </p>
              <p className="px-2 rounded-[5px] text-[#FF8811] flex gap-1 justify-center items-center bg-[#FFF0E1]">
                <img className="w-[15px] h-[15px]" src={starIcon}></img> 5
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AllApps;
