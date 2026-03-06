import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Home, ArrowLeft, Search } from 'lucide-react';
import AnimatedButton from '../components/AnimatedButton';

const NotFound = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center max-w-md"
      >
        <div className="mb-8">
          <div className="w-32 h-32 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <span className="text-6xl font-bold text-white">404</span>
          </div>
          <h1 className="text-4xl font-bold text-gray-800 mb-4">Page Not Found</h1>
          <p className="text-lg text-gray-600 mb-8">
            Oops! The page you're looking for doesn't exist or has been moved.
          </p>
        </div>

        <div className="space-y-4">
          <Link to="/">
            <AnimatedButton className="w-full">
              <Home className="w-4 h-4 mr-2" />
              Go Home
            </AnimatedButton>
          </Link>
          
          <Link to="/courses">
            <AnimatedButton variant="outline" className="w-full">
              <Search className="w-4 h-4 mr-2" />
              Browse Courses
            </AnimatedButton>
          </Link>
        </div>

        <div className="mt-8 text-sm text-gray-500">
          <p>Or go back to where you came from</p>
          <button
            onClick={() => window.history.back()}
            className="mt-2 text-blue-600 hover:text-blue-700 flex items-center justify-center mx-auto"
          >
            <ArrowLeft className="w-4 h-4 mr-1" />
            Go Back
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export default NotFound;
