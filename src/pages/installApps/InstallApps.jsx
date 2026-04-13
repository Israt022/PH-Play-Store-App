import { useContext } from "react";
import { InstallAppContext } from "../../context/InstallAppsProvider";

const InstallApps = () => {
    const {installApps,setInstallApps} = useContext(InstallAppContext)
    console.log(installApps,setInstallApps);
    const handleUninstall = (app) =>{
        const filterApp = installApps.filter(iApp => iApp.id !== app.id)
        setInstallApps(filterApp)
    } 
    return (
        <div className="container mx-auto grid grid-cols-1 gap-5 mb-20 mt-5">
            {
                installApps.map(app => {
                    return(
                        <div className="flex gap-5 bg-base-300 p-10 rounded-2xl items-center">
                            <img src={app.image} alt="" className="h-[50px] w-auto"/>
                            <div>
                                <h1>{app.title}</h1>
                            </div>
                            <button onClick={()=> handleUninstall(app)} className="btn">Uninstall</button>
                        </div>
                    )
                })
            }
        </div>
    );
};

export default InstallApps;