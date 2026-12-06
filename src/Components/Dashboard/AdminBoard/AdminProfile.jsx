import React, { useContext } from 'react';
import { useQuery } from '@tanstack/react-query';
import { MdEmail, MdVerifiedUser, MdOutlineCalendarMonth } from 'react-icons/md';
import { FaHome } from 'react-icons/fa';
import useAxiosSecure from '../../Hooks/useAxiosSecure';
import { AuthContext } from '../../Authentication/AuthProvider';

const AdminProfile = () => {
  const { user } = useContext(AuthContext);
  const axiosSecure = useAxiosSecure();
  const api = import.meta.env.VITE_API_URL;
  const { data: properties = [] } = useQuery({
    queryKey: ['admin-properties'],
    queryFn: async () => {
      const res = await axiosSecure.get(`${api}/property`);
      return res.data;
    }
  });

  const joined = user?.metadata?.creationTime
    ? new Date(user.metadata.creationTime).toLocaleDateString('en-GB', {
        day: 'numeric', month: 'short', year: 'numeric'
      })
    : 'N/A';

  return (
    <div className="px-4 py-8 max-w-3xl mx-auto">
      <div className="card bg-base-100 shadow-lg border border-base-200 overflow-hidden">

        {/* Cover */}
        <div className="h-32 sm:h-40 bg-gradient-to-r from-green-500 to-emerald-700"></div>

        {/* Avatar + Name */}
        <div className="px-6 pb-6 -mt-14 sm:-mt-16 flex flex-col items-center text-center">
          <div className="avatar">
            <div className="w-28 sm:w-32 rounded-full ring ring-base-100 ring-offset-2 ring-offset-base-100">
              <img
                src={user?.photoURL || 'https://i.ibb.co/2kR7xqL/avatar.png'}
                alt={user?.displayName}
                className="object-cover"
              />
            </div>
          </div>

          <h2 className="mt-4 text-2xl font-bold">{user?.displayName || 'Admin'}</h2>
          <span className="badge badge-success gap-1 mt-2 text-black">
            <MdVerifiedUser /> Admin
          </span>
        </div>

        {/* Info */}
        <div className="px-6 pb-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="flex items-center gap-3 p-4 rounded-xl bg-base-200">
            <MdEmail className="text-2xl text-green-500 shrink-0" />
            <div className="min-w-0">
              <p className="text-xs text-base-content/60">Email</p>
              <p className="font-medium truncate">{user?.email}</p>
            </div>
          </div>

          <div className="flex items-center gap-3 p-4 rounded-xl bg-base-200">
            <MdOutlineCalendarMonth className="text-2xl text-green-500 shrink-0" />
            <div>
              <p className="text-xs text-base-content/60">Joined</p>
              <p className="font-medium">{joined}</p>
            </div>
          </div>

          <div className="flex items-center gap-3 p-4 rounded-xl bg-base-200 sm:col-span-2">
            <FaHome className="text-2xl text-green-500 shrink-0" />
            <div>
              <p className="text-xs text-base-content/60">Total Properties</p>
              <p className="font-medium text-xl">{properties.length}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminProfile;