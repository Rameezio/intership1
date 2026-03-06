import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { GraduationCap, Users, Award, Globe, Target, BookOpen, ArrowRight, Sparkles } from 'lucide-react';
import Card3D from '../components/Card3D';

const DarkAbout = () => {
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

  const features = [
    {
      icon: BookOpen,
      title: "Expert-Led Courses",
      description: "Learn from industry experts with years of real-world experience"
    },
    {
      icon: Users,
      title: "Community Support",
      description: "Join a vibrant community of learners and instructors"
    },
    {
      icon: Award,
      title: "Certified Programs",
      description: "Earn recognized certificates to advance your career"
    },
    {
      icon: Globe,
      title: "Global Access",
      description: "Learn from anywhere with our flexible online platform"
    },
    {
      icon: Target,
      title: "Goal-Oriented",
      description: "Structured learning paths designed for career success"
    },
    {
      icon: GraduationCap,
      title: "Lifetime Learning",
      description: "Access courses forever and learn at your own pace"
    }
  ];

  const stats = [
    { number: "50,000+", label: "Students" },
    { number: "1,000+", label: "Courses" },
    { number: "98%", label: "Success Rate" },
    { number: "150+", label: "Countries" }
  ];

  return (
    <div className="min-h-screen bg-gray-950">
      {/* Hero Section */}
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="relative overflow-hidden py-20"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900/20 via-violet-900/20 to-cyan-900/20" />
        <div className="absolute top-20 left-10 w-96 h-96 bg-gradient-to-br from-blue-600/20 to-violet-600/20 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-20 right-10 w-80 h-80 bg-gradient-to-br from-violet-600/20 to-cyan-600/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }} />
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl md:text-6xl font-bold text-white mb-6 font-display"
          >
            About <span className="neon-text">EduPlatform</span>
          </motion.h1>
          <motion.p
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-xl text-gray-400 max-w-3xl mx-auto mb-8"
          >
            We're on a mission to make quality education accessible to everyone, everywhere. 
            Join thousands of learners who are already transforming their careers.
          </motion.p>
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <Link
              to="/courses"
              className="inline-flex items-center space-x-2 px-8 py-4 bg-gradient-to-r from-blue-600 to-violet-600 text-white rounded-xl font-medium hover:from-blue-700 hover:to-violet-700 transition-all duration-300"
            >
              <span>Explore Courses</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>
        </div>
      </motion.section>

      {/* Stats Section */}
      <motion.section
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="py-20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="text-center"
              >
                <div className="text-4xl md:text-5xl font-bold neon-text-blue mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-400 text-lg">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Features Section */}
      <motion.section
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="py-20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={itemVariants}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-white mb-4">
              Why Choose <span className="neon-text">EduPlatform</span>
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              We provide everything you need to succeed in your learning journey
            </p>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Card3D
                  key={index}
                  title={feature.title}
                  content={feature.description}
                  badgeIcon={<Icon className="w-6 h-6" />}
                  icon={<Icon className="w-8 h-8 text-white" />}
                  className={index % 3 === 0 ? '' : index % 3 === 1 ? 'violet' : 'cyan'}
                />
              );
            })}
          </div>
        </div>
      </motion.section>

      {/* Mission Section */}
      <motion.section
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="py-20"
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            variants={itemVariants}
            className="glass-card p-12"
          >
            <Sparkles className="w-16 h-16 text-yellow-400 mx-auto mb-6" />
            <h2 className="text-3xl font-bold text-white mb-6 font-display">
              Our Mission
            </h2>
            <p className="text-xl text-gray-400 leading-relaxed mb-8">
              To democratize education by providing world-class learning experiences that are 
              accessible, affordable, and effective for everyone, regardless of their background or location.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
              <div>
                <div className="text-3xl font-bold neon-text-violet mb-2">Accessible</div>
                <div className="text-gray-400">Learn from anywhere</div>
              </div>
              <div>
                <div className="text-3xl font-bold neon-text-cyan mb-2">Affordable</div>
                <div className="text-gray-400">Quality education for all</div>
              </div>
              <div>
                <div className="text-3xl font-bold neon-text-blue mb-2">Effective</div>
                <div className="text-gray-400">Real-world skills</div>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.section>

      {/* Team Section */}
      <motion.section
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="py-20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-4">Our Leadership Team</h2>
            <p className="text-lg text-gray-400">Passionate educators and innovators committed to your success</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: "Sarah Johnson", role: "CEO & Founder", bio: "Education technology visionary with 15+ years of experience" },
              { name: "Michael Chen", role: "CTO", bio: "Tech expert focused on creating seamless learning experiences" },
              { name: "Emily Davis", role: "Head of Education", bio: "Curriculum specialist passionate about innovative teaching methods" }
            ].map((member, index) => (
              <Card3D
                key={index}
                title={member.name}
                content={`${member.role} • ${member.bio}`}
                badgeIcon={<Users className="w-6 h-6" />}
                icon={
                  <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-violet-600 rounded-full flex items-center justify-center">
                    <span className="text-white text-sm font-semibold">
                      {member.name.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                }
                className={index % 3 === 0 ? '' : index % 3 === 1 ? 'violet' : 'cyan'}
              />
            ))}
          </div>
        </div>
      </motion.section>

      {/* CTA Section */}
      <motion.section
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="py-20"
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={itemVariants}
            className="glass-card p-12 text-center"
          >
            <h2 className="text-3xl font-bold text-white mb-6 font-display">
              Ready to Start Your Learning Journey?
            </h2>
            <p className="text-xl text-gray-400 mb-8 max-w-2xl mx-auto">
              Join thousands of students who are already transforming their careers with our premium courses.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/courses"
                className="inline-flex items-center justify-center space-x-2 px-8 py-4 bg-gradient-to-r from-blue-600 to-violet-600 text-white rounded-xl font-medium hover:from-blue-700 hover:to-violet-700 transition-all duration-300"
              >
                <span>Get Started</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center px-8 py-4 glass-card text-white rounded-xl font-medium hover:bg-gray-800/80 transition-all duration-300"
              >
                Contact Us
              </Link>
            </div>
          </motion.div>
        </div>
      </motion.section>
    </div>
  );
};

export default DarkAbout;
