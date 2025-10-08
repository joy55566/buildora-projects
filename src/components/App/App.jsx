import React from 'react';
import downloadIcon from "../../assets/icon-downloads.png";
import starIcon from "../../assets/icon-ratings.png";


const App = ({app}) => {
    console.log(app);
    return (
        <div className="shadow-lg p-3 flex flex-col gap-3 justify-center bg-white rounded-[10px]">
            <img src={app.image} alt="" />
            <h5 className="text-[#001931] font-medium text-[16px]">
              {app.title}
            </h5>
            <div className="flex justify-between">
              <p className="px-2 rounded-[5px] text-green-600 flex gap-1 justify-center items-center bg-[#F1F5E8]">
                <img className="w-[15px] h-[15px]" src={downloadIcon}></img>{app.downloads}
              </p>
              <p className="px-2 rounded-[5px] text-[#FF8811] flex gap-1 justify-center items-center bg-[#FFF0E1]">
                <img className="w-[15px] h-[15px]" src={starIcon}></img> {app.ratingAvg}
              </p>
            </div>
          </div>
    );
};

export default App;