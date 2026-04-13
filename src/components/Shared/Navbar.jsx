import React from 'react';
import { NavLink } from 'react-router';
import logo from '../../assets/images/logo.png'
import { FaGithub } from 'react-icons/fa';
const Navbar = () => {
    const links = <>
        <li><NavLink to="/" className={({isActive}) => `font-semibold ${isActive ? 'text-purple-500 underline' : 'text-black'}`}>Home</NavLink> </li>
        <li><NavLink to="/apps" className={({isActive}) => `font-semibold ${isActive ? 'text-purple-500 underline' : 'text-black'}`}>Apps</NavLink> </li>
        <li><NavLink to="/installation" className={({isActive}) => `font-semibold ${isActive ? 'text-purple-500 underline' : 'text-black'}`}>Installation</NavLink> </li>
        <li><NavLink to="/dashboard" className={({isActive}) => `font-semibold ${isActive ? 'text-purple-500 underline' : 'text-black'}`}>Dashboard</NavLink> </li>
    </>
    
    return (
        <div className='bg-white '>
            <div className="navbar bg-white container mx-auto shadow-sm">
                <div className="navbar-start">
                    <div className="dropdown">
                    <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
                    </div>
                    <ul
                        tabIndex="-1"
                        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
                        {links}
                    </ul>
                    </div>
                    <img src={logo} alt="" className='w-[50px]'/>
                    <a className="btn btn-ghost text-purple-500">
                        HERO.IO</a>
                </div>
                <div className="navbar-center hidden lg:flex">
                    <ul className="menu menu-horizontal px-1">
                        {links}
                    </ul>
                </div>
                <div className="navbar-end">
                    <a className="btn bg-linear-to-l from-[#9F62F2] to-[#632EE3] border-none flex items-center text-white"><FaGithub size={20}/> Contribute</a>
                </div>
            </div>
        </div>
    );
};

export default Navbar;