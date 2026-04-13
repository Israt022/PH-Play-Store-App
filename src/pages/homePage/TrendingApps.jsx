import React from 'react';
import AppCards from '../../components/ui/AppCards';
import { HashLoader } from 'react-spinners';
import { Link } from 'react-router';
import useApps from '../../hooks/useApps';

const TrendingApps = () => {
    const {apps,loading} = useApps()
    return (
        <div className='container mx-auto'>
            <div className='space-y-2 my-20'>
                <h1 className='text-2xl font-bold text-center'>
                    Trending Apps
                </h1>
                <p className='text-gray-500 text-center'>
                    Explore All Trending Apps on the Market developed by us
                </p>
            </div>
            <div className='my-20'>
                {
                    loading ? <div className='flex justify-center items-center mx-auto'>
                        <HashLoader color='#632EE3'/>
                    </div> :
                    <div className='w-8/12 md:w-10/12 mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5'>
                        {apps.slice(0,9).map(app => <AppCards key={app.id} app={app}/>)}
                    </div>
                }
            </div>
            <div className='text-center mb-10'>
                <Link to='/apps' className="btn bg-linear-to-l from-[#9F62F2] to-[#632EE3] border-none text-white">Show All</Link>
            </div>
        </div>
    );
};

export default TrendingApps;