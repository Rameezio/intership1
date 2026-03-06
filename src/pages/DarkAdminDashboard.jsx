import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Users,
  BookOpen,
  TrendingUp,
  DollarSign,
  Calendar,
  BarChart3,
  Settings,
  LogOut,
  Crown,
  Eye,
  Edit,
  Trash2,
  Plus,
  Search,
  Filter,
  Download,
  Mail,
  Award,
  Clock,
  Activity,
  Target,
  Zap,
  Shield,
  Globe,
  Upload,
  Video,
  FileText,
  Image,
  Music,
  Play,
  Pause,
  Check,
  X,
  AlertCircle,
  Save,
  Menu
} from 'lucide-react';
import Card3D from '../components/Card3D';

const DarkAdminDashboard = ({ user, onSidebarToggle }) => {
  const [activeTab, setActiveTab] = useState('overview');
  const [searchTerm, setSearchTerm] = useState('');
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [uploadType, setUploadType] = useState('video');
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isUploading, setIsUploading] = useState(false);
  const [notification, setNotification] = useState({ show: false, message: '', type: 'success' });

  // Content management state
  const [courses, setCourses] = useState([
    { id: 1, title: "React Complete Guide", instructor: "Sarah Johnson", students: 1234, revenue: "$24,680", rating: 4.8, videos: 45, duration: "12h 30m", status: "published" },
    { id: 2, title: "Advanced JavaScript", instructor: "Mike Chen", students: 892, revenue: "$17,840", rating: 4.9, videos: 38, duration: "10h 15m", status: "published" },
    { id: 3, title: "Python Masterclass", instructor: "Emily Davis", students: 2156, revenue: "$43,120", rating: 4.7, videos: 52, duration: "15h 45m", status: "draft" },
    { id: 4, title: "UI/UX Design Fundamentals", instructor: "Alex Turner", students: 743, revenue: "$14,860", rating: 4.6, videos: 28, duration: "8h 20m", status: "published" }
  ]);

  const [videos, setVideos] = useState([
    { id: 1, title: "Introduction to React", course: "React Complete Guide", duration: "15:30", size: "245 MB", uploadedAt: "2024-01-15", status: "processed" },
    { id: 2, title: "Components Deep Dive", course: "React Complete Guide", duration: "22:45", size: "380 MB", uploadedAt: "2024-01-14", status: "processing" },
    { id: 3, title: "JavaScript Basics", course: "Advanced JavaScript", duration: "18:20", size: "290 MB", uploadedAt: "2024-01-13", status: "processed" },
    { id: 4, title: "Python Setup", course: "Python Masterclass", duration: "12:15", size: "195 MB", uploadedAt: "2024-01-12", status: "processed" }
  ]);

  const [documents, setDocuments] = useState([
    { id: 1, title: "React Cheatsheet", course: "React Complete Guide", type: "PDF", size: "2.4 MB", uploadedAt: "2024-01-15", downloads: 156 },
    { id: 2, title: "JavaScript Reference", course: "Advanced JavaScript", type: "PDF", size: "3.8 MB", uploadedAt: "2024-01-14", downloads: 89 },
    { id: 3, title: "Python Exercises", course: "Python Masterclass", type: "DOCX", size: "1.2 MB", uploadedAt: "2024-01-13", downloads: 234 },
    { id: 4, title: "Design Principles", course: "UI/UX Design Fundamentals", type: "PDF", size: "8.5 MB", uploadedAt: "2024-01-12", downloads: 178 }
  ]);

  const showNotification = (message, type = 'success') => {
    setNotification({ show: true, message, type });
    setTimeout(() => setNotification({ show: false, message: '', type: 'success' }), 3000);
  };

  const handleUpload = () => {
    setIsUploading(true);
    setUploadProgress(0);

    // Simulate upload progress
    const interval = setInterval(() => {
      setUploadProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsUploading(false);
          setShowUploadModal(false);
          showNotification(`${uploadType} uploaded successfully!`, 'success');
          return 100;
        }
        return prev + 10;
      });
    }, 200);
  };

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

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: { opacity: 1, scale: 1 },
    hover: {
      scale: 1.02
    }
  };

  // Mock data
  const stats = [
    { label: "Total Students", value: "12,543", icon: Users, color: "blue", change: "+12%" },
    { label: "Total Courses", value: "1,247", icon: BookOpen, color: "violet", change: "+8%" },
    { label: "Revenue", value: "$458,290", icon: DollarSign, color: "green", change: "+23%" },
    { label: "Completion Rate", value: "87.3%", icon: Target, color: "cyan", change: "+5%" }
  ];

  const recentStudents = [
    { id: 1, name: "John Doe", email: "john@example.com", course: "React Basics", enrolled: "2024-01-15", status: "active" },
    { id: 2, name: "Jane Smith", email: "jane@example.com", course: "Advanced JavaScript", enrolled: "2024-01-14", status: "active" },
    { id: 3, name: "Mike Johnson", email: "mike@example.com", course: "Python for Beginners", enrolled: "2024-01-13", status: "completed" },
    { id: 4, name: "Sarah Williams", email: "sarah@example.com", course: "UI/UX Design", enrolled: "2024-01-12", status: "active" }
  ];

  const courseManagementData = [
    { id: 1, title: "React Complete Guide", instructor: "Sarah Johnson", students: 1234, revenue: "$24,680", rating: 4.8 },
    { id: 2, title: "Advanced JavaScript", instructor: "Mike Chen", students: 892, revenue: "$17,840", rating: 4.9 },
    { id: 3, title: "Python Masterclass", instructor: "Emily Davis", students: 2156, revenue: "$43,120", rating: 4.7 },
    { id: 4, title: "UI/UX Design Fundamentals", instructor: "Alex Turner", students: 743, revenue: "$14,860", rating: 4.6 }
  ];

  const renderOverview = () => (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-8"
    >
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={index}
              variants={cardVariants}
              whileHover="hover"
            >
              <Card3D
                title={stat.label}
                content={`Current value: ${stat.value}`}
                badgeIcon={<Icon className="w-6 h-6" />}
                icon={<Icon className="w-8 h-8 text-white" />}
                className={index % 4 === 0 ? '' : index % 4 === 1 ? 'violet' : index % 4 === 2 ? 'cyan' : ''}
              >
                <div className="mt-4">
                  <div className="text-2xl font-bold text-white mb-2">{stat.value}</div>
                  <div className={`text-sm font-medium ${stat.change.includes('+') ? 'text-green-400' : 'text-red-400'}`}>
                    {stat.change}
                  </div>
                </div>
              </Card3D>
            </motion.div>
          );
        })}
      </div>

      {/* Recent Activity & Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <motion.div variants={itemVariants} className="glass-card p-6">
          <h3 className="text-xl font-semibold text-white mb-6 flex items-center">
            <Activity className="w-5 h-5 mr-2 text-violet-400" />
            Recent Student Activity
          </h3>
          <div className="space-y-4">
            {recentStudents.slice(0, 4).map((student) => (
              <div key={student.id} className="flex items-center justify-between p-3 rounded-lg bg-gray-800/50 hover:bg-gray-800/70 transition-colors">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-blue-600/20 to-violet-600/20 rounded-full flex items-center justify-center">
                    <span className="text-white text-sm font-medium">
                      {student.name.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <div>
                    <p className="text-white text-sm font-medium">{student.name}</p>
                    <p className="text-gray-400 text-xs">{student.course}</p>
                  </div>
                </div>
                <div className="text-right">
                  <span className={`inline-block px-2 py-1 text-xs rounded-full ${student.status === 'active'
                      ? 'bg-green-500/20 text-green-400'
                      : 'bg-blue-500/20 text-blue-400'
                    }`}>
                    {student.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div variants={itemVariants} className="glass-card p-6">
          <h3 className="text-xl font-semibold text-white mb-6 flex items-center">
            <Zap className="w-5 h-5 mr-2 text-yellow-400" />
            Quick Actions
          </h3>
          <div className="grid grid-cols-2 gap-4">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="p-4 bg-gradient-to-br from-blue-600/20 to-blue-600/10 rounded-xl text-left hover:from-blue-600/30 hover:to-blue-600/20 transition-all duration-300"
            >
              <Plus className="w-6 h-6 text-blue-400 mb-2" />
              <p className="text-white font-medium">Add Course</p>
              <p className="text-gray-400 text-xs">Create new course</p>
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="p-4 bg-gradient-to-br from-violet-600/20 to-violet-600/10 rounded-xl text-left hover:from-violet-600/30 hover:to-violet-600/20 transition-all duration-300"
            >
              <Users className="w-6 h-6 text-violet-400 mb-2" />
              <p className="text-white font-medium">View Students</p>
              <p className="text-gray-400 text-xs">Manage users</p>
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="p-4 bg-gradient-to-br from-green-600/20 to-green-600/10 rounded-xl text-left hover:from-green-600/30 hover:to-green-600/20 transition-all duration-300"
            >
              <DollarSign className="w-6 h-6 text-green-400 mb-2" />
              <p className="text-white font-medium">Revenue</p>
              <p className="text-gray-400 text-xs">View analytics</p>
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="p-4 bg-gradient-to-br from-cyan-600/20 to-cyan-600/10 rounded-xl text-left hover:from-cyan-600/30 hover:to-cyan-600/20 transition-all duration-300"
            >
              <Settings className="w-6 h-6 text-cyan-400 mb-2" />
              <p className="text-white font-medium">Settings</p>
              <p className="text-gray-400 text-xs">Platform config</p>
            </motion.button>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );

  const renderStudents = () => (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-6"
    >
      <motion.div variants={itemVariants} className="glass-card p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-semibold text-white flex items-center">
            <Users className="w-5 h-5 mr-2 text-blue-400" />
            Student Management
          </h3>
          <div className="flex items-center space-x-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search students..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 bg-gray-900/80 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 transition-all duration-300"
              />
            </div>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="px-4 py-2 bg-gradient-to-r from-blue-600 to-violet-600 text-white rounded-lg font-medium flex items-center space-x-2"
            >
              <Plus className="w-4 h-4" />
              <span>Add Student</span>
            </motion.button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-700">
                <th className="text-left py-3 px-4 text-gray-400 font-medium">Student</th>
                <th className="text-left py-3 px-4 text-gray-400 font-medium">Email</th>
                <th className="text-left py-3 px-4 text-gray-400 font-medium">Course</th>
                <th className="text-left py-3 px-4 text-gray-400 font-medium">Enrolled</th>
                <th className="text-left py-3 px-4 text-gray-400 font-medium">Status</th>
                <th className="text-left py-3 px-4 text-gray-400 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {recentStudents.map((student) => (
                <tr key={student.id} className="border-b border-gray-800 hover:bg-gray-800/50 transition-colors">
                  <td className="py-3 px-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-gradient-to-br from-blue-600/20 to-violet-600/20 rounded-full flex items-center justify-center">
                        <span className="text-white text-xs font-medium">
                          {student.name.split(' ').map(n => n[0]).join('')}
                        </span>
                      </div>
                      <span className="text-white">{student.name}</span>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-gray-400">{student.email}</td>
                  <td className="py-3 px-4 text-gray-300">{student.course}</td>
                  <td className="py-3 px-4 text-gray-400">{student.enrolled}</td>
                  <td className="py-3 px-4">
                    <span className={`inline-block px-2 py-1 text-xs rounded-full ${student.status === 'active'
                        ? 'bg-green-500/20 text-green-400'
                        : 'bg-blue-500/20 text-blue-400'
                      }`}>
                      {student.status}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center space-x-2">
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className="p-1 text-blue-400 hover:text-blue-300 transition-colors"
                      >
                        <Eye className="w-4 h-4" />
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className="p-1 text-violet-400 hover:text-violet-300 transition-colors"
                      >
                        <Edit className="w-4 h-4" />
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className="p-1 text-red-400 hover:text-red-300 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </motion.button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </motion.div>
  );

  const renderCourses = () => (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-6"
    >
      <motion.div variants={itemVariants} className="glass-card p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-semibold text-white flex items-center">
            <BookOpen className="w-5 h-5 mr-2 text-violet-400" />
            Course Management
          </h3>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="px-4 py-2 bg-gradient-to-r from-violet-600 to-purple-600 text-white rounded-lg font-medium flex items-center space-x-2"
          >
            <Plus className="w-4 h-4" />
            <span>Add Course</span>
          </motion.button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {courses.map((course, index) => (
            <motion.div
              key={course.id}
              variants={cardVariants}
              whileHover="hover"
            >
              <Card3D
                title={course.title}
                content={`by ${course.instructor} • ${course.students} students • ${course.videos} videos`}
                badgeIcon={<Video className="w-6 h-6" />}
                icon={<BookOpen className="w-8 h-8 text-white" />}
                className={index % 2 === 0 ? 'violet' : 'cyan'}
              >
                <div className="mt-4 space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <div>
                      <p className="text-gray-400">Students</p>
                      <p className="text-white font-medium">{course.students}</p>
                    </div>
                    <div>
                      <p className="text-gray-400">Revenue</p>
                      <p className="text-green-400 font-medium">{course.revenue}</p>
                    </div>
                    <div>
                      <p className="text-gray-400">Rating</p>
                      <p className="text-yellow-400 font-medium">{course.rating}</p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className={`inline-block px-2 py-1 text-xs rounded-full ${course.status === 'published'
                        ? 'bg-green-500/20 text-green-400'
                        : 'bg-yellow-500/20 text-yellow-400'
                      }`}>
                      {course.status}
                    </span>
                    <div className="flex items-center space-x-2">
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => { setUploadType('video'); setShowUploadModal(true); }}
                        className="p-2 bg-blue-600/20 text-blue-400 rounded-lg hover:bg-blue-600/30 transition-colors"
                        title="Upload Video"
                      >
                        <Video className="w-4 h-4" />
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => { setUploadType('document'); setShowUploadModal(true); }}
                        className="p-2 bg-violet-600/20 text-violet-400 rounded-lg hover:bg-violet-600/30 transition-colors"
                        title="Upload Document"
                      >
                        <FileText className="w-4 h-4" />
                      </motion.button>
                    </div>
                  </div>

                  <div className="flex items-center space-x-2">
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="flex-1 px-3 py-2 bg-blue-600/20 text-blue-400 rounded-lg text-sm font-medium hover:bg-blue-600/30 transition-colors"
                    >
                      <Eye className="w-4 h-4 inline mr-1" />
                      View
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="flex-1 px-3 py-2 bg-violet-600/20 text-violet-400 rounded-lg text-sm font-medium hover:bg-violet-600/30 transition-colors"
                    >
                      <Edit className="w-4 h-4 inline mr-1" />
                      Edit
                    </motion.button>
                  </div>
                </div>
              </Card3D>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );

  const renderAnalytics = () => (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-6"
    >
      <motion.div variants={itemVariants} className="glass-card p-6">
        <h3 className="text-xl font-semibold text-white mb-6 flex items-center">
          <BarChart3 className="w-5 h-5 mr-2 text-cyan-400" />
          Revenue Analytics
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="text-center p-4 bg-gray-800/50 rounded-lg">
            <p className="text-gray-400 text-sm mb-2">This Month</p>
            <p className="text-2xl font-bold text-green-400">$45,829</p>
            <p className="text-green-400 text-sm mt-1">+23% from last month</p>
          </div>
          <div className="text-center p-4 bg-gray-800/50 rounded-lg">
            <p className="text-gray-400 text-sm mb-2">This Year</p>
            <p className="text-2xl font-bold text-blue-400">$458,290</p>
            <p className="text-green-400 text-sm mt-1">+67% from last year</p>
          </div>
          <div className="text-center p-4 bg-gray-800/50 rounded-lg">
            <p className="text-gray-400 text-sm mb-2">Projected</p>
            <p className="text-2xl font-bold text-violet-400">$625,000</p>
            <p className="text-gray-400 text-sm mt-1">End of year estimate</p>
          </div>
        </div>

        <div className="h-64 bg-gray-800/50 rounded-lg flex items-center justify-center">
          <p className="text-gray-400">Revenue chart would be displayed here</p>
        </div>
      </motion.div>
    </motion.div>
  );

  const renderSettings = () => (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-6"
    >
      <motion.div variants={itemVariants} className="glass-card p-6">
        <h3 className="text-xl font-semibold text-white mb-6 flex items-center">
          <Settings className="w-5 h-5 mr-2 text-cyan-400" />
          Platform Settings
        </h3>
        <div className="space-y-6">
          <div>
            <h4 className="text-lg font-medium text-white mb-4">General Settings</h4>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-gray-800/50 rounded-lg">
                <div>
                  <p className="text-white font-medium">Maintenance Mode</p>
                  <p className="text-gray-400 text-sm">Temporarily disable the platform</p>
                </div>
                <button className="w-12 h-6 bg-gray-600 rounded-full relative transition-colors">
                  <div className="w-5 h-5 bg-white rounded-full absolute top-0.5 left-0.5 transition-transform"></div>
                </button>
              </div>
              <div className="flex items-center justify-between p-4 bg-gray-800/50 rounded-lg">
                <div>
                  <p className="text-white font-medium">Email Notifications</p>
                  <p className="text-gray-400 text-sm">Send email updates to students</p>
                </div>
                <button className="w-12 h-6 bg-blue-600 rounded-full relative transition-colors">
                  <div className="w-5 h-5 bg-white rounded-full absolute top-0.5 right-0.5 transition-transform"></div>
                </button>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );

  const renderVideos = () => (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-6"
    >
      <motion.div variants={itemVariants} className="glass-card p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-semibold text-white flex items-center">
            <Video className="w-5 h-5 mr-2 text-blue-400" />
            Video Management
          </h3>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => { setUploadType('video'); setShowUploadModal(true); }}
            className="px-4 py-2 bg-gradient-to-r from-blue-600 to-violet-600 text-white rounded-lg font-medium flex items-center space-x-2"
          >
            <Upload className="w-4 h-4" />
            <span>Upload Video</span>
          </motion.button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-700">
                <th className="text-left py-3 px-4 text-gray-400 font-medium">Title</th>
                <th className="text-left py-3 px-4 text-gray-400 font-medium">Course</th>
                <th className="text-left py-3 px-4 text-gray-400 font-medium">Duration</th>
                <th className="text-left py-3 px-4 text-gray-400 font-medium">Size</th>
                <th className="text-left py-3 px-4 text-gray-400 font-medium">Uploaded</th>
                <th className="text-left py-3 px-4 text-gray-400 font-medium">Status</th>
                <th className="text-left py-3 px-4 text-gray-400 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {videos.map((video) => (
                <tr key={video.id} className="border-b border-gray-800 hover:bg-gray-800/50 transition-colors">
                  <td className="py-3 px-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-blue-600/20 to-violet-600/20 rounded-lg flex items-center justify-center">
                        <Video className="w-5 h-5 text-blue-400" />
                      </div>
                      <span className="text-white">{video.title}</span>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-gray-300">{video.course}</td>
                  <td className="py-3 px-4 text-gray-400">{video.duration}</td>
                  <td className="py-3 px-4 text-gray-400">{video.size}</td>
                  <td className="py-3 px-4 text-gray-400">{video.uploadedAt}</td>
                  <td className="py-3 px-4">
                    <span className={`inline-block px-2 py-1 text-xs rounded-full ${video.status === 'processed'
                        ? 'bg-green-500/20 text-green-400'
                        : 'bg-yellow-500/20 text-yellow-400'
                      }`}>
                      {video.status}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center space-x-2">
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className="p-1 text-blue-400 hover:text-blue-300 transition-colors"
                      >
                        <Play className="w-4 h-4" />
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className="p-1 text-violet-400 hover:text-violet-300 transition-colors"
                      >
                        <Edit className="w-4 h-4" />
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className="p-1 text-red-400 hover:text-red-300 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </motion.button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </motion.div>
  );

  const renderDocuments = () => (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-6"
    >
      <motion.div variants={itemVariants} className="glass-card p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-semibold text-white flex items-center">
            <FileText className="w-5 h-5 mr-2 text-violet-400" />
            Document Management
          </h3>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => { setUploadType('document'); setShowUploadModal(true); }}
            className="px-4 py-2 bg-gradient-to-r from-violet-600 to-purple-600 text-white rounded-lg font-medium flex items-center space-x-2"
          >
            <Upload className="w-4 h-4" />
            <span>Upload Document</span>
          </motion.button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-700">
                <th className="text-left py-3 px-4 text-gray-400 font-medium">Title</th>
                <th className="text-left py-3 px-4 text-gray-400 font-medium">Course</th>
                <th className="text-left py-3 px-4 text-gray-400 font-medium">Type</th>
                <th className="text-left py-3 px-4 text-gray-400 font-medium">Size</th>
                <th className="text-left py-3 px-4 text-gray-400 font-medium">Downloads</th>
                <th className="text-left py-3 px-4 text-gray-400 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {documents.map((doc) => (
                <tr key={doc.id} className="border-b border-gray-800 hover:bg-gray-800/50 transition-colors">
                  <td className="py-3 px-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-violet-600/20 to-purple-600/20 rounded-lg flex items-center justify-center">
                        <FileText className="w-5 h-5 text-violet-400" />
                      </div>
                      <span className="text-white">{doc.title}</span>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-gray-300">{doc.course}</td>
                  <td className="py-3 px-4">
                    <span className="px-2 py-1 bg-gray-700 text-gray-300 text-xs rounded">
                      {doc.type}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-gray-400">{doc.size}</td>
                  <td className="py-3 px-4 text-gray-400">{doc.downloads}</td>
                  <td className="py-3 px-4">
                    <div className="flex items-center space-x-2">
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className="p-1 text-blue-400 hover:text-blue-300 transition-colors"
                      >
                        <Download className="w-4 h-4" />
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className="p-1 text-violet-400 hover:text-violet-300 transition-colors"
                      >
                        <Edit className="w-4 h-4" />
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className="p-1 text-red-400 hover:text-red-300 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </motion.button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </motion.div>
  );

  const tabs = [
    { id: 'overview', label: 'Overview', icon: BarChart3 },
    { id: 'students', label: 'Students', icon: Users },
    { id: 'courses', label: 'Courses', icon: BookOpen },
    { id: 'videos', label: 'Videos', icon: Video },
    { id: 'documents', label: 'Documents', icon: FileText },
    { id: 'analytics', label: 'Analytics', icon: TrendingUp },
    { id: 'settings', label: 'Settings', icon: Settings }
  ];

  return (
    <div className="min-h-screen bg-gray-950 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold text-white mb-2 font-display flex items-center">
                Admin <Crown className="w-8 h-8 ml-3 text-yellow-400" />
              </h1>
              <p className="text-gray-400">Manage your educational platform</p>
            </div>
            <div className="flex items-center space-x-3">
              {/* Menu toggle */}
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={onSidebarToggle}
                className="flex items-center gap-2 p-2 glass-card text-white hover:text-blue-400 rounded-lg transition-colors"
                title="Open Menu"
              >
                <Menu className="w-5 h-5" />
                <span className="hidden sm:inline font-medium">Menu</span>
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="px-4 py-2 glass-card text-white rounded-lg font-medium flex items-center space-x-2"
              >
                <Download className="w-4 h-4" />
                <span className="hidden sm:inline">Export Data</span>
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="px-4 py-2 bg-gradient-to-r from-violet-600 to-purple-600 text-white rounded-lg font-medium flex items-center space-x-2"
              >
                <Shield className="w-4 h-4" />
                <span className="hidden sm:inline">Security</span>
              </motion.button>
            </div>
          </div>
        </motion.div>

        {/* Tabs */}
        <div className="flex flex-wrap gap-2 mb-8">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <motion.button
                key={tab.id}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 px-6 py-3 rounded-xl font-medium transition-all duration-300 ${activeTab === tab.id
                    ? 'bg-gradient-to-r from-violet-600 to-purple-600 text-white'
                    : 'glass-card text-gray-400 hover:text-white'
                  }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </motion.button>
            );
          })}
        </div>

        {/* Tab Content */}
        <div>
          {activeTab === 'overview' && renderOverview()}
          {activeTab === 'students' && renderStudents()}
          {activeTab === 'courses' && renderCourses()}
          {activeTab === 'videos' && renderVideos()}
          {activeTab === 'documents' && renderDocuments()}
          {activeTab === 'analytics' && renderAnalytics()}
          {activeTab === 'settings' && renderSettings()}
        </div>
      </div>

      {/* Upload Modal */}
      <AnimatePresence>
        {showUploadModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setShowUploadModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="glass-card p-6 max-w-md w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-semibold text-white flex items-center">
                  {uploadType === 'video' && <Video className="w-5 h-5 mr-2 text-blue-400" />}
                  {uploadType === 'document' && <FileText className="w-5 h-5 mr-2 text-violet-400" />}
                  {uploadType === 'course' && <BookOpen className="w-5 h-5 mr-2 text-green-400" />}
                  Upload {uploadType.charAt(0).toUpperCase() + uploadType.slice(1)}
                </h3>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setShowUploadModal(false)}
                  className="p-2 text-gray-400 hover:text-white transition-colors"
                >
                  <X className="w-5 h-5" />
                </motion.button>
              </div>

              {!isUploading ? (
                <div className="space-y-6">
                  <div className="border-2 border-dashed border-gray-600 rounded-lg p-8 text-center hover:border-blue-500 transition-colors">
                    <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-white font-medium mb-2">
                      {uploadType === 'video' ? 'Drop video file here or click to browse' :
                        uploadType === 'document' ? 'Drop document here or click to browse' :
                          'Add course details'}
                    </p>
                    <p className="text-gray-400 text-sm">
                      {uploadType === 'video' ? 'MP4, AVI, MOV (Max 500MB)' :
                        uploadType === 'document' ? 'PDF, DOC, DOCX (Max 10MB)' :
                          'Fill in the course information'}
                    </p>
                    <input
                      type="file"
                      className="hidden"
                      accept={uploadType === 'video' ? 'video/*' : uploadType === 'document' ? '.pdf,.doc,.docx' : ''}
                      onChange={(e) => {
                        if (e.target.files[0]) {
                          handleUpload();
                        }
                      }}
                    />
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => document.querySelector('input[type="file"]').click()}
                      className="mt-4 px-6 py-2 bg-gradient-to-r from-blue-600 to-violet-600 text-white rounded-lg font-medium"
                    >
                      Choose File
                    </motion.button>
                  </div>

                  {uploadType === 'course' && (
                    <div className="space-y-4">
                      <input
                        type="text"
                        placeholder="Course Title"
                        className="w-full px-4 py-3 bg-gray-900/80 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-blue-500"
                      />
                      <textarea
                        placeholder="Course Description"
                        rows={3}
                        className="w-full px-4 py-3 bg-gray-900/80 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 resize-none"
                      />
                      <input
                        type="text"
                        placeholder="Instructor Name"
                        className="w-full px-4 py-3 bg-gray-900/80 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-blue-500"
                      />
                    </div>
                  )}

                  <div className="flex justify-end space-x-3">
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setShowUploadModal(false)}
                      className="px-6 py-2 glass-card text-gray-300 rounded-lg font-medium"
                    >
                      Cancel
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={handleUpload}
                      className="px-6 py-2 bg-gradient-to-r from-blue-600 to-violet-600 text-white rounded-lg font-medium"
                    >
                      Upload
                    </motion.button>
                  </div>
                </div>
              ) : (
                <div className="space-y-6">
                  <div className="text-center">
                    <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                    <p className="text-white font-medium">Uploading...</p>
                    <p className="text-gray-400 text-sm mt-2">{uploadProgress}%</p>
                  </div>
                  <div className="w-full bg-gray-700 rounded-full h-2">
                    <div
                      className="bg-gradient-to-r from-blue-600 to-violet-600 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${uploadProgress}%` }}
                    />
                  </div>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Notification */}
      <AnimatePresence>
        {notification.show && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className={`fixed bottom-6 right-6 px-6 py-3 rounded-lg shadow-lg z-50 flex items-center space-x-3 ${notification.type === 'success' ? 'bg-green-600' : 'bg-red-600'
              }`}
          >
            {notification.type === 'success' ? (
              <Check className="w-5 h-5 text-white" />
            ) : (
              <AlertCircle className="w-5 h-5 text-white" />
            )}
            <span className="text-white font-medium">{notification.message}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default DarkAdminDashboard;
