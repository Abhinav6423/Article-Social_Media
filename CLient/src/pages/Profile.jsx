import React, { useEffect, useState } from 'react';
import Navbar from '../components/navbar';
import axios, { all } from 'axios';
import { useNavigate } from 'react-router-dom';





export default function Profile() {

    const [loading, setLoading] = useState(false)
    const [allblogs, setAllblogs] = useState([]);

    const navigate = useNavigate();

    const [user, setUser] = useState(null);

    useEffect(() => {
        const fetchUser = async () => {
            try {
                const response = await axios.get('http://localhost:5000/api/auth/profile', { withCredentials: true });


                if (response.status) {
                    // console.log(response.data.User);
                    setUser(response.data.User);
                }
                else {
                    navigate('/login');
                    // setUser(null);
                }
            } catch (error) {
                console.error(error);
                // setUser(null);
                navigate('/login');
            } finally {
                setLoading(false);
            }
        }

        fetchUser();
    }, [navigate])



    if (loading) {
        return <div>Loading...</div>;
    }

    useEffect(() => {
        const posts = async () => {
            try {
                const posts = await axios.get('http://localhost:5000/api/post/allposts', { withCredentials: true });

                if (posts.status) {
                    console.log(posts.data.posts);
                    let temp = posts.data.posts.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
                    setAllblogs(temp);
                }
            } catch (error) {
                console.log(error);
            }
        }

        posts();
    }, []);

    return (
        <>
            <Navbar user={user} />
            <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100 py-12 px-4 md:px-20">

                {/* Featured Blog */}
                <div className="max-w-7xl mx-auto mb-24">
                    <div className="rounded-2xl overflow-hidden shadow-xl bg-white flex flex-col md:flex-row">
                        <img src={allblogs[0]?.coverPhoto} alt="featured" className="w-full md:w-1/2 h-[450px] object-cover" />
                        <div className="p-10 flex flex-col justify-center">
                            <h1 className="text-4xl font-extrabold text-gray-900 mb-6 leading-tight">{allblogs[0]?.title}</h1>
                            <div
                                className="text-gray-600 text-sm flex-grow"
                                dangerouslySetInnerHTML={{ __html: allblogs[0]?.content.slice(0, 700) + '...' }}
                            ></div>

                            <div className="flex justify-between items-center text-sm text-gray-500 mb-4">
                                <span>By {allblogs[0]?.author.username}</span>
                                <span>{Date.now().toPrecision(10)}</span>
                            </div>
                            <button
                                onClick={() => navigate(`/blog/${allblogs[0]?._id}`)}
                                className="w-fit bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition">
                                Read Full Blog
                            </button>
                        </div>
                    </div>
                </div>

                {/* All Blogs */}
                <div className="max-w-7xl mx-auto">
                    <div className="flex justify-between items-center mb-8">
                        <h2 className="text-3xl font-bold text-gray-800">Latest Articles</h2>
                        <button className="bg-blue-600 text-white px-5 py-2 rounded-lg font-semibold hover:bg-blue-700 transition text-sm">
                            Explore More
                        </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                        {allblogs.map(blog => (
                            <div key={blog._id} className="bg-white rounded-2xl shadow hover:shadow-lg transition p-5 flex flex-col">
                                <img src={blog.coverPhoto} alt={blog.title} className="rounded-xl h-56 object-cover mb-5" />
                                <h3 className="text-xl font-semibold text-gray-900 mb-3">{blog.title}</h3>
                                <div
                                    className="text-gray-600 text-sm flex-grow"
                                    dangerouslySetInnerHTML={{ __html: allblogs[0]?.content.slice(0, 200) + '...' }}
                                ></div>
                                <div className="flex justify-between items-center mt-4 text-sm text-gray-500">
                                    <span>{blog.author.username}</span>
                                    <span>{blog.date}</span>
                                </div>
                                <button
                                    onClick={() => navigate(`/blog/${blog._id}`)}
                                    className="mt-5 self-start text-blue-600 font-semibold hover:underline text-sm">
                                    Read More →
                                </button>
                            </div>
                        ))}
                    </div>
                </div>

            </div>
        </>
    );
}
