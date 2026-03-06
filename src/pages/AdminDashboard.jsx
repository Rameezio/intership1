import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Users,
  BookOpen,
  TrendingUp,
  DollarSign,
  Calendar,
  BarChart3,
  Plus,
  Search,
  Filter,
  Edit,
  Trash2,
  Eye,
  Video,
  FileText,
  Award,
  Activity,
  UserPlus
} from 'lucide-react';
import { courses } from '../data/courses';
import AnimatedButton from '../components/AnimatedButton';

const AdminDashboard = ({ user }) => {
  const [selectedTab, setSelectedTab] = useState('overview');
  const [searchTerm, setSearchTerm] = useState('');
  
  // Mock data
  const stats = {
    totalStudents: 1247,
    totalCourses: courses.length,
    totalRevenue: 45678,
    monthlyGrowth: 12.5,
    activeCourses: 8,
    completionRate: 78.5
  };

  const recentStudents = [
    { id: 1, name: 'John Doe', email: 'john@example.com', course: 'MERN Stack', enrolled: '2024-01-15' },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com', course: 'Python Data Science', enrolled: '2024-01-14' },
    { id: 3, name: 'Mike Johnson', email: 'mike@example.com', course: 'React Native', enrolled: '2024-01-13' },
    { id: 4, name: 'Sarah Wilson', email: 'sarah@example.com', course: 'UI/UX Design', enrolled: '2024-01-12' },
  ];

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
    { id: 'courses', label: 'Courses', icon: BookOpen },
    { id: 'students', label: 'Students', icon: Users },
    { id: 'analytics', label: 'Analytics', icon: TrendingUp },
    { id: 'videos', label: 'Videos', icon: Video },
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
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            Admin Dashboard
          </h1>
          <p className="text-gray-600">Manage your education platform efficiently</p>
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
                      ? 'bg-red-600 text-white shadow-sm'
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
                  icon={Users}
                  title="Total Students"
                  value={stats.totalStudents.toLocaleString()}
                  color="bg-blue-600"
                  trend={12.5}
                />
                <StatCard
                  icon={BookOpen}
                  title="Total Courses"
                  value={stats.totalCourses}
                  color="bg-green-600"
                  trend={8.3}
                />
                <StatCard
                  icon={DollarSign}
                  title="Total Revenue"
                  value={`$${stats.totalRevenue.toLocaleString()}`}
                  color="bg-purple-600"
                  trend={15.7}
                />
                <StatCard
                  icon={Activity}
                  title="Completion Rate"
                  value={`${stats.completionRate}%`}
                  color="bg-orange-600"
                  trend={5.2}
                />
              </div>

              {/* Recent Activity */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <motion.div variants={itemVariants} className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
                  <h3 className="text-xl font-bold text-gray-800 mb-6">Recent Enrollments</h3>
                  <div className="space-y-4">
                    {recentStudents.map((student) => (
                      <div key={student.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <div className="flex items-center space-x-3">
                          <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                            <User className="w-5 h-5 text-blue-600" />
                          </div>
                          <div>
                            <p className="font-medium text-gray-800">{student.name}</p>
                            <p className="text-sm text-gray-600">{student.course}</p>
                          </div>
                        </div>
                        <span className="text-sm text-gray-500">{student.enrolled}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>

                <motion.div variants={itemVariants} className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
                  <h3 className="text-xl font-bold text-gray-800 mb-6">Quick Actions</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <AnimatedButton variant="outline" className="h-20 flex-col">
                      <Plus className="w-6 h-6 mb-2" />
                      <span className="text-sm">Add Course</span>
                    </AnimatedButton>
                    <AnimatedButton variant="outline" className="h-20 flex-col">
                      <UserPlus className="w-6 h-6 mb-2" />
                      <span className="text-sm">Add Student</span>
                    </AnimatedButton>
                    <AnimatedButton variant="outline" className="h-20 flex-col">
                      <Video className="w-6 h-6 mb-2" />
                      <span className="text-sm">Upload Video</span>
                    </AnimatedButton>
                    <AnimatedButton variant="outline" className="h-20 flex-col">
                      <FileText className="w-6 h-6 mb-2" />
                      <span className="text-sm">View Reports</span>
                    </AnimatedButton>
                  </div>
                </motion.div>
              </div>
            </div>
          )}

          {/* Courses Tab */}
          {selectedTab === 'courses' && (
            <div className="space-y-8">
              <motion.div variants={itemVariants} className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xl font-bold text-gray-800">Manage Courses</h3>
                  <div className="flex space-x-3">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                      <input
                        type="text"
                        placeholder="Search courses..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
                      />
                    </div>
                    <AnimatedButton>
                      <Plus className="w-4 h-4 mr-2" />
                      Add Course
                    </AnimatedButton>
                  </div>
                </div>
                
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-gray-200">
                        <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Course</th>
                        <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Instructor</th>
                        <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Students</th>
                        <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Price</th>
                        <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Status</th>
                        <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {courses.map((course) => (
                        <tr key={course.id} className="border-b border-gray-100 hover:bg-gray-50">
                          <td className="py-3 px-4">
                            <div className="flex items-center space-x-3">
                              <img
                                src={course.image}
                                alt={course.title}
                                className="w-10 h-10 rounded-lg object-cover"
                              />
                              <div>
                                <p className="font-medium text-gray-800">{course.title}</p>
                                <p className="text-sm text-gray-600">{course.category}</p>
                              </div>
                            </div>
                          </td>
                          <td className="py-3 px-4 text-sm text-gray-700">{course.instructor}</td>
                          <td className="py-3 px-4 text-sm text-gray-700">{course.enrolled}</td>
                          <td className="py-3 px-4 text-sm font-medium text-gray-800">${course.price}</td>
                          <td className="py-3 px-4">
                            <span className="px-2 py-1 bg-green-100 text-green-700 text-xs font-medium rounded-full">
                              Active
                            </span>
                          </td>
                          <td className="py-3 px-4">
                            <div className="flex space-x-2">
                              <AnimatedButton variant="ghost" size="sm">
                                <Eye className="w-4 h-4" />
                              </AnimatedButton>
                              <AnimatedButton variant="ghost" size="sm">
                                <Edit className="w-4 h-4" />
                              </AnimatedButton>
                              <AnimatedButton variant="ghost" size="sm">
                                <Trash2 className="w-4 h-4" />
                              </AnimatedButton>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </motion.div>
            </div>
          )}

          {/* Students Tab */}
          {selectedTab === 'students' && (
            <div className="space-y-8">
              <motion.div variants={itemVariants} className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xl font-bold text-gray-800">Manage Students</h3>
                  <AnimatedButton>
                    <UserPlus className="w-4 h-4 mr-2" />
                    Add Student
                  </AnimatedButton>
                </div>
                
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-gray-200">
                        <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Student</th>
                        <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Email</th>
                        <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Courses</th>
                        <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Progress</th>
                        <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Joined</th>
                        <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {recentStudents.map((student) => (
                        <tr key={student.id} className="border-b border-gray-100 hover:bg-gray-50">
                          <td className="py-3 px-4">
                            <div className="flex items-center space-x-3">
                              <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                                <User className="w-5 h-5 text-blue-600" />
                              </div>
                              <p className="font-medium text-gray-800">{student.name}</p>
                            </div>
                          </td>
                          <td className="py-3 px-4 text-sm text-gray-700">{student.email}</td>
                          <td className="py-3 px-4 text-sm text-gray-700">{student.course}</td>
                          <td className="py-3 px-4">
                            <div className="flex items-center space-x-2">
                              <div className="w-20 bg-gray-200 rounded-full h-2">
                                <div
                                  className="bg-blue-600 h-2 rounded-full"
                                  style={{ width: `${Math.random() * 60 + 20}%` }}
                                />
                              </div>
                              <span className="text-sm text-gray-600">
                                {Math.floor(Math.random() * 60 + 20)}%
                              </span>
                            </div>
                          </td>
                          <td className="py-3 px-4 text-sm text-gray-700">{student.enrolled}</td>
                          <td className="py-3 px-4">
                            <div className="flex space-x-2">
                              <AnimatedButton variant="ghost" size="sm">
                                <Eye className="w-4 h-4" />
                              </AnimatedButton>
                              <AnimatedButton variant="ghost" size="sm">
                                <Edit className="w-4 h-4" />
                              </AnimatedButton>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </motion.div>
            </div>
          )}

          {/* Analytics Tab */}
          {selectedTab === 'analytics' && (
            <div className="space-y-8">
              <motion.div variants={itemVariants} className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
                <h3 className="text-xl font-bold text-gray-800 mb-6">Revenue Analytics</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-4">Monthly Revenue</h4>
                    <div className="space-y-3">
                      {['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'].map((month, index) => (
                        <div key={month} className="flex items-center space-x-3">
                          <span className="text-sm text-gray-600 w-8">{month}</span>
                          <div className="flex-1 bg-gray-200 rounded-full h-4">
                            <div
                              className="bg-gradient-to-r from-green-600 to-blue-600 h-4 rounded-full"
                              style={{ width: `${Math.random() * 60 + 40}%` }}
                            />
                          </div>
                          <span className="text-sm text-gray-800 w-16 text-right">
                            ${(Math.random() * 10000 + 5000).toFixed(0)}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-4">Course Performance</h4>
                    <div className="space-y-3">
                      {courses.slice(0, 5).map((course) => (
                        <div key={course.id} className="space-y-1">
                          <div className="flex justify-between">
                            <span className="text-sm text-gray-700 truncate max-w-[150px]">{course.title}</span>
                            <span className="text-sm font-medium text-gray-800">
                              {course.enrolled} students
                            </span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div
                              className="bg-gradient-to-r from-purple-600 to-pink-600 h-2 rounded-full"
                              style={{ width: `${(course.enrolled / 300) * 100}%` }}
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

          {/* Videos Tab */}
          {selectedTab === 'videos' && (
            <div className="space-y-8">
              <motion.div variants={itemVariants} className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xl font-bold text-gray-800">Video Management</h3>
                  <AnimatedButton>
                    <Video className="w-4 h-4 mr-2" />
                    Upload Video
                  </AnimatedButton>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {courses.slice(0, 3).map((course) => (
                    <div key={course.id} className="border border-gray-200 rounded-lg p-4">
                      <div className="aspect-video bg-gray-100 rounded-lg mb-4 flex items-center justify-center">
                        <Video className="w-12 h-12 text-gray-400" />
                      </div>
                      <h4 className="font-semibold text-gray-800 mb-2">{course.title}</h4>
                      <p className="text-sm text-gray-600 mb-3">12 videos • 8.5 hours</p>
                      <div className="flex space-x-2">
                        <AnimatedButton variant="outline" size="sm" className="flex-1">
                          <Edit className="w-3 h-3 mr-1" />
                          Edit
                        </AnimatedButton>
                        <AnimatedButton variant="outline" size="sm" className="flex-1">
                          <Eye className="w-3 h-3 mr-1" />
                          Preview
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

export default AdminDashboard;
