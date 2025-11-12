import React, { useState, useEffect, useRef } from 'react';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';
import axios from 'axios';
import Navbar from '../components/navbar';

export default function CreateBlog() {
    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');
    const [coverPhoto, setCoverPhoto] = useState('');
    const [loading, setLoading] = useState(false);
    const editorRef = useRef();

    useEffect(() => {
        // Auto-resize using MutationObserver (Modern way)
        const editor = editorRef.current?.getEditor?.();
        if (!editor) return;

        const observer = new MutationObserver(() => {
            const scrollHeight = editor.root.scrollHeight;
            editor.root.style.height = scrollHeight + 'px';
        });

        observer.observe(editor.root, { childList: true, subtree: true });

        return () => observer.disconnect();
    }, [content]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            console.log('Submitting blog:', { title, content, coverPhoto });

            if (!title || !content || !coverPhoto) {
                alert('Please fill in all fields.');
                setLoading(false);
                return;
            }

            const response = await axios.post('http://localhost:5000/api/post/create', {
                title,
                content,
                coverPhoto
            }, {
                withCredentials: true
            });

            console.log('Server response:', response.data);
            alert('Blog created successfully!');
            setTitle('');
            setContent('');
            setCoverPhoto('');
        } catch (err) {
            console.error('Error:', err);
            alert('Something went wrong while creating blog.');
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
                        {loading ? 'Publishing...' : 'Publish'}
                    </button>
                </form>
            </div>
        </>
    );
}
