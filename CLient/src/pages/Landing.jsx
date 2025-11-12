import { Link } from 'react-router-dom';

const BlogIntroPage = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="bg-white shadow-sm">
        <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-xl font-bold text-gray-800">NewsPortal</h1>
          <div className="flex space-x-4">
            <Link to="/login" className="px-4 py-2 text-blue-600 hover:text-blue-800 font-medium">
              Login
            </Link>
            <Link 
              to="/signup" 
              className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 font-medium"
            >
              Sign Up
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="max-w-6xl mx-auto px-4 py-16">
        <div className="text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Welcome to NewsPortal
          </h1>
          <p className="text-xl text-gray-600 mb-10 max-w-3xl mx-auto">
            Discover, read, and share the latest articles on technology, science, and more. 
            Join our community of readers and writers today.
          </p>
          <div className="flex justify-center space-x-4">
            <Link 
              to="/signup" 
              className="px-6 py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700 font-medium text-lg"
            >
              Get Started
            </Link>
            <Link 
              to="/login" 
              className="px-6 py-3 border border-blue-600 text-blue-600 rounded-md hover:bg-blue-50 font-medium text-lg"
            >
              Login
            </Link>
          </div>
        </div>
      </div>

      {/* Featured Post Preview (matches your image theme) */}
      <div className="max-w-4xl mx-auto px-4 py-8 mb-16">
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <div className="p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-2">Mastering React: Best Practices for 2025</h2>
            <p className="text-gray-600 mb-4">
              React continues to evolve. In this post, we explore cutting-edge techniques, patterns, and best practices to write scalable, maintainable React code.
            </p>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">By John Doe</p>
                <p className="text-sm text-gray-500">June 10, 2025</p>
              </div>
              <button className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 font-medium">
                Read Full Blog
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Call to Action */}
      <div className="bg-blue-50 py-12">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Ready to join our community?</h2>
          <p className="text-gray-600 mb-6">
            Sign up now to create your own posts, save favorites, and interact with other readers.
          </p>
          <Link 
            to="/signup" 
            className="px-6 py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700 font-medium text-lg"
          >
            Sign Up Today
          </Link>
        </div>
      </div>
    </div>
  );
};

export default BlogIntroPage;