import React from "react";
import googlePlayImg from "../../assets/google-play.png";
import appStoreImg from "../../assets/appStore.png";
import bannerImg from "../../assets/hero.png";

const Banner = () => {
  return (
    <div className="text-black flex flex-col justify-center items-center mt-20">
      <div className="flex justify-center items-center flex-col text-center">
        <h1 className="font-bold text-6xl mb-6 items-center">
          We Build <br />{" "}
          <span className="bg-[linear-gradient(125.07deg,_rgba(99,46,227,1),_rgba(159,98,242,1)_100%)] bg-clip-text text-transparent">
            {" "}
            Productive
          </span>{" "}
          Apps
        </h1>
        <p className="text-[#627382] mb-6">
          At Buildora , we craft innovative apps designed to make everyday life
          simpler, smarter, and more exciting. <br /> Our goal is to turn your
          ideas into digital experiences that truly make an impact.
        </p>
        <div className="flex gap-4 mb-6">
          <a href="https://play.google.com/store/games?hl=en" className="flex justify-center border px-2 border-dotted items-center">
            <img src={googlePlayImg}></img> Google Play
          </a>
          <a href="https://www.apple.com/app-store/" className="flex justify-center border px-3 border-dotted items-center">
            <img src={appStoreImg}></img> App Store
          </a>
        </div>
      </div>
      <div>
        <img src={bannerImg}></img>
      </div>
      <div className="text-center py-16 w-full bg-[linear-gradient(125.07deg,_rgba(99,46,227,1),_rgba(159,98,242,1)_100%)]">
        <h2 className="text-white text-4xl mb-5 font-bold">
          Trusted by Millions, Built for You
        </h2>
        <div className="flex lg:flex-row flex-col items-center lg:gap-32 gap-8 justify-center text-white mt-2">
          <div className="flex flex-col gap-2 text-[14px] text-[#FFFFFF80]">
            <p>Total Downloads</p>
            <h1 className="text-5xl font-bold text-white">29.6M</h1>
            <p>21% more than last month</p>
          </div>
          <div className="flex flex-col gap-2 text-[14px] text-[#FFFFFF80]">
            <p>Total Reviews</p>
            <h1 className="text-5xl font-bold text-white">906K</h1>
            <p>46% more than last month</p>
          </div>
          <div className="flex flex-col gap-2 text-[14px] text-[#FFFFFF80]">
            <p>Active Apps</p>
            <h1 className="text-5xl font-bold text-white">132+</h1>
            <p>31 more will Launch</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Banner;
