
import React, { useState, useEffect, useRef } from 'react';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';
import axios from 'axios';
import { useParams } from 'react-router-dom';
import Navbar from '../components/navbar';



const UpdatePost = () => {
    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');
    const [coverPhoto, setCoverPhoto] = useState('');
    const [loading, setLoading] = useState(false);
    const editorRef = useRef();
    const {id} = useParams();

    // console.log(id);

    

    useEffect(() => {
        const editor = editorRef.current?.getEditor();
        if (!editor) return;

        const observer = new MutationObserver(() => {
            editor.root.style.height = editor.root.scrollHeight + 'px';
        });

        observer.observe(editor.root, { childList: true, subtree: true });
        return () => observer.disconnect();
    }, [content]);

    useEffect(() => {
        const fetchPost = async () => {
            try {
                const response = await axios.get(
                    `http://localhost:5000/api/post/${id}`,
                    { withCredentials: true }
                );
                // console.log(response.data);
                const data = response.data;
                const p = data.post;
                setTitle(p.title);
                setContent(p.content);
                setCoverPhoto(p.coverPhoto);
            } catch (err) {
                console.error('Error fetching post:', err);
            }
        };
        fetchPost();
    }, [id]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const response = await axios.put(`http://localhost:5000/api/post/${id}`, {
                title,
                content,
                coverPhoto,
            }, {
                withCredentials: true
            });
            if(response.status){
                alert('Post updated successfully');
                setTitle('');
                setContent('');
                setCoverPhoto('');
            }
        } catch (err) {
            console.error('Error updating post:', err);
            alert('Failed to update post');
        } finally {
            setLoading(false);
        }
    };

    const quillModules = {
        toolbar: [
            [{ 'header': [1, 2, 3, false] }],
            ['bold', 'italic', 'underline', 'strike'],
            [{ 'list': 'ordered' }, { 'list': 'bullet' }],
            ['link', 'image'],
            ['clean']
        ]
    };

    return (
        <>
            <Navbar />
            <div className="max-w-5xl mx-auto mt-10 p-4">
                <h2 className="text-3xl font-bold mb-8 text-center">Create New Blog</h2>

                <form onSubmit={handleSubmit}>

                    <input
                        type="text"
                        placeholder="Enter Blog Title"
                        className="w-full p-3 border border-gray-300 rounded mb-5 text-xl"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        required
                    />

                    <input
                        type="text"
                        placeholder="Enter Cover Photo URL"
                        className="w-full p-3 border border-gray-300 rounded mb-5 text-xl"
                        value={coverPhoto}
                        onChange={(e) => setCoverPhoto(e.target.value)}
                        required
                    />

                    <ReactQuill
                        ref={editorRef}
                        theme="snow"
                        value={content}
                        onChange={setContent}
                        modules={quillModules}
                        placeholder="Write your amazing blog here..."
                        className="mb-5"
                        style={{ minHeight: '300px', overflow: 'auto' }}
                    />

                    <button
                        type="submit"
                        className="bg-blue-600 text-white py-3 px-10 rounded text-lg font-semibold"
                        disabled={loading}
                    >
                        {loading ? 'Updating...' : 'Update Blog'}
                    </button>
                </form>
            </div>
        </>
    );
}

export default UpdatePost