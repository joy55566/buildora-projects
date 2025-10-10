import React from "react";
import logoImg from "../../assets/logo.png";
import { NavLink } from "react-router";
const Footer = () => {
  return (
    <div className="bg-black pb-16">
      <div className=" max-w-[1400px] mx-auto">
        <div className="lg:grid lg:grid-cols-6 lg:gap-10 py-[50px] border-b-2 border-[#A1A1AA] text-[#A1A1AA] flex flex-col gap-20 items-center">
          <nav className="flex flex-col gap-5 justify-center lg:items-start items-center col-span-2">
            <NavLink to="/">
              <h3 className="text-white flex gap-1">
                <img className="w-[30px] h-[30px]" src={logoImg}></img>{" "}
                <span className="font-bold bg-[linear-gradient(125.07deg,_rgba(99,46,227,1),_rgba(159,98,242,1)_100%)] bg-clip-text text-transparent">
                  Buildora
                </span>
              </h3>
            </NavLink>
            <p className="px-[10px] lg:px-0 text-center lg:text-start">
              We build smart, reliable, and elegant apps designed for everyday
              life. From productivity tools to creative solutions — our mission
              is to simplify your world. Experience technology that inspires,
              connects, and empowers you every day.
            </p>
          </nav>
          <nav className="flex flex-col gap-5 justify-center lg:items-start items-center">
            <h6 className="text-white">Company</h6>
            <a href="">About Us</a>
            <a href="">Our Mission</a>
            <a href="">Contact Saled</a>
          </nav>
          <nav className="flex flex-col gap-5 justify-center lg:items-start items-center">
            <h6 className="text-white">Services</h6>
            <a href="">Products & Services</a>
            <a href="">Customer Stories</a>
            <a href="">Download Apps</a>
          </nav>
          <nav className="flex flex-col gap-5 justify-center lg:items-start items-center">
            <h6 className="text-white">Information</h6>
            <a href="">Privacy Policy</a>
            <a href="">Terms & Conditions</a>
            <a href="">Join Us</a>
          </nav>
          <nav className="flex flex-col gap-2 justify-center lg:items-start items-center">
            <h6 className="text-white">Social Links</h6>
            <div className="flex gap-2 text-xl">
              <a href="">
                <i className="fa-brands fa-x-twitter"></i>
              </a>
              <a href="">
                <i className="fa-brands fa-linkedin"></i>
              </a>
              <a href="">
                <i className="fa-brands fa-facebook"></i>
              </a>
              <a href="">
                <i className="fa-solid fa-envelope"></i>
              </a>
            </div>
          </nav>
        </div>
        <div className="flex justify-center items-center">
          <p className="pt-16 flex gap-1">
            © 2025 <img className="w-[20px] h-[20px]" src={logoImg}></img>{" "}
            <span className="font-bold bg-[linear-gradient(125.07deg,_rgba(99,46,227,1),_rgba(159,98,242,1)_100%)] bg-clip-text text-transparent">
              Buildora
            </span>{" "}
            All rights reserved.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Footer;
