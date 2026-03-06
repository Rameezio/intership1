import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Clock,
  Users,
  Star,
  BookOpen,
  DollarSign,
  Calendar,
  Award,
  Play,
  CheckCircle,
  User,
  ArrowLeft,
  Heart,
  Share2,
  Sparkles,
  Target,
  TrendingUp
} from 'lucide-react';
import AnimatedButton from '../components/AnimatedButton';
import { courses } from '../data/courses';

const DarkCourseDetails = () => {
  const { id } = useParams();
  const [isEnrolled, setIsEnrolled] = useState(false);
  const [isLiked, setIsLiked] = useState(false);
  
  const course = courses.find(c => c.id === parseInt(id));
  
  if (!course) {
    return (
      <div className="min-h-screen bg-gray-950 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-white mb-4">Course Not Found</h2>
          <p className="text-gray-400 mb-6">The course you're looking for doesn't exist.</p>
          <Link to="/courses" className="text-blue-400 hover:text-blue-300 transition-colors">
            ← Back to Courses
          </Link>
        </div>
      </div>
    );
  }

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

  const handleEnrollment = () => {
    setIsEnrolled(true);
    // In a real app, this would make an API call
  };

  return (
    <div className="min-h-screen bg-gray-950">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-96 h-96 bg-gradient-to-br from-blue-600/20 to-violet-600/20 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-20 right-10 w-80 h-80 bg-gradient-to-br from-violet-600/20 to-cyan-600/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }} />
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10"
      >
        {/* Hero Section */}
        <motion.section
          variants={itemVariants}
          className="relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-blue-900/20 via-violet-900/20 to-cyan-900/20" />
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <Link
              to="/courses"
              className="inline-flex items-center text-blue-400 hover:text-blue-300 transition-colors mb-8"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Courses
            </Link>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              <div>
                <div className="relative overflow-hidden rounded-2xl mb-6">
                  <img
                    src={course.image}
                    alt={course.title}
                    className="w-full h-64 object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="flex items-center space-x-4">
                      <span className="px-3 py-1 bg-blue-600/80 backdrop-blur-sm text-white text-xs rounded-full">
                        {course.level}
                      </span>
                      <div className="flex items-center space-x-1">
                        <Star className="w-4 h-4 text-yellow-400 fill-current" />
                        <span className="text-white text-sm">{course.rating}</span>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setIsLiked(!isLiked)}
                    className={`p-3 rounded-lg transition-colors ${
                      isLiked ? 'bg-red-600/20 text-red-400' : 'glass-card text-gray-400 hover:text-red-400'
                    }`}
                  >
                    <Heart className={`w-5 h-5 ${isLiked ? 'fill-current' : ''}`} />
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="p-3 glass-card text-gray-400 hover:text-blue-400 rounded-lg transition-colors"
                  >
                    <Share2 className="w-5 h-5" />
                  </motion.button>
                </div>
              </div>
              
              <div>
                <h1 className="text-4xl font-bold text-white mb-4 font-display">
                  {course.title}
                </h1>
                <p className="text-xl text-gray-400 mb-6">
                  {course.description}
                </p>
                
                <div className="flex items-center space-x-6 mb-8">
                  <div className="flex items-center space-x-2">
                    <User className="w-5 h-5 text-gray-400" />
                    <span className="text-gray-300">{course.instructor}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Users className="w-5 h-5 text-gray-400" />
                    <span className="text-gray-300">{course.enrolled} students</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Clock className="w-5 h-5 text-gray-400" />
                    <span className="text-gray-300">{course.duration}</span>
                  </div>
                </div>
                
                <div className="glass-card p-6 mb-6">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <p className="text-gray-400 text-sm">Course Price</p>
                      <p className="text-3xl font-bold text-white">${course.price}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-gray-400 text-sm mb-1">30-day money-back</p>
                      <p className="text-green-400 text-sm font-medium">Guarantee</p>
                    </div>
                  </div>
                  
                  {!isEnrolled ? (
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={handleEnrollment}
                      className="w-full py-3 bg-gradient-to-r from-blue-600 to-violet-600 text-white rounded-lg font-medium hover:from-blue-700 hover:to-violet-700 transition-all duration-300"
                    >
                      Enroll Now
                    </motion.button>
                  ) : (
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="w-full py-3 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-lg font-medium"
                    >
                      <CheckCircle className="w-5 h-5 inline mr-2" />
                      Enrolled
                    </motion.button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </motion.section>

        {/* Course Content */}
        <motion.section
          variants={itemVariants}
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12"
        >
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <h2 className="text-2xl font-bold text-white mb-6">What You'll Learn</h2>
              <div className="glass-card p-6 mb-8">
                <div className="space-y-4">
                  {[
                    "Build modern web applications with React",
                    "Master component-based architecture",
                    "Implement state management solutions",
                    "Create responsive and accessible UIs",
                    "Deploy applications to production",
                    "Best practices and design patterns"
                  ].map((item, index) => (
                    <div key={index} className="flex items-start space-x-3">
                      <CheckCircle className="w-5 h-5 text-green-400 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-300">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <h2 className="text-2xl font-bold text-white mb-6">Course Content</h2>
              <div className="glass-card p-6">
                <div className="space-y-3">
                  {[
                    { title: "Introduction to React", duration: "45 min", lessons: 5 },
                    { title: "Components and Props", duration: "1h 20min", lessons: 8 },
                    { title: "State and Lifecycle", duration: "2h 15min", lessons: 10 },
                    { title: "Hooks Deep Dive", duration: "3h 30min", lessons: 12 },
                    { title: "Context API", duration: "1h 45min", lessons: 7 },
                    { title: "Advanced Patterns", duration: "2h 30min", lessons: 9 }
                  ].map((module, index) => (
                    <div key={index} className="p-4 bg-gray-800/50 rounded-lg hover:bg-gray-800/70 transition-colors cursor-pointer">
                      <div className="flex items-center justify-between">
                        <div>
                          <h3 className="text-white font-medium">{module.title}</h3>
                          <p className="text-gray-400 text-sm">{module.lessons} lessons • {module.duration}</p>
                        </div>
                        <Play className="w-5 h-5 text-blue-400" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-white mb-6">Course Features</h2>
              <div className="glass-card p-6 mb-6">
                <div className="space-y-4">
                  {[
                    { icon: Award, text: "Certificate of Completion" },
                    { icon: Target, text: "Practical Projects" },
                    { icon: Users, text: "Community Support" },
                    { icon: TrendingUp, text: "Lifetime Access" },
                    { icon: Calendar, text: "Flexible Schedule" },
                    { icon: Sparkles, text: "Regular Updates" }
                  ].map((feature, index) => {
                    const Icon = feature.icon;
                    return (
                      <div key={index} className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-blue-600/20 to-violet-600/20 rounded-lg flex items-center justify-center">
                          <Icon className="w-5 h-5 text-blue-400" />
                        </div>
                        <span className="text-gray-300">{feature.text}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="glass-card p-6">
                <h3 className="text-lg font-semibold text-white mb-4">Instructor</h3>
                <div className="flex items-center space-x-4 mb-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-violet-600 rounded-full flex items-center justify-center">
                    <span className="text-white text-xl font-bold">
                      {course.instructor.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <div>
                    <h4 className="text-white font-medium">{course.instructor}</h4>
                    <p className="text-gray-400 text-sm">Senior Instructor</p>
                  </div>
                </div>
                <p className="text-gray-400 text-sm">
                  Expert in web development with over 10 years of experience in the industry.
                </p>
              </div>
            </div>
          </div>
        </motion.section>
      </motion.div>
    </div>
  );
};

export default DarkCourseDetails;
