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
    const [sortOrder, setSortOrder] = useState('highToLow');
    const [showDropdown, setShowDropdown] = useState(false);

    const removeFromInstalled=id=>{
        const remaining =installed.filter(app=>app.id!==id);
        setInstalled(remaining);
        removeFromLS(id);
        toast("App Uninstalled Successfully")
    }

    const sortedApps = [...installed].sort((a, b) => {
        const aDownloads = Number(a.downloads);
        const bDownloads = Number(b.downloads);
        
        if (sortOrder === 'highToLow') {
            return bDownloads - aDownloads;
        } else {
            return aDownloads - bDownloads;
        }
    });
    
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
          <div className='relative'>
            <button 
              onClick={() => setShowDropdown(!showDropdown)}
              className='flex py-2 px-3 border border-[#00000036] text-[#627382] rounded-md items-center gap-2 hover:bg-gray-50'
            >
              {sortOrder === 'highToLow' ? 'High to Low' : 'Low to High'}
              <FaCaretDown className='size-6 text-[#627382]'/>
            </button>
            {showDropdown && (
              <div className='absolute right-0 mt-2 w-48 bg-white border border-[#00000036] rounded-md shadow-lg z-10'>
                <button
                  onClick={() => {
                    setSortOrder('highToLow');
                    setShowDropdown(false);
                  }}
                  className={`w-full text-left px-4 py-2 hover:bg-gray-100 ${
                    sortOrder === 'highToLow' ? 'bg-gray-100 font-semibold' : ''
                  }`}
                >
                  High to Low
                </button>
                <button
                  onClick={() => {
                    setSortOrder('lowToHigh');
                    setShowDropdown(false);
                  }}
                  className={`w-full text-left px-4 py-2 hover:bg-gray-100 ${
                    sortOrder === 'lowToHigh' ? 'bg-gray-100 font-semibold' : ''
                  }`}
                >
                  Low to High
                </button>
              </div>
            )}
          </div>
          </div>
          <div className='max-w-[1200px] mx-auto px-3 space-y-5'>
          {
                sortedApps.map(app=><div key={app.id} className='flex bg-white rounded-[10px] justify-between text-black mt-10'>
                    <div className='flex gap-5 items-center'>
                        <img src={app.image} alt="" />
                        <div className='flex flex-col gap-3'>
                            <h3>{app.title}</h3>
                            <div className='flex lg:flex-row gap-2 lg:gap-5 text-[#627382] justify-center items-center'>
                                <p className='flex flex-col lg:flex-row text-[10px] lg:text-[16px] gap-1 justify-center items-center'><img className='w-[15px] h-[15px]' src={downloadIcon} alt="" />{app.downloads}</p>
                                <p className='flex flex-col lg:flex-row text-[10px] lg:text-[16px] gap-1 justify-center items-center'><img className='w-[15px] h-[15px]' src={starIcon} alt="" />{app.ratingAvg}</p>
                                <div>
                                <p className='text-[10px] pt-5 lg:pt-0 lg:text-[16px]'>{app.size}MB</p>
                                </div>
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