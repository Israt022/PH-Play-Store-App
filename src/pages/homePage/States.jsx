import React from 'react';

const States = () => {
    return (
        <div className='bg-linear-to-l from-[#9F62F2] to-[#632EE3] py-10'>
            <h1 className='text-2xl text-white text-center font-bold'>
                Trusted by Millions, Built for You
            </h1>
            <div className='w-10/12 mt-8 mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3'>
                <div className='space-y-1 text-center'>
                    <p className='text-sm text-white'>Total Downloads</p>
                    <p className='text-3xl text-white font-bold'>
                        29.6M
                    </p>
                    <p className='text-sm text-white'>
                        21% more than last month
                    </p>
                </div>
                <div className='space-y-1 text-center'>
                    <p className='text-sm text-white'>Total Reviews</p>
                    <p className='text-3xl text-white font-bold'>
                        906K
                    </p>
                    <p className='text-sm text-white'>
                        46% more than last month
                    </p>
                </div>
                <div className='space-y-1 text-center'>
                    <p className='text-sm text-white'>Active Apps</p>
                    <p className='text-3xl font-bold text-white'>
                        132+
                    </p>
                    <p className='text-sm text-white'>
                        31 more will Launch
                    </p>
                </div>
            </div>
        </div>
    );
};

export default States;