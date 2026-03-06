import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  BookOpen,
  Clock,
  TrendingUp,
  Award,
  Calendar,
  Play,
  BarChart3,
  Users,
  Star,
  Target,
  Activity
} from 'lucide-react';
import { courses } from '../data/courses';
import AnimatedButton from '../components/AnimatedButton';

const StudentDashboard = ({ user }) => {
  const [selectedTab, setSelectedTab] = useState('overview');
  
  // Mock enrolled courses data
  const enrolledCourses = courses.slice(0, 3);
  const completedCourses = courses.slice(3, 4);
  
  // Mock progress data
  const progressData = {
    totalCourses: 3,
    completedCourses: 1,
    totalHours: 45,
    certificates: 1,
    currentStreak: 7,
    overallProgress: 65
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.6,
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.5 },
    },
  };

  const tabs = [
    { id: 'overview', label: 'Overview', icon: BarChart3 },
    { id: 'courses', label: 'My Courses', icon: BookOpen },
    { id: 'progress', label: 'Progress', icon: TrendingUp },
    { id: 'schedule', label: 'Schedule', icon: Calendar },
  ];

  const StatCard = ({ icon: Icon, title, value, color, trend }) => (
    <motion.div variants={itemVariants} className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
      <div className="flex items-center justify-between mb-4">
        <div className={`w-12 h-12 ${color} rounded-lg flex items-center justify-center`}>
          <Icon className="w-6 h-6 text-white" />
        </div>
        {trend && (
          <span className={`text-sm font-medium ${trend > 0 ? 'text-green-600' : 'text-red-600'}`}>
            {trend > 0 ? '+' : ''}{trend}%
          </span>
        )}
      </div>
      <h3 className="text-2xl font-bold text-gray-800">{value}</h3>
      <p className="text-sm text-gray-600 mt-1">{title}</p>
    </motion.div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            Welcome back, {user?.name}! 👋
          </h1>
          <p className="text-gray-600">Track your learning progress and continue your journey</p>
        </motion.div>

        {/* Tabs */}
        <motion.div variants={containerVariants} initial="hidden" animate="visible" className="mb-8">
          <div className="flex space-x-1 bg-white rounded-lg shadow-sm p-1 border border-gray-100">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setSelectedTab(tab.id)}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-md transition-all ${
                    selectedTab === tab.id
                      ? 'bg-blue-600 text-white shadow-sm'
                      : 'text-gray-600 hover:text-gray-800 hover:bg-gray-50'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span className="font-medium">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Tab Content */}
        <motion.div variants={containerVariants} initial="hidden" animate="visible">
          {/* Overview Tab */}
          {selectedTab === 'overview' && (
            <div className="space-y-8">
              {/* Stats Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard
                  icon={BookOpen}
                  title="Enrolled Courses"
                  value={progressData.totalCourses}
                  color="bg-blue-600"
                  trend={12}
                />
                <StatCard
                  icon={Award}
                  title="Completed Courses"
                  value={progressData.completedCourses}
                  color="bg-green-600"
                  trend={25}
                />
                <StatCard
                  icon={Clock}
                  title="Learning Hours"
                  value={progressData.totalHours}
                  color="bg-purple-600"
                  trend={8}
                />
                <StatCard
                  icon={Target}
                  title="Current Streak"
                  value={`${progressData.currentStreak} days`}
                  color="bg-orange-600"
                  trend={15}
                />
              </div>

              {/* Progress Overview */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <motion.div variants={itemVariants} className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
                  <h3 className="text-xl font-bold text-gray-800 mb-6">Overall Progress</h3>
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between mb-2">
                        <span className="text-sm font-medium text-gray-700">Course Completion</span>
                        <span className="text-sm font-medium text-gray-800">{progressData.overallProgress}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-3">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${progressData.overallProgress}%` }}
                          transition={{ duration: 1, delay: 0.5 }}
                          className="bg-gradient-to-r from-blue-600 to-purple-600 h-3 rounded-full"
                        />
                      </div>
                    </div>
                    
                    <div className="pt-4 border-t border-gray-200">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <Activity className="w-5 h-5 text-green-600" />
                          <span className="text-sm text-gray-700">Learning this week</span>
                        </div>
                        <span className="text-sm font-semibold text-gray-800">12.5 hours</span>
                      </div>
                    </div>
                  </div>
                </motion.div>

                <motion.div variants={itemVariants} className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
                  <h3 className="text-xl font-bold text-gray-800 mb-6">Recent Achievements</h3>
                  <div className="space-y-4">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
                        <Award className="w-6 h-6 text-yellow-600" />
                      </div>
                      <div>
                        <p className="font-medium text-gray-800">First Course Completed</p>
                        <p className="text-sm text-gray-600">Python for Data Science</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                        <Target className="w-6 h-6 text-blue-600" />
                      </div>
                      <div>
                        <p className="font-medium text-gray-800">7-Day Streak</p>
                        <p className="text-sm text-gray-600">Keep up the great work!</p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>

              {/* Continue Learning */}
              <motion.div variants={itemVariants} className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
                <h3 className="text-xl font-bold text-gray-800 mb-6">Continue Learning</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {enrolledCourses.map((course) => (
                    <div key={course.id} className="border border-gray-200 rounded-lg p-4">
                      <div className="flex items-center space-x-3 mb-3">
                        <img
                          src={course.image}
                          alt={course.title}
                          className="w-12 h-12 rounded-lg object-cover"
                        />
                        <div className="flex-1">
                          <h4 className="font-medium text-gray-800 text-sm line-clamp-1">
                            {course.title}
                          </h4>
                          <p className="text-xs text-gray-600">{course.instructor}</p>
                        </div>
                      </div>
                      <div className="mb-3">
                        <div className="flex justify-between mb-1">
                          <span className="text-xs text-gray-600">Progress</span>
                          <span className="text-xs font-medium text-gray-800">
                            {Math.floor(Math.random() * 60) + 20}%
                          </span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div
                            className="bg-blue-600 h-2 rounded-full"
                            style={{ width: `${Math.floor(Math.random() * 60) + 20}%` }}
                          />
                        </div>
                      </div>
                      <AnimatedButton size="sm" className="w-full">
                        <Play className="w-3 h-3 mr-1" />
                        Continue
                      </AnimatedButton>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          )}

          {/* My Courses Tab */}
          {selectedTab === 'courses' && (
            <div className="space-y-8">
              <motion.div variants={itemVariants} className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xl font-bold text-gray-800">Enrolled Courses</h3>
                  <AnimatedButton variant="outline" size="sm">
                    <BookOpen className="w-4 h-4 mr-2" />
                    Browse More
                  </AnimatedButton>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {enrolledCourses.map((course) => (
                    <div key={course.id} className="border border-gray-200 rounded-lg overflow-hidden">
                      <img
                        src={course.image}
                        alt={course.title}
                        className="w-full h-32 object-cover"
                      />
                      <div className="p-4">
                        <h4 className="font-semibold text-gray-800 mb-2">{course.title}</h4>
                        <p className="text-sm text-gray-600 mb-3">{course.instructor}</p>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-600">Progress:</span>
                          <span className="text-sm font-medium text-blue-600">
                            {Math.floor(Math.random() * 60) + 20}%
                          </span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                          <div
                            className="bg-blue-600 h-2 rounded-full"
                            style={{ width: `${Math.floor(Math.random() * 60) + 20}%` }}
                          />
                        </div>
                        <AnimatedButton size="sm" className="w-full mt-4">
                          Continue Learning
                        </AnimatedButton>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>

              <motion.div variants={itemVariants} className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
                <h3 className="text-xl font-bold text-gray-800 mb-6">Completed Courses</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {completedCourses.map((course) => (
                    <div key={course.id} className="border border-gray-200 rounded-lg overflow-hidden">
                      <img
                        src={course.image}
                        alt={course.title}
                        className="w-full h-32 object-cover"
                      />
                      <div className="p-4">
                        <div className="flex items-center space-x-2 mb-2">
                          <Award className="w-4 h-4 text-green-600" />
                          <span className="text-sm font-medium text-green-600">Completed</span>
                        </div>
                        <h4 className="font-semibold text-gray-800 mb-2">{course.title}</h4>
                        <p className="text-sm text-gray-600 mb-3">{course.instructor}</p>
                        <AnimatedButton variant="success" size="sm" className="w-full">
                          <Award className="w-3 h-3 mr-1" />
                          View Certificate
                        </AnimatedButton>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          )}

          {/* Progress Tab */}
          {selectedTab === 'progress' && (
            <div className="space-y-8">
              <motion.div variants={itemVariants} className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
                <h3 className="text-xl font-bold text-gray-800 mb-6">Learning Analytics</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-4">Weekly Activity</h4>
                    <div className="space-y-3">
                      {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, index) => (
                        <div key={day} className="flex items-center space-x-3">
                          <span className="text-sm text-gray-600 w-8">{day}</span>
                          <div className="flex-1 bg-gray-200 rounded-full h-4">
                            <div
                              className="bg-gradient-to-r from-blue-600 to-purple-600 h-4 rounded-full"
                              style={{ width: `${Math.random() * 80 + 20}%` }}
                            />
                          </div>
                          <span className="text-sm text-gray-800 w-12 text-right">
                            {Math.floor(Math.random() * 3 + 1)}h
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-4">Skills Progress</h4>
                    <div className="space-y-3">
                      {['JavaScript', 'React', 'Python', 'Data Analysis', 'UI/UX'].map((skill) => (
                        <div key={skill} className="space-y-1">
                          <div className="flex justify-between">
                            <span className="text-sm text-gray-700">{skill}</span>
                            <span className="text-sm font-medium text-gray-800">
                              {Math.floor(Math.random() * 40 + 60)}%
                            </span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div
                              className="bg-gradient-to-r from-green-600 to-blue-600 h-2 rounded-full"
                              style={{ width: `${Math.random() * 40 + 60}%` }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          )}

          {/* Schedule Tab */}
          {selectedTab === 'schedule' && (
            <div className="space-y-8">
              <motion.div variants={itemVariants} className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
                <h3 className="text-xl font-bold text-gray-800 mb-6">Upcoming Classes</h3>
                <div className="space-y-4">
                  {enrolledCourses.map((course) => (
                    <div key={course.id} className="border border-gray-200 rounded-lg p-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                          <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                            <Calendar className="w-6 h-6 text-blue-600" />
                          </div>
                          <div>
                            <h4 className="font-semibold text-gray-800">{course.title}</h4>
                            <p className="text-sm text-gray-600">{course.schedule}</p>
                          </div>
                        </div>
                        <AnimatedButton variant="outline" size="sm">
                          Join Class
                        </AnimatedButton>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default StudentDashboard;
