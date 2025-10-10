import React, { useState, useEffect } from "react";
import downloadIcon from "../../assets/icon-downloads.png";
import starIcon from "../../assets/icon-ratings.png";
import reviewIcon from "../../assets/icon-review.png";
import { Navigate, useLoaderData, useParams } from "react-router";
import { ToastContainer, toast } from "react-toastify";
import { ResponsiveContainer, Bar, XAxis, YAxis, CartesianGrid, Tooltip,ComposedChart,Legend } from "recharts";
import { AddToStoreLS, getStoredApp } from "../Utilities/AddToLS";
import notFountImg from "../../assets/App-Error.png"

const AppDetails = () => {

  const { id } = useParams();
  const appId = parseInt(id);
  const data = useLoaderData();
  const [installed, setInstalled] = useState(false);
  
  useEffect(() => {
    const storedAppData = getStoredApp();
    const isInstalled = storedAppData.includes(id);
    setInstalled(isInstalled);
  }, [id]);

   const [backHome,setBackHome]=useState(false);
  if(backHome){
    return <Navigate to="/allApps"></Navigate>
  }

  const handleInstall = (id) => {
    setInstalled(true);
    toast("App Installed Successfully");
    
      AddToStoreLS(id)
  };

  const singleApp = data.find((app) => app.id === appId);
  if (!singleApp) {
    return (
      <div className="col-span-full text-black text-center py-16 flex flex-col justify-center items-center gap-5">
                      <img src={notFountImg} alt="" />
                      <p className="text-[#001931] text-2xl font-semibold">
                        Opps!! apps not found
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
    );
  }
  const {
    image,
    title,
    companyName,
    downloads,
    ratingAvg,
    reviews,
    size,
    ratings,
    description,
  } = singleApp;
  const ratingChartData = ratings.map((ratingData) => {
    const data = {
      name: ratingData.name,
      count: ratingData.count,
    };
    return data;
  });

  return (
    <div className="main">
      <div className="flex text-black p-5 max-w-[1300px] justify-center lg:justify-start items-center my-16 flex-col lg:flex-row gap-7 mx-auto border-b border-[#00193161] shadow-lg">
        <img className="lg:w-[300px] w-[200px] shadow" src={image} alt="" />
        <div>
          <div className="border-b border-[#00193161] pb-5 w-full">
            <h2 className="text-[#001931] font-bold text-3xl">
              SmPlan:{title}
            </h2>
            <p>
              Developed by{" "}
              <span className="font-bold bg-[linear-gradient(125.07deg,_rgba(99,46,227,1),_rgba(159,98,242,1)_100%)] bg-clip-text text-transparent">
                {companyName}
              </span>
            </p>
          </div>
          <div className="flex lg:flex-row lg:gap-10 gap-3 my-5">
            <div className="flex justify-center items-center flex-col">
              <img className="w-[30px]" src={downloadIcon} alt="" />
              <p className="text-[#001931] text-[14px]">Download</p>
              <h1 className="text-[10px] lg:text-4xl font-bold">{downloads}</h1>
            </div>
            <div className="flex justify-center items-center flex-col">
              <img className="w-[30px]" src={starIcon} alt="" />
              <p className="text-[#001931] text-[14px]">Average Ratings</p>
              <h1 className="text-[10px] lg:text-4xl font-bold">{ratingAvg}</h1>
            </div>
            <div className="flex justify-center items-center flex-col">
              <img className="w-[30px]" src={reviewIcon} alt="" />
              <p className="text-[#001931] text-[14px]">Total Reviews</p>
              <h1 className="text-[10px] lg:text-4xl font-bold">{reviews}</h1>
            </div>
          </div>
          <div className="flex lg:justify-start justify-center items-center gap-5 mt-5">
            <button
            onClick={()=>handleInstall(id)}
            disabled={installed}
            className="bg-[#00D390] py-2 px-3 rounded-[6px]"
          >
            {installed ? "Installed" : `Install Now (${size}MB)`}
          </button>
          </div>
        </div>
      </div>
      <div className="max-w-[1300px] mx-auto p-5 my-10">
        <h2 className="text-[#001931] font-bold text-2xl mb-5">Ratings</h2>
        <div className="bg-white p-5 rounded-lg shadow-lg border border-black">
          <ResponsiveContainer width="100%" height={400}>
            <ComposedChart data={ratingChartData} layout="vertical">
              <CartesianGrid stroke="#f5f5f5" />
              <XAxis type="number" />
              <YAxis type="category" dataKey="name" />
              <Tooltip />
              <Legend />
              <Bar dataKey="count" barSize={25} fill="#413ea0" />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      </div>
      <div className="max-w-[1300px] mx-auto p-5 my-10 text-black">
        <h2 className="text-[#001931] font-bold text-2xl mb-5">Description</h2>
        <p className="text-[#627382]">{description}</p>
      </div>
      <ToastContainer />
    </div>
  );
};

export default AppDetails;
