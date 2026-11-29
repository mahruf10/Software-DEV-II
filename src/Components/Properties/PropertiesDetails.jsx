import React, { useContext } from 'react';
import { Link, useLoaderData } from 'react-router-dom';
import useAxiosSecure from '../Hooks/useAxiosSecure';
import toast, { Toaster } from 'react-hot-toast';
import { AuthContext } from '../Authentication/AuthProvider';
import { GoCodeReview } from "react-icons/go";
import { BsBookmarkStarFill } from "react-icons/bs";

const PropertiesDetails = () => {
    const axiosSecure = useAxiosSecure();
    const data = useLoaderData();
    const { user } = useContext(AuthContext);
    const handlewishlist = async () => {
        const wishListinfo = {
            title: data.title,
            location: data.location,
            image: data.image,
            agentName: data.agentName,
            agentImg: data.agentImg,
            priceRange: data.priceRange,
            propertyId: data._id,
            verified: data.verified,
            userEmail: user.email
        };
        const res = await axiosSecure.post('/wishlist', wishListinfo);
        if (res.data.insertedId) {
            toast.success('Your data has been added!');
        }
    };

   return (
    <div className='px-4 py-8 max-w-5xl mx-auto'>
        <Toaster />
        <div className="card lg:card-side bg-base-100 shadow-lg border border-base-200 p-4 gap-4 lg:gap-6">

            
            <figure className='relative w-full lg:w-1/2 h-72 sm:h-96 lg:h-[420px] shrink-0 overflow-hidden !rounded-xl bg-base-200'>
               
                <img
                    className='absolute inset-0 w-full h-full object-cover '
                    src={data.image}
                    alt=""
                    aria-hidden="true"
                />
              
            </figure>

          
            <div className="card-body p-2 lg:py-6 lg:pr-4 justify-center gap-4">
                <h2 className="card-title text-2xl sm:text-3xl">{data.title}</h2>

                <div className='flex items-center gap-3'>
                    <img className='w-10 h-10 rounded-full object-cover' src={data.agentImg} alt={data.agentName} />
                    <p className='font-medium'>{data.agentName}</p>
                </div>

                <p className='grow-0 text-base text-base-content/70'>{data.location}</p>

                <p className='grow-0 text-lg font-semibold text-green-500'>
                    Price: ${data.priceRange.min} - ${data.priceRange.max}
                </p>

                <div className="card-actions gap-3 mt-2 pt-5 border-t border-base-content/10">
                    <Link to={`/addReview/${data._id}`} className="btn btn-sm sm:btn-md gap-2">
                        <GoCodeReview /> Add Review
                    </Link>
                    <button onClick={handlewishlist} className="btn btn-sm sm:btn-md gap-2">
                        <BsBookmarkStarFill /> Wishlist
                    </button>
                    <Link to={`/review/${data.title}`} className="btn btn-sm sm:btn-md bg-green-500 text-black border-0">
                        Reviews
                    </Link>
                </div>
            </div>
        </div>
    </div>
);
};

export default PropertiesDetails;