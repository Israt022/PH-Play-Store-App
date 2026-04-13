import React from 'react';
import Banner from './Banner';
import States from './States';
import TrendingApps from './TrendingApps';

const HomePage = () => {
    return (
        <div>
            <Banner/>
            <States/>
            <TrendingApps/>
        </div>
    );
};

export default HomePage;