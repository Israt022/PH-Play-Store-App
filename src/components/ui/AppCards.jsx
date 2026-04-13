import React from 'react';
import { FaDownload, FaStar } from 'react-icons/fa';
import { Link } from 'react-router';

const AppCards = ({app}) => (
    <Link to={`/apps/${app.id}`} className="card bg-base-100  shadow-sm">
        <figure>
            <img
                src={app.image}
                alt="Shoes" />
        </figure>
        <div className="card-body">
            <h2 className="card-title">{app.title}</h2>
            <div className="card-actions  justify-between">
                <button className="btn border-none bg-[#F1F5E8] text-green-500 flex items-center"><FaDownload /> {app.downloads}</button>
                <button className="btn border-none bg-[#FFF0E1] text-orange-500 flex items-center"><FaStar/> {app.ratingAvg}</button>
            </div>
        </div>
    </Link>
);

export default AppCards;