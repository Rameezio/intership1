import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Home, Search, ArrowLeft, Sparkles } from 'lucide-react';

const DarkNotFound = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.6,
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.5 }
    }
  };

  return (
    <div className="min-h-screen bg-gray-950 flex items-center justify-center px-4 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-96 h-96 bg-gradient-to-br from-blue-600/20 to-violet-600/20 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-20 right-10 w-80 h-80 bg-gradient-to-br from-violet-600/20 to-cyan-600/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }} />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-gradient-to-br from-cyan-600/20 to-blue-600/20 rounded-full blur-2xl animate-float" style={{ animationDelay: '4s' }} />
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="text-center relative z-10 max-w-2xl mx-auto"
      >
        <motion.div variants={itemVariants} className="mb-8">
          <div className="w-32 h-32 bg-gradient-to-br from-blue-600 to-violet-600 rounded-full flex items-center justify-center mx-auto mb-8 relative">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-600 to-violet-600 rounded-full blur-lg opacity-50 animate-pulse-slow"></div>
            <span className="text-6xl font-bold text-white relative z-10">404</span>
          </div>
        </motion.div>

        <motion.h1
          variants={itemVariants}
          className="text-5xl md:text-6xl font-bold text-white mb-6 font-display"
        >
          Page Not Found
        </motion.h1>

        <motion.p
          variants={itemVariants}
          className="text-xl text-gray-400 mb-12 max-w-md mx-auto"
        >
          Oops! The page you're looking for seems to have vanished into the digital void.
        </motion.p>

        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <Link
            to="/"
            className="flex items-center space-x-2 px-8 py-4 bg-gradient-to-r from-blue-600 to-violet-600 text-white rounded-xl font-medium hover:from-blue-700 hover:to-violet-700 transition-all duration-300"
          >
            <Home className="w-5 h-5" />
            <span>Go Home</span>
          </Link>
          
          <Link
            to="/courses"
            className="flex items-center space-x-2 px-8 py-4 glass-card text-white rounded-xl font-medium hover:bg-gray-800/80 transition-all duration-300"
          >
            <Search className="w-5 h-5" />
            <span>Browse Courses</span>
          </Link>
        </motion.div>

        <motion.div
          variants={itemVariants}
          className="mt-16"
        >
          <div className="flex items-center justify-center space-x-2 text-gray-500">
            <Sparkles className="w-4 h-4" />
            <span className="text-sm">Lost? Let us help you find your way</span>
            <Sparkles className="w-4 h-4" />
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default DarkNotFound;
