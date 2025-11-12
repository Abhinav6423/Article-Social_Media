import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
export default function Navbar({ user }) {


    const [usertop, setUsertop] = useState(null);

    useEffect(() => {
        if (user) {
            setUsertop(user);
            console.log(usertop)
        }
    }, [user]);

    const navigate = useNavigate();

    const initial = usertop?.username?.charAt(0)?.toUpperCase() || '';



    const handleLogout = async () => {
        // Handle logout logic here
        const confirmLogout = window.confirm('Are you sure you want to logout?');
        try {
            if (confirmLogout) {
                // Perform logout action
                const response = await axios.get('http://localhost:5000/api/auth/logout', {
                    withCredentials: true
                })

                if (response.status) {
                    navigate('/login');

                }


            }
        } catch (error) {
            console.error(error);
        }
    };

    return (
        <nav className="bg-white border-b border-gray-200 shadow-sm py-4 px-8 flex justify-between items-center">
            {/* Logo */}
            <div className="flex items-center">
                <Link to="/profile" className="text-2xl font-semibold text-gray-800 tracking-tight">
                    NewsPortal
                </Link>
            </div>

            {/* Nav Links */}
            <div className="hidden md:flex items-center space-x-8">
                <Link to="/create" className="px-5 py-2 rounded-full border border-orange-500 text-orange-500 font-medium hover:bg-orange-500 hover:text-white transition-all duration-300">Create Post</Link>
                <Link to="/myblogs" className="px-5 py-2 rounded-full border border-orange-500 text-orange-500 font-medium hover:bg-orange-500 hover:text-white transition-all duration-300">My Posts</Link>
            </div>

            {/* Right Section */}
            <div className="flex items-center space-x-4">
                {/* User Avatar */}
                <div className="w-10 h-10 flex items-center justify-center rounded-full bg-orange-500  text-white font-semibold text-lg shadow-sm">
                    <h1>{initial}</h1>
                </div>

                {/* Sleek Logout Button */}
                <button
                    onClick={handleLogout}
                    className="px-5 py-2 rounded-full border border-orange-500 text-orange-500 font-medium hover:bg-orange-500 hover:text-white transition-all duration-300">
                    Logout
                </button>
            </div>
        </nav>
    );
}
