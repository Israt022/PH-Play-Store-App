import React from 'react';
import { FaAppStoreIos } from 'react-icons/fa';
import { IoLogoGooglePlaystore } from 'react-icons/io5';
import hero from '../../assets/images/hero.png'

const Banner = () => {
    return (
        <div className='min-h-[80vh] bg-purple-100 space-y-8 pt-[50px]'>
            <h1 className='text-3xl font-bold text-center text-black'>
                We Build <br />
                <span className='text-purple-500'>Productive</span> Apps
            </h1>
            <p className='text-gray-500 text-center max-w-[50%] mx-auto'>
                At HERO.IO , we craft innovative apps designed to make everyday life simpler, smarter, and more exciting.Our goal is to turn your ideas into digital experiences that truly make an impact.
            </p>
            <div className='flex justify-center gap-5'>
                <button className="btn bg-white text-black border-[#e5e5e5]">
                        <IoLogoGooglePlaystore /> Google Play
                    </button>
                    <button className='btn bg-white text-black border-[#e5e5e5]'>
                       <FaAppStoreIos /> App Store
                    </button>
            </div>
            <img src={hero} alt="" className='mx-auto'/>
        </div>
    );
};

export default Banner;