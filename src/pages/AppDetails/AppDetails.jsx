import React, { useContext } from 'react';
import useApps from '../../hooks/useApps';
import { useParams } from 'react-router';
import { HashLoader } from 'react-spinners';
import { InstallAppContext } from '../../context/InstallAppsProvider';

const AppDetails = () => {
    const {id} = useParams()
    // console.log(id);
    const {apps,loading} = useApps()
    // console.log(apps);
    const expectedApp = apps.find(appId => String(appId.id) === id)
    // console.log(expectedApp,"Expected ID")
    const {installApps,setInstallApps} = useContext(InstallAppContext)
    console.log(installApps,setInstallApps);

    const handleInstallApp = () =>{
        setInstallApps([...installApps, expectedApp]);
    }
    console.log(installApps)
    if (loading){
        return(
            <div className='flex justify-center items-center mx-auto'>
                <HashLoader color='#632EE3'/>
            </div>
        )
    }
    return (
        <div className="card grid grid-cols-1 lg:grid-cols-2 lg:card-side bg-base-100 shadow-sm container mx-auto mt-5 w-[80%] grid grid-cols-2 my-5">
            <figure className='p-10 bg-base-300'>
                <img
                src={expectedApp?.image} 
                alt={expectedApp?.title} 
                className='h-full rounded-2xl'/>
            </figure>
            <div className="card-body">
                <h2 className="card-title">Apps :{expectedApp?.title}</h2>
                <p>Click the button to watch on Jetflix app.</p>
                <div className="card-actions justify-end">
                <button  onClick={handleInstallApp} className="btn btn-primary">Install Now</button>
                </div>
            </div>
            {/* </div> */}
        </div>
    );
};

export default AppDetails;