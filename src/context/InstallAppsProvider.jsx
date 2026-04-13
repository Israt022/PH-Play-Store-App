
import React, { createContext, useState } from 'react';

export const InstallAppContext = createContext()

const InstallAppsProvider = ({children}) => {
    const [installApps,setInstallApps] = useState([])
    
    const data = {
        installApps,
        setInstallApps,
    }
    console.log(installApps);
    return (
        <InstallAppContext.Provider value={data}>
            {children}
        </InstallAppContext.Provider>
    );
};

export default InstallAppsProvider;