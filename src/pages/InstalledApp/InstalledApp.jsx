import React, { useEffect, useState } from 'react';
import { useLoaderData } from 'react-router';
import { getStoredApp, removeFromLS } from '../../components/Utilities/AddToLS';
import downloadIcon from "../../assets/icon-downloads.png";
import starIcon from "../../assets/icon-ratings.png";
import { FaCaretDown } from "react-icons/fa";
import { ToastContainer, toast } from "react-toastify";

const InstalledApp = () => {
    const data=useLoaderData();
    const [installed,setInstalled]=useState([]);

    const removeFromInstalled=id=>{
        const remaining =installed.filter(app=>app.id!==id);
        setInstalled(remaining);
        removeFromLS(id);
        toast("App Uninstalled Successfully")
    }
    
    useEffect(()=>{
        const storedAppData =getStoredApp();
        const ConvertedStoredAppId=storedAppData.map(id=>parseInt(id));
        const installedAppDetails =data.filter(app=>ConvertedStoredAppId.includes(app.id));
        setInstalled(installedAppDetails)
    },[])
    return (
        <div className=" gap-4 py-16 bg-[#f5f5f5]">
      <h3 className="text-[#001931] text-4xl font-bold text-center mb-3">
        Your Installed Apps
      </h3>
      <p className="text-[#627382] text-[16px] mb-8 text-center">
        Explore All Trending Apps on the Market developed by us
      </p>
        <div className="flex justify-between items-center max-w-[1200px] lg:mx-auto mx-3 mb-5 text-black">
          <p className="text-[#001931] text-2xl font-semibold">
            ({installed.length}) Apps Found
          </p>
          <p className='flex py-2 px-2 border border-[#00000036] text-[#627382] rounded-md'>Short by Date<FaCaretDown className='size-6 text-[#627382]'/></p>
          </div>
          <div className='max-w-[1200px] mx-auto px-3 space-y-5'>
          {
                installed.map(app=><div key={app.id} className='flex bg-white rounded-[10px] justify-between text-black mt-10'>
                    <div className='flex gap-5 items-center'>
                        <img src={app.image} alt="" />
                        <div className='flex flex-col gap-3'>
                            <h3>{app.title}</h3>
                            <div className='flex gap-5 text-[#627382] justify-center items-center'>
                                <p className='flex gap-1 justify-center items-center'><img className='w-[15px] h-[15px]' src={downloadIcon} alt="" />{app.downloads}</p>
                                <p className='flex gap-1 justify-center items-center'><img className='w-[15px] h-[15px]' src={starIcon} alt="" />{app.ratingAvg}</p>
                                <p>{app.size}MB</p>
                            </div>
                        </div>
                    </div>
                    <div className='flex items-center'>
                        <button onClick={()=>removeFromInstalled(app.id)} className="bg-[#00D390] py-2 px-3 rounded-[6px]">Uninstall</button>
                    </div>
                    
                    
                </div>)
            }
        </div>
        <ToastContainer />
        </div>
    );
};

export default InstalledApp;