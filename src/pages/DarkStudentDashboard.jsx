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
  Activity,
  ChevronRight,
  Zap,
  Globe,
  Code,
  Palette,
  Music,
  Menu
} from 'lucide-react';
import { courses } from '../data/courses';
import Card3D from '../components/Card3D';

const DarkStudentDashboard = ({ user, onSidebarToggle }) => {
  const [activeTab, setActiveTab] = useState('overview');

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

  const tabVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0 },
    hover: { scale: 1.05 }
  };

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: { opacity: 1, scale: 1 },
    hover: {
      scale: 1.02
    }
  };

  // Mock data
  const enrolledCourses = courses.slice(0, 3);
  const recentActivity = [
    { id: 1, title: "Completed React Basics", time: "2 hours ago", type: "completion" },
    { id: 2, title: "Started Advanced JavaScript", time: "1 day ago", type: "start" },
    { id: 3, title: "Submitted Assignment", time: "2 days ago", type: "assignment" }
  ];

  const stats = [
    { label: "Courses Enrolled", value: "12", icon: BookOpen, color: "blue" },
    { label: "Hours Learned", value: "48", icon: Clock, color: "violet" },
    { label: "Certificates", value: "3", icon: Award, color: "cyan" },
    { label: "Progress", value: "75%", icon: TrendingUp, color: "blue" }
  ];

  const upcomingClasses = [
    { id: 1, title: "React Hooks Deep Dive", time: "Today, 3:00 PM", instructor: "Sarah Johnson" },
    { id: 2, title: "Advanced CSS Animations", time: "Tomorrow, 2:00 PM", instructor: "Mike Chen" },
    { id: 3, title: "JavaScript Design Patterns", time: "Friday, 4:00 PM", instructor: "Emily Davis" }
  ];

  const achievements = [
    { id: 1, title: "Fast Learner", description: "Complete 5 courses in a month", icon: Zap, unlocked: true },
    { id: 2, title: "Code Master", description: "Submit 10 assignments", icon: Code, unlocked: true },
    { id: 3, title: "Creative Mind", description: "Complete design track", icon: Palette, unlocked: false },
    { id: 4, title: "Music Lover", description: "Complete music course", icon: Music, unlocked: false }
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
                content={`Your current progress`}
                badgeIcon={<Icon className="w-6 h-6" />}
                icon={<Icon className="w-8 h-8 text-white" />}
                className={index % 4 === 0 ? '' : index % 4 === 1 ? 'violet' : index % 4 === 2 ? 'cyan' : ''}
              >
                <div className="mt-4">
                  <div className="text-2xl font-bold text-white mb-2">{stat.value}</div>
                  <div className="text-sm text-gray-400">Keep up the great work!</div>
                </div>
              </Card3D>
            </motion.div>
          );
        })}
      </div>

      {/* Recent Activity & Upcoming Classes */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <motion.div variants={itemVariants} className="glass-card p-6">
          <h3 className="text-xl font-semibold text-white mb-6 flex items-center">
            <Activity className="w-5 h-5 mr-2 text-blue-400" />
            Recent Activity
          </h3>
          <div className="space-y-4">
            {recentActivity.map((activity) => (
              <div key={activity.id} className="flex items-center space-x-3 p-3 rounded-lg bg-gray-800/50 hover:bg-gray-800/70 transition-colors">
                <div className={`w-2 h-2 rounded-full ${activity.type === 'completion' ? 'bg-green-400' :
                    activity.type === 'start' ? 'bg-blue-400' : 'bg-violet-400'
                  }`} />
                <div className="flex-1">
                  <p className="text-white text-sm">{activity.title}</p>
                  <p className="text-gray-500 text-xs">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div variants={itemVariants} className="glass-card p-6">
          <h3 className="text-xl font-semibold text-white mb-6 flex items-center">
            <Calendar className="w-5 h-5 mr-2 text-violet-400" />
            Upcoming Classes
          </h3>
          <div className="space-y-4">
            {upcomingClasses.map((class_) => (
              <div key={class_.id} className="p-3 rounded-lg bg-gray-800/50 hover:bg-gray-800/70 transition-colors group">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-white text-sm font-medium group-hover:text-blue-400 transition-colors">
                      {class_.title}
                    </p>
                    <p className="text-gray-500 text-xs">{class_.instructor}</p>
                  </div>
                  <ChevronRight className="w-4 h-4 text-gray-500 group-hover:text-blue-400 transition-colors" />
                </div>
                <p className="text-gray-400 text-xs mt-1">{class_.time}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Continue Learning */}
      <motion.div variants={itemVariants} className="glass-card p-6">
        <h3 className="text-xl font-semibold text-white mb-6 flex items-center">
          <Play className="w-5 h-5 mr-2 text-cyan-400" />
          Continue Learning
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {enrolledCourses.map((course, index) => (
            <Card3D
              key={course.id}
              title={course.title}
              content={`Progress: 65% • ${course.instructor}`}
              badgeIcon={<Play className="w-6 h-6" />}
              icon={<Play className="w-8 h-8 text-white" />}
              className={index % 3 === 0 ? '' : index % 3 === 1 ? 'violet' : 'cyan'}
            >
              <div className="mt-4 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-gray-400 text-xs">Progress</span>
                  <span className="text-blue-400 text-xs font-medium">65%</span>
                </div>
                <div className="w-full bg-gray-700 rounded-full h-2">
                  <div className="bg-gradient-to-r from-blue-500 to-violet-500 h-2 rounded-full" style={{ width: '65%' }} />
                </div>
                <button className="w-full mt-3 px-4 py-2 bg-gradient-to-r from-blue-600 to-violet-600 text-white rounded-lg text-sm font-medium hover:from-blue-700 hover:to-violet-700 transition-all duration-300">
                  Continue
                </button>
              </div>
            </Card3D>
          ))}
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
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {enrolledCourses.map((course, index) => (
          <Card3D
            key={course.id}
            title={course.title}
            content={`${course.instructor} • Rating: ${course.rating} • Duration: ${course.duration}`}
            badgeIcon={<BookOpen className="w-6 h-6" />}
            icon={<BookOpen className="w-8 h-8 text-white" />}
            className={index % 3 === 0 ? '' : index % 3 === 1 ? 'violet' : 'cyan'}
          >
            <div className="mt-4 space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-1">
                  <Star className="w-3 h-3 text-yellow-400 fill-current" />
                  <span className="text-white text-sm">{course.rating}</span>
                </div>
                <span className="text-gray-400 text-sm">{course.duration}</span>
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-gray-400 text-xs">Progress</span>
                  <span className="text-blue-400 text-xs font-medium">65%</span>
                </div>
                <div className="w-full bg-gray-700 rounded-full h-2">
                  <div className="bg-gradient-to-r from-blue-500 to-violet-500 h-2 rounded-full" style={{ width: '65%' }} />
                </div>
              </div>
              <button className="w-full px-4 py-2 bg-gradient-to-r from-blue-600 to-violet-600 text-white rounded-lg font-medium hover:from-blue-700 hover:to-violet-700 transition-all duration-300">
                Continue Learning
              </button>
            </div>
          </Card3D>
        ))}
      </div>
    </motion.div>
  );

  const renderProgress = () => (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-6"
    >
      <div className="glass-card p-6">
        <h3 className="text-xl font-semibold text-white mb-6">Overall Progress</h3>
        <div className="space-y-6">
          {enrolledCourses.map((course) => (
            <div key={course.id} className="space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-white font-medium">{course.title}</h4>
                  <p className="text-gray-400 text-sm">{course.instructor}</p>
                </div>
                <span className="text-blue-400 font-medium">65%</span>
              </div>
              <div className="w-full bg-gray-700 rounded-full h-3">
                <div className="bg-gradient-to-r from-blue-500 to-violet-500 h-3 rounded-full transition-all duration-500" style={{ width: '65%' }} />
              </div>
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <p className="text-white font-medium">12</p>
                  <p className="text-gray-400 text-xs">Lessons</p>
                </div>
                <div>
                  <p className="text-white font-medium">8</p>
                  <p className="text-gray-400 text-xs">Completed</p>
                </div>
                <div>
                  <p className="text-white font-medium">4</p>
                  <p className="text-gray-400 text-xs">Remaining</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );

  const renderSchedule = () => (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-6"
    >
      <div className="glass-card p-6">
        <h3 className="text-xl font-semibold text-white mb-6">Weekly Schedule</h3>
        <div className="space-y-4">
          {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'].map((day) => (
            <div key={day} className="border-l-2 border-blue-500 pl-4">
              <h4 className="text-white font-medium mb-2">{day}</h4>
              <div className="space-y-2">
                <div className="p-3 bg-gray-800/50 rounded-lg">
                  <p className="text-white text-sm">React Hooks Deep Dive</p>
                  <p className="text-gray-400 text-xs">3:00 PM - 4:30 PM</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );

  const renderAchievements = () => (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-6"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {achievements.map((achievement) => {
          const Icon = achievement.icon;
          return (
            <motion.div
              key={achievement.id}
              variants={cardVariants}
              whileHover="hover"
              className={`glass-card p-6 ${achievement.unlocked ? '' : 'opacity-50'}`}
            >
              <div className="flex items-center space-x-4">
                <div className={`w-16 h-16 rounded-full flex items-center justify-center ${achievement.unlocked
                    ? 'bg-gradient-to-br from-blue-600/20 to-violet-600/20'
                    : 'bg-gray-700/50'
                  }`}>
                  <Icon className={`w-8 h-8 ${achievement.unlocked ? 'text-blue-400' : 'text-gray-500'
                    }`} />
                </div>
                <div>
                  <h4 className="text-white font-semibold">{achievement.title}</h4>
                  <p className="text-gray-400 text-sm">{achievement.description}</p>
                  {achievement.unlocked && (
                    <span className="inline-block mt-1 px-2 py-1 bg-green-500/20 text-green-400 text-xs rounded-full">
                      Unlocked
                    </span>
                  )}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );

  const tabs = [
    { id: 'overview', label: 'Overview', icon: BarChart3 },
    { id: 'courses', label: 'Courses', icon: BookOpen },
    { id: 'progress', label: 'Progress', icon: TrendingUp },
    { id: 'schedule', label: 'Schedule', icon: Calendar },
    { id: 'achievements', label: 'Achievements', icon: Award }
  ];

  return (
    <div className="min-h-screen bg-gray-950 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4"
        >
          <div>
            <h1 className="text-4xl font-bold text-white mb-2 font-display">
              Welcome back, <span className="neon-text">{user?.name || 'Student'}</span>
            </h1>
            <p className="text-gray-400">Track your learning progress and achieve your goals</p>
          </div>
          {/* Menu toggle */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={onSidebarToggle}
            className="self-start md:self-auto flex items-center gap-2 p-3 glass-card text-white hover:text-blue-400 rounded-lg transition-colors"
          >
            <Menu className="w-5 h-5" />
            <span className="font-medium">Menu</span>
          </motion.button>
        </motion.div>

        {/* Tabs */}
        <div className="flex flex-wrap gap-2 mb-8">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <motion.button
                key={tab.id}
                variants={tabVariants}
                whileHover="hover"
                whileTap={{ scale: 0.95 }}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 px-6 py-3 rounded-xl font-medium transition-all duration-300 ${activeTab === tab.id
                    ? 'bg-gradient-to-r from-blue-600 to-violet-600 text-white'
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
          {activeTab === 'courses' && renderCourses()}
          {activeTab === 'progress' && renderProgress()}
          {activeTab === 'schedule' && renderSchedule()}
          {activeTab === 'achievements' && renderAchievements()}
        </div>
      </div>
    </div>
  );
};

export default DarkStudentDashboard;
