import React, { useContext } from 'react';
import { Legend, Pie, PieChart, Tooltip } from 'recharts';
import { InstallAppContext } from '../../context/InstallAppsProvider';
import useApps from '../../hooks/useApps';

const Dashboard = () => {
    const {installApps} = useContext(InstallAppContext)
    const {apps} = useApps()
    const UninstallAppsLength = apps.length - installApps.length
    const data = [
        { name: 'Installed', value: installApps.length, fill: '#0088FE' },
        { name: 'Uninstalled', value: UninstallAppsLength, fill: '#00C49F' },
    ];
    return (
        <div className='my-10 flex justify-center items-center'>
            <PieChart style={{ width: '100%', maxWidth: '500px', maxHeight: '80vh', aspectRatio: 1 }} responsive>
                <Pie
                    data={data}
                    innerRadius="80%"
                    outerRadius="100%"
                    // Corner radius is the rounded edge of each pie slice
                    cornerRadius="50%"
                    fill="#8884d8"
                    // padding angle is the gap between each pie slice
                    paddingAngle={5}
                    dataKey="value"
                    isAnimationActive={true}
                />
                {/* <RechartsDevtools /> */}
            <Legend/>
            <Tooltip/>
            </PieChart>
        </div>
    );
};

export default Dashboard;