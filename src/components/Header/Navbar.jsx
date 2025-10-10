import React from 'react';
import logoImg from '../../assets/logo.png';
import { Link, NavLink} from 'react-router';
import { FaGithub } from "react-icons/fa6";
import { IoHomeSharp } from "react-icons/io5";
import { IoIosAppstore } from "react-icons/io";
import { MdInstallDesktop } from "react-icons/md";


const Navbar = () => {
    const links =<>
        <li className='font-semibold'>
          <NavLink 
            to="/" 
            className={({ isActive }) => isActive ? "border-b-2 border-[#632ee3]" : ""}
          >
            <IoHomeSharp />
            Home
          </NavLink>
          </li>
        <li className='font-semibold'>
          <NavLink 
            to="/allApps" 
            className={({ isActive }) => isActive ? "border-b-2 border-[#632ee3]" : ""}
          >
            <IoIosAppstore />Apps
          </NavLink>
          </li>
         <li className='font-semibold'>
          <NavLink 
            to="/installation" 
            className={({ isActive }) => isActive ? "border-b-2 border-[#632ee3]" : ""}
          >
            <MdInstallDesktop />
            Installation
          </NavLink>
          </li>
    </>
    return (
        <div className="navbar bg-white text-black max-w-[1400px] mx-auto shadow-sm">
  <div className="navbar-start">
    <div className="dropdown">
      <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
      </div>
      <ul
        tabIndex={0}
        className="menu menu-sm dropdown-content bg-base-100 z-1 mt-3 w-52 p-2 shadow text-white">
        {links}
      </ul>
    </div>
    <Link className="btn-ghost text-xl flex justify-center items-center" to="/"><img className='w-[40px] h-[40px]' src={logoImg}></img> <span className="font-bold bg-[linear-gradient(125.07deg,_rgba(99,46,227,1),_rgba(159,98,242,1)_100%)] bg-clip-text text-transparent">Buildora</span></Link>
  </div>
  <div className="navbar-center hidden lg:flex">
    <ul className="menu menu-horizontal px-1">
        {links}
    </ul>
  </div>
  <div className="navbar-end">
    <a href='https://github.com/joy55566' className="btn bg-[linear-gradient(125.07deg,_rgba(99,46,227,1),_rgba(159,98,242,1)_100%)] border-0"><FaGithub />Contribute</a>
  </div>
</div>
    );
};

export default Navbar;