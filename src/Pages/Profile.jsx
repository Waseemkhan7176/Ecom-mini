
import React from 'react'
import { FaUser, FaEnvelope, FaPhone, FaMapMarkerAlt, FaEdit, FaBox, FaHeart, FaSignOutAlt, FaCog } from 'react-icons/fa'

const Profile = () => {

  const user = {
    name: "Waseem Khan",
    email: "waseem@gmail.com",
    phone: "+91 9876543210",
    address: "Lucknow, Uttar Pradesh, India"
  }

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4 sm:px-8">

      <div className="max-w-5xl mx-auto">

        {/* Heading */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800">
            My Profile
          </h1>
          <p className="text-gray-500 mt-2">
            Manage your account information and preferences.
          </p>
        </div>

        {/* Profile Card */}
        <div className="bg-white rounded-2xl shadow-sm overflow-hidden">

          {/* Cover */}
          <div className="h-36 sm:h-48 bg-linear-to-r from-purple-600 to-blue-500"></div>

          <div className="px-5 sm:px-10 pb-8">

            {/* User Image */}
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between -mt-14 gap-4">

              <div className="flex items-end gap-4">
                <img
                  src="https://i.pravatar.cc/150?img=12"
                  alt="Profile"
                  className="w-28 h-28 rounded-full border-4 border-white object-cover shadow-md"
                />

                <div className="pb-2">
                  <h2 className="text-xl sm:text-2xl font-bold text-gray-800">
                    {user.name}
                  </h2>
                  <p className="text-sm text-gray-500">
                    Customer Account
                  </p>
                </div>
              </div>

              <button className="flex items-center justify-center gap-2 bg-purple-600 hover:bg-purple-700 text-white px-5 py-2.5 rounded-lg transition">
                <FaEdit />
                Edit Profile
              </button>

            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mt-10">

              <div className="bg-purple-50 p-5 rounded-xl text-center">
                <FaBox className="mx-auto text-purple-600 text-2xl mb-2" />
                <h3 className="text-2xl font-bold">12</h3>
                <p className="text-sm text-gray-500">Total Orders</p>
              </div>

              <div className="bg-pink-50 p-5 rounded-xl text-center">
                <FaHeart className="mx-auto text-pink-600 text-2xl mb-2" />
                <h3 className="text-2xl font-bold">8</h3>
                <p className="text-sm text-gray-500">Wishlist</p>
              </div>

              <div className="bg-blue-50 p-5 rounded-xl text-center col-span-2 sm:col-span-1">
                <FaUser className="mx-auto text-blue-600 text-2xl mb-2" />
                <h3 className="text-2xl font-bold">Active</h3>
                <p className="text-sm text-gray-500">Account Status</p>
              </div>

            </div>

            {/* Personal Information */}
            <div className="mt-10">

              <h3 className="text-xl font-bold text-gray-800 mb-6">
                Personal Information
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">

                <div className="flex items-start gap-4">
                  <div className="bg-purple-100 p-3 rounded-lg text-purple-600">
                    <FaUser />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Full Name</p>
                    <p className="font-semibold text-gray-800">{user.name}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-purple-100 p-3 rounded-lg text-purple-600">
                    <FaEnvelope />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Email Address</p>
                    <p className="font-semibold text-gray-800 break-all">{user.email}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-purple-100 p-3 rounded-lg text-purple-600">
                    <FaPhone />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Phone Number</p>
                    <p className="font-semibold text-gray-800">{user.phone}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-purple-100 p-3 rounded-lg text-purple-600">
                    <FaMapMarkerAlt />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Address</p>
                    <p className="font-semibold text-gray-800">{user.address}</p>
                  </div>
                </div>

              </div>
            </div>

            {/* Account Settings */}
            <div className="mt-10 border-t pt-8">

              <h3 className="text-xl font-bold text-gray-800 mb-5">
                Account Settings
              </h3>

              <div className="flex flex-col sm:flex-row gap-3">

                <button className="flex items-center justify-center gap-2 border border-gray-200 px-5 py-3 rounded-lg hover:bg-gray-50 transition">
                  <FaCog />
                  Settings
                </button>

                <button className="flex items-center justify-center gap-2 bg-red-500 text-white px-5 py-3 rounded-lg hover:bg-red-600 transition">
                  <FaSignOutAlt />
                  Logout
                </button>

              </div>

            </div>

          </div>
        </div>

      </div>
    </div>
  )
}

export default Profile

