import React, { useEffect, useState } from 'react';
import Navbar from '../components/navbar';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import DOMPurify from 'dompurify';

export default function SingleBlog() {
    const [post, setPost] = useState({});
    const { id } = useParams();

    useEffect(() => {
        const fetchPost = async () => {
            try {
                const token = localStorage.getItem('token');  // get your saved token
                const response = await axios.get(`http://localhost:5000/api/post/${id}`, {
                    withCredentials: true
                });
                console.log(response.data);
                setPost(response.data.post);
            } catch (error) {
                console.log("Error fetching post:", error);
            }
        };

        fetchPost();
    }, [id]);



    return (
        <>
            <Navbar />
            <div className="max-w-5xl mx-auto mt-10 p-4">
                <img
                    src={post.coverPhoto}
                    alt="Cover"
                    className="w-full h-96 object-cover rounded-lg shadow-lg mb-8"
                />

                <h1 className="text-4xl font-bold mb-4">{post.title}</h1>

                <div className="flex items-center justify-between text-gray-500 mb-10">
                    <p>By {post.author?.username || "Unknown Author"}</p>

                    <p>{Date.now().toLocaleString()}</p>
                </div>

                <div
                    className="prose max-w-none text-lg leading-8"
                    dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(post.content) }}
                />
            </div>
        </>
    );
}
