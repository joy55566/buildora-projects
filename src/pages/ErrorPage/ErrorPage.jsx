import React, { useState } from "react";
import Navbar from './../../components/Header/Navbar';
import errorImg from '../../assets/error-404.png';
import Footer from './../../components/Footer/Footer';
import { Navigate } from "react-router";

const ErrorPage = () => {
  const [backHome,setBackHome]=useState(false);
  if(backHome){
    return <Navigate to="/"></Navigate>
  }
  return (
    <div className="bg-white">
        <Navbar></Navbar>
    <div className="flex py-12 flex-col justify-center items-center gap-4 my-16 text-center text-black">
      <img src={errorImg} alt="" />
      <h2 className="text-[#001931] font-semibold text-4xl">Oops, page not found!</h2>
      <p className="text-[#627382]">The page you are looking for is not available.</p>
      <button onClick={()=>setBackHome(true)} className="py-2 px-4 text-white rounded-[5px] bg-[linear-gradient(125.07deg,_rgba(99,46,227,1),_rgba(159,98,242,1)_100%)]">
        Go Back!
      </button>
      </div>
      <Footer></Footer>
    </div>
  );
};

export default ErrorPage;
