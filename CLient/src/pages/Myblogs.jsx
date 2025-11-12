import React, { useEffect, useState } from 'react';
import Navbar from '../components/navbar';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

export default function AllPostsDashboard() {
    const [allPosts, setAllPosts] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchAllPosts = async () => {
            try {
                const response = await axios.get('http://localhost:5000/api/post/myblogs', {
                    withCredentials: true
                });
                setAllPosts(response.data.posts);
            } catch (error) {
                console.error('Error fetching posts:', error);
            }
        };

        fetchAllPosts();
    }, []);





    const handleDelete = async (postId) => {
        if (window.confirm("Are you sure you want to delete this post?")) {
            try {
                const response = await axios.delete(`http://localhost:5000/api/post/${postId}`, {
                    withCredentials: true
                });
                // Refresh the posts list after deletion
                // setAllPosts(allPosts.filter(post => post._id !== postId));
                if (response.status) {
                    setAllPosts(prevPosts => prevPosts.filter(post => post._id !== postId));
                    // navigate('/myblogs');
                }
            } catch (error) {
                console.error("Error deleting post:", error);
            }

        }
    };

    const handleUpdate = (postId) => {
        navigate(`/update/${postId}`);
    };

    return (
        <>
            <Navbar />
            <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100 py-12 px-6">
                <div className="max-w-7xl mx-auto">
                    <h1 className="text-4xl font-bold text-center mb-12 text-gray-800">📚 All Blogs</h1>

                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10">

                        {allPosts?.length === 0 ? (
                            <p className="text-center text-gray-500 col-span-full">No posts found.</p>
                        ) : (
                            allPosts?.map(blog => (
                                <div key={blog._id} className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 p-6 flex flex-col justify-between">
                                    <img
                                        src={blog.coverPhoto}
                                        alt={blog.title}
                                        className="rounded-lg h-48 object-cover mb-5"
                                    />
                                    <h2 className="text-2xl font-semibold text-gray-900 mb-2">{blog.title}</h2>

                                    <p className="text-gray-600 text-sm mb-3">
                                        By {blog.author?.username || "Unknown Author"}
                                    </p>

                                    <p className="text-gray-500 text-sm mb-4">
                                        {blog.content.length > 100 ? blog.content.slice(0, 100) + '...' : blog.content}
                                    </p>

                                    <div className="flex justify-between items-center mt-auto">
                                        <button
                                            onClick={() => navigate(`/blog/${blog._id}`)}
                                            className="bg-blue-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-blue-700 transition"
                                        >
                                            Read More →
                                        </button>
                                        <button
                                            onClick={() => handleUpdate(blog._id)}
                                            className="bg-yellow-400 text-white px-4 py-2 rounded-lg font-semibold hover:bg-yellow-500 transition ml-2"
                                        >
                                            Update
                                        </button>
                                        <button
                                            onClick={() => handleDelete(blog._id)}
                                            className="bg-red-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-red-700 transition ml-2"
                                        >
                                            Delete
                                        </button>
                                    </div>
                                </div>
                            ))
                        )}

                    </div>

                </div>
            </div>
        </>
    );
}
