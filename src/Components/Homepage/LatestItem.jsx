import { useQuery } from '@tanstack/react-query';
import React from 'react';
import { Link } from 'react-router-dom';
import useAxiosPublic from '../Hooks/useAxiosPublic';

const LatestItem = () => {
  const axiosPublic = useAxiosPublic();
  const { data: properties = [] } = useQuery({
    queryKey: ['properties'],
    queryFn: async () => {
      const res = await axiosPublic.get('/property');
      return res.data;
    }
  });

  const latestFour = [...properties]
    .sort((a, b) => b._id - a._id)
    .slice(0, 4);

  return (
    <div className='grid grid-cols-1 sm:grid-cols-2 gap-6 w-full max-w-5xl mx-auto px-4 py-8'>
      {latestFour.map(item =>
  <div
    key={item._id}
    className="card image-full bg-base-100 w-full h-64 sm:h-72 lg:h-80 shadow-md overflow-hidden"
  >
    <figure className="w-full h-full">
      <img
        src={item.image}
        alt={item.location}
        className="w-full h-full object-cover object-center"
      />
    </figure>

    <div className="card-body justify-between p-4 sm:p-5">
     
      <div className="flex items-start justify-between gap-2">
        <h2 className="card-title text-lg sm:text-xl line-clamp-2">{item.location}</h2>
        <span className="badge badge-outline text-xs sm:text-sm shrink-0">
          ${item.priceRange.min}-{item.priceRange.max}
        </span>
      </div>


      <div className="flex items-center justify-between gap-2">
        <span className="badge badge-outline text-xs sm:text-sm truncate max-w-[55%]">
          {item.agentName}
        </span>
        <Link to={`/details/${item._id}`} className="btn btn-secondary btn-sm sm:btn-md">
          Details
        </Link>
      </div>
    </div>
  </div>
)}
    </div>
  );
};

export default LatestItem;